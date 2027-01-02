import {rfpFunnelRequest,parseRfpFunnel,rfpFunnelPeriod,RFP_FIRST_FULL_DAY} from './rfp-metrics';
import {request,verifyZincAnalytics} from './google';
import type {GoogleSettings} from './google-settings';
import {queryLanguageGroups} from './seo-query-language';

const range=(today:string,daysBack:number)=>{const d=new Date(today+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-daysBack);return d.toISOString().slice(0,10);};
/** Keep each successful period and distinguish missing breakdowns from empty rows. */
function coverage(){
 const gaps:string[]=[];
 let received=false;
 async function part<T>(name:string,reading:Promise<T>):Promise<T|null>{
  try{const data=await reading;received=true;return data;}
  catch(e){gaps.push(name+' unavailable. '+(e instanceof Error?e.message:'Google report failed.'));return null;}
 }
 const status=(additional:string[]=[])=>{
  const gap=[...gaps,...additional].sort().join(' ');
  return {available:received,...(gap?{gap}:{})};
 };
 return {part,status};
}

/** Aggregate ZINC evidence only: no user/session identifiers, search terms or query strings. */
export async function reviewGoogle(c:GoogleSettings,paths:Set<string>){
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const date=(daysBack:number)=>range(today,daysBack);
 const analytics=(async()=>{
  const identity=await verifyZincAnalytics(c.property);
  const url='https://analyticsdata.googleapis.com/v1beta/properties/'+c.property+':runReport';
  const dimensionFilter={filter:{fieldName:'hostName',stringFilter:{matchType:'FULL_REGEXP',value:'(www\\.)?zincdigital\\.co',caseSensitive:false}}};
  const metricNames=['sessions','engagedSessions','engagementRate','keyEvents'];
  const read=async(startDate:string,endDate:string,dimension?:string)=>{
   const limit=dimension==='landingPage'?1000:100;
   const data=await request(url,{dateRanges:[{startDate,endDate}],dimensionFilter,metrics:metricNames.map(name=>({name})),...(dimension?{dimensions:[{name:dimension}],orderBys:[{metric:{metricName:'sessions'},desc:true}],limit}:{})});
   let omittedRows=0;
   const rows=(data.rows||[]).flatMap((r:{dimensionValues?:{value:string}[];metricValues:{value:string}[]})=>{
    const dimensionValue=dimension?r.dimensionValues?.[0]?.value||'(not set)':'total';
    const row={dimension:dimensionValue,...Object.fromEntries(metricNames.map((m,i)=>[m,Number(r.metricValues[i].value)]))};
    if(dimension!=='landingPage')return [row];
    // GA4 can drop the final slash. Keep the native row and rates, but link only to an inventory path.
    const path=paths.has(dimensionValue)?dimensionValue:dimensionValue+'/';
    if(!paths.has(path)){omittedRows++;return [];}
    return [{...row,path}];
   });
   return {period:{startDate,endDate},timeZone:data.metadata?.timeZone||null,metadata:data.metadata,rows,omittedRows,rowCount:data.rowCount,limit:dimension?limit:null};
  };
  const {part,status}=coverage();
  const periods=await Promise.all([{name:'current',start:date(30),end:date(3)},{name:'previous',start:date(58),end:date(31)}].map(async p=>{
   const [summary,channels,landingPages,devices]=await Promise.all([
    part(p.name+' summary',read(p.start,p.end)),
    part(p.name+' channels',read(p.start,p.end,'sessionDefaultChannelGroup')),
    part(p.name+' landing pages',read(p.start,p.end,'landingPage')),
    part(p.name+' devices',read(p.start,p.end,'deviceCategory'))
   ]);
   return {name:p.name,range:{start:p.start,end:p.end},summary,channels,landingPages,devices};
  }));
  // Run after the eight summary reports to stay within the property's concurrent-request quota.
  const zone=periods.flatMap(p=>[p.summary,p.channels,p.landingPages,p.devices]).find(item=>item?.timeZone)?.timeZone;
  const rfp=await (async()=>{
   if(!zone)return null;
   const propertyToday=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
   const day=(back:number)=>range(propertyToday,back);
   const current={startDate:day(28),endDate:day(1)},previous={startDate:day(56),endDate:day(29)};
   const funnelPeriod=rfpFunnelPeriod(current.startDate,current.endDate);
   const eventQuery=(...values:string[])=>({
    dimensionFilter:{andGroup:{expressions:[dimensionFilter,{filter:{fieldName:'eventName',inListFilter:{values,caseSensitive:true}}}]}},
    metrics:[{name:'eventCount'}]
   });
   const submissions=async(period:typeof current)=>{
    // GA4 can omit zero-count events. Ask for a control alongside leads in the same host/date scope.
    const {rows=[],rowCount,metadata}=await request(url,{...eventQuery('generate_lead','page_view'),dateRanges:[period],dimensions:[{name:'eventName'}],limit:2});
    if(rowCount!==rows.length||metadata?.timeZone!==zone||metadata.emptyReason||metadata.subjectToThresholding||
     metadata.dataLossFromOtherRow||metadata.samplingMetadatas?.length||metadata.dataTruncationReasons?.length||
     metadata.schemaRestrictionResponse?.activeMetricRestrictions?.length)throw new Error('Incomplete proposal event report.');
    const events=new Map<string,number>();
    for(const row of rows){
     const name=row.dimensionValues[0].value,count=Number(row.metricValues[0].value);
     if((name!=='generate_lead'&&name!=='page_view')||events.has(name)||!Number.isSafeInteger(count))throw new Error('Invalid proposal event row.');
     events.set(name,count);
    }
    const leads=events.get('generate_lead');
    if(leads===undefined&&!events.get('page_view'))throw new Error('No proposal event coverage.');
    return {period,count:leads??0,leadRowReported:leads!==undefined,metadata};
   };
   const channels=async()=>{
    const data=await request(url,{...eventQuery('generate_lead'),dateRanges:[current],dimensions:[{name:'sessionDefaultChannelGroup'}],orderBys:[{metric:{metricName:'eventCount'},desc:true}],limit:50});
    const rows=(data.rows||[]).map((r:{dimensionValues:{value:string}[];metricValues:{value:string}[]})=>({channel:r.dimensionValues[0].value||'(not set)',count:Number(r.metricValues[0].value)}));
    return {rows,metadata:data.metadata,rowCount:data.rowCount};
   };
   const results=await Promise.allSettled([
    submissions(current),submissions(previous),
    funnelPeriod?request('https://analyticsdata.googleapis.com/v1alpha/properties/'+c.property+':runFunnelReport',rfpFunnelRequest(funnelPeriod.startDate,funnelPeriod.endDate)).then(parseRfpFunnel):Promise.resolve(null),
    channels()
   ]);
   const failures=['Current proposal submissions could not be loaded.','Previous proposal submissions could not be loaded.','The ordered funnel could not be loaded.','Acquisition channels could not be loaded.'];
   const gaps=results.flatMap((r,i)=>r.status==='rejected'?[failures[i]]:[]);
   const value=<T>(result:PromiseSettledResult<T>)=>result.status==='fulfilled'?result.value:null;
   const funnel=value(results[2]);
   if(funnel?.steps.some(step=>step.users===null))gaps.push('Some proposal funnel stages were not reported.');
   return {gaps,timeZone:zone,funnelPeriod,funnelStartsOn:RFP_FIRST_FULL_DAY,current:value(results[0]),previous:value(results[1]),funnel,channels:value(results[3]),period:current,note:'Proposal submissions count generate_lead events, independent of key-event configuration. When leadRowReported is false, GA4 returned page views but no lead row in a complete report for the same hosts and dates. This counts as zero recorded events. Funnel stages count active users completing the ordered sequence in the separately stated instrumented period, with intervening events allowed. Tags begin November 4, 2026. Earlier steps are unavailable. Assess session conversion, lead quality and revenue separately. Consent, blockers, source thresholds and sampling can limit coverage.'};
  })().catch(()=>null);
  const proposalGaps=rfp?.gaps??[zone?'Proposal reporting could not be loaded.':'Proposal reporting requires the missing GA4 reporting timezone.'];
  return {id:'ga4',...status(proposalGaps),timeZone:zone||null,rfp,source:'Google Analytics Data API',identity,hostFilter:'zincdigital.co and www.zincdigital.co',periods,note:'Sessions, engagement and key events cover the same calendar dates as Search Console. GA4 uses its property timezone and Search Console uses Pacific time, so daily boundaries differ. Proposal funnel dates are stated separately. Each landing row keeps its GA4 dimension and points to its public path, allowing an omitted trailing slash. Only the top 1,000 rows are checked. Query strings and paths outside the public inventory are excluded. Key events are not verified qualified enquiries. No individual session recordings or causal evidence.'};
 })();
 const search=(async()=>{
  const {part,status}=coverage();
  if(!c.site)throw new Error('Search Console property is not connected.');
  const url='https://www.googleapis.com/webmasters/v3/sites/'+encodeURIComponent(c.site)+'/searchAnalytics/query';
  const periods=await Promise.all([{name:'current',start:30,end:3},{name:'previous',start:58,end:31}].map(async p=>{
   const base={startDate:date(p.start),endDate:date(p.end),dataState:'final',type:'web',dimensionFilterGroups:[{filters:[{dimension:'page',operator:'includingRegex',expression:'^https://(www\\.)?zincdigital\\.co/'}]}]};
   const [totals,pages,devices]=await Promise.all([
    part(p.name+' totals',request(url,base)),
    part(p.name+' pages',request(url,{...base,dimensions:['page'],rowLimit:100})),
    part(p.name+' devices',request(url,{...base,dimensions:['device'],rowLimit:10}))
   ]);
   const safePages=pages===null?null:(pages.rows||[]).flatMap((r:{keys:string[];clicks:number;impressions:number;ctr:number;position:number})=>{try{const u=new URL(r.keys[0]);if(!['www.zincdigital.co','zincdigital.co'].includes(u.hostname)||!paths.has(u.pathname))return [];return [{path:u.pathname,clicks:r.clicks,impressions:r.impressions,ctr:r.ctr,position:r.position}];}catch{return [];}});
   return {name:p.name,range:{start:base.startDate,end:base.endDate},totals:totals===null?null:totals.rows||[],pages:safePages,devices:devices===null?null:devices.rows||[],firstIncompleteDate:pages?.metadata?.first_incomplete_date||null};
  }));
  return {id:'gsc',...status(),source:'Google Search Console API',property:c.site,timeZone:'America/Los_Angeles',dataState:'final',periods,note:'Matched 28-day periods end three days ago to allow reporting delay. Web search only. Page rows limited to top 100; privacy filtering/aggregation may omit data. Search Console clicks are distinct from GA4 sessions. URL inspection not performed.'};
 })();
 const language=(async()=>{
  if(!c.site)throw new Error('Search Console property is not connected.');
  const periods=await Promise.all([{name:'current',start:30,end:3},{name:'previous',start:58,end:31}].map(async p=>{
   const data=await request('https://www.googleapis.com/webmasters/v3/sites/'+encodeURIComponent(c.site)+'/searchAnalytics/query',{startDate:date(p.start),endDate:date(p.end),dataState:'final',type:'web',dimensions:['query'],rowLimit:25000,dimensionFilterGroups:[{filters:[{dimension:'page',operator:'includingRegex',expression:'^https://(www\\.)?zincdigital\\.co/'}]}]});
   return {name:p.name,range:{start:date(p.start),end:date(p.end)},returnedRows:(data.rows||[]).length,atRowLimit:(data.rows||[]).length>=25000,groups:queryLanguageGroups(data.rows||[])};
  }));
  return {id:'search-language',available:true,source:'Google Search Console query-row aggregates',property:c.site,timeZone:'America/Los_Angeles',periods,note:'ZINC visibility only, not market search volume. Query privacy filters and top-row limits can omit demand. No matched returned rows is unavailable, not proof of zero searches. Buckets can overlap. Raw query text is discarded before storage or model context.'};
 })();
 const results=await Promise.allSettled([analytics,search,language]);
 return results.map((r,i)=>r.status==='fulfilled'?r.value:{id:['ga4','gsc','search-language'][i],available:false,gap:r.reason instanceof Error?r.reason.message:'Native Google evidence unavailable.'});
}
