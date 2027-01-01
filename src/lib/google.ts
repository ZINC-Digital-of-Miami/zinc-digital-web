import {GA4_TAG} from './analytics';
import {createGoogleReader} from './google-reader';
import {googleReportRange} from './google-range';
import {authorizeGoogle,googleAccount} from './google-auth';
import {SITE,noindexPaths} from '../data/site';
import {loadPublished} from './content';
import type {SupabaseClient} from '@supabase/supabase-js';
import {googleSettingsInput,type GoogleSettings} from './google-settings';
export const googleConfig=()=>({account:import.meta.env.GOOGLE_AUTHORIZED_USER_JSON||import.meta.env.GOOGLE_SERVICE_ACCOUNT_JSON||'',property:import.meta.env.GA4_PROPERTY_ID||'494489814',site:import.meta.env.GSC_SITE||''});
export const request=createGoogleReader(()=>authorizeGoogle(googleConfig().account));
const sitesUrl='https://www.googleapis.com/webmasters/v3/sites';
const analyticsUrl=(property:string)=>'https://analyticsdata.googleapis.com/v1beta/properties/'+property+':runReport';
const searchUrl=(site:string)=>sitesUrl+'/'+encodeURIComponent(site)+'/searchAnalytics/query';
const pacific='America/Los_Angeles';

/** A readable property must also belong to the ZINC website. */
export async function verifyZincAnalytics(property:string){
 if(!/^\d{1,20}$/.test(property))throw new Error('Choose a valid ZINC Analytics property.');
 const data=await request('https://analyticsadmin.googleapis.com/v1beta/properties/'+property+'/dataStreams?pageSize=200');
 if(!Array.isArray(data.dataStreams)||!data.dataStreams.some((s:{webStreamData?:{measurementId?:string}})=>s?.webStreamData?.measurementId===GA4_TAG))throw new Error('The selected Analytics property does not contain the ZINC website tag.');
 return {property,measurementId:GA4_TAG};
}

export async function googleSites():Promise<string[]>{
 const data=await request(sitesUrl);
 const accessible=new Set(['siteOwner','siteFullUser','siteRestrictedUser']);
 return (data.siteEntry||[]).flatMap((entry:{siteUrl:string;permissionLevel:string})=>{
  if(!accessible.has(entry.permissionLevel)||!entry.siteUrl)return [];
  try{return [googleSettingsInput({property:'1',site:entry.siteUrl}).site];}catch{return [];}
 });
}

async function searchTotals(site:string,range:{start:string;end:string}){
 if(!site)throw new Error('Choose a Search Console property in Backend to load organic clicks.');
 const data=await request(searchUrl(site),{startDate:range.start,endDate:range.end,rowLimit:1});
 const row=data.rows?.[0];
 if((data.rows!==undefined&&!Array.isArray(data.rows))||(data.rows?.length&&(!Number.isFinite(row?.clicks)||!Number.isFinite(row?.impressions))))throw new Error('Search Console returned incomplete totals.');
 return {clicks:row?.clicks??0,impressions:row?.impressions??0};
}

export async function verifyGoogleService(kind:string,c:GoogleSettings){
 if(kind==='ga4'){
  await verifyZincAnalytics(c.property);
  await analyticsReport(c.property,{dateRanges:[{startDate:'yesterday',endDate:'yesterday'}],metrics:[{name:'sessions'}]});
 }else if(kind==='gsc'){
  // A property may appear in sites.list even after its owner loses verification.
  await searchTotals(c.site,googleReportRange(Date.now(),pacific));
 }else throw new Error('Choose Analytics or Search Console.');
}

type Report={metadata?:{timeZone?:string};rows?:{dimensionValues:{value:string}[];metricValues:{value:string}[]}[]};
type Options={metrics:{name:string}[];dimensions?:{name:string}[];[key:string]:unknown};
async function analyticsReport(property:string,options:Options):Promise<Report>{
 const report:Report=await request(analyticsUrl(property),options);
 // Empty result sets are valid. A partially decoded row must not become a zero or
 // throw during rendering, after the other reports have already succeeded.
 const rows=report.rows===undefined?[]:report.rows;
 if(!Array.isArray(rows)||rows.some(row=>
  options.metrics.some((_,index)=>{
   const value=row?.metricValues?.[index]?.value;
   return typeof value!=='string'||!value.trim()||!Number.isFinite(Number(value));
  })||options.dimensions?.some((_,index)=>typeof row?.dimensionValues?.[index]?.value!=='string')
 ))throw new Error('Google Analytics returned an incomplete report.');
 if(report.metadata?.timeZone){
  try{new Intl.DateTimeFormat('en-US',{timeZone:report.metadata.timeZone});}
  catch{throw new Error('Google Analytics returned an invalid reporting timezone.');}
 }
 return report;
}
async function report<T>(operation:Promise<T>){
 try{return {data:await operation,error:''};}
 catch(e){return {data:null,error:e instanceof Error?e.message:'Google report unavailable.'};}
}

export async function metrics(c:GoogleSettings=googleConfig()){
 const requestedAt=Date.now(),searchRange=googleReportRange(requestedAt,pacific);
 const base={dateRanges:[{startDate:'30daysAgo',endDate:'yesterday'}]};
 const verified=verifyZincAnalytics(c.property);
 const analytics=(options:Options)=>report(verified.then(()=>analyticsReport(c.property,{...base,...options})));
 const [summary,daily,top,search]=await Promise.all([
  analytics({metrics:[{name:'sessions'},{name:'userEngagementDuration'},{name:'activeUsers'}]}),
  analytics({dimensions:[{name:'date'}],metrics:[{name:'sessions'}],dimensionFilter:{filter:{fieldName:'sessionDefaultChannelGroup',stringFilter:{matchType:'EXACT',value:'Organic Search'}}},orderBys:[{dimension:{dimensionName:'date'}}]}),
  analytics({dimensions:[{name:'pagePath'}],metrics:[{name:'screenPageViews'}],orderBys:[{metric:{metricName:'screenPageViews'},desc:true}],limit:10}),
  report(searchTotals(c.site,searchRange))
 ]);
 const timeZone=summary.data?.metadata?.timeZone||daily.data?.metadata?.timeZone||top.data?.metadata?.timeZone;
 const range=googleReportRange(requestedAt,timeZone||'UTC');
 const source={analyticsProperty:c.property,analyticsTimeZone:timeZone||null,searchConsoleProperty:c.site,searchConsoleTimeZone:pacific,inspectionOrigin:SITE};
 const values=summary.data?.rows?.[0]?.metricValues.map(x=>Number(x.value))||[0,0,0];
 return {
  source,range,searchRange,
  sessions:summary.data?values[0]:null,engagement:summary.data?(values[2]?values[1]/values[2]:0):null,
  clicks:search.data?.clicks??null,impressions:search.data?.impressions??null,
  series:daily.data?(daily.data.rows||[]).map(r=>({date:r.dimensionValues[0].value,sessions:Number(r.metricValues[0].value)})):null,
  topPages:top.data?(top.data.rows||[]).map(r=>({path:r.dimensionValues[0].value,views:Number(r.metricValues[0].value)})):null,
  summaryError:summary.error,seriesError:daily.error,topPagesError:top.error,searchError:search.error
 };
}
export async function indexed(c:GoogleSettings=googleConfig()){
 const site=c.site;if(!site)throw new Error('Connect Search Console to inspect indexed pages.');
 const paths=(await loadPublished()).routes.filter(r=>!r.noindex&&!noindexPaths.has(r.path)).map(r=>r.path);let count=0;
 for(let i=0;i<paths.length;i+=6){
  const results=await Promise.all(paths.slice(i,i+6).map(path=>request('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',{inspectionUrl:SITE+path,siteUrl:site,languageCode:'en-US'})));
  for(const result of results){
   const verdict=result.inspectionResult?.indexStatusResult?.verdict;
   if(!['PASS','PARTIAL','FAIL','NEUTRAL'].includes(verdict))throw new Error('Search Console returned an incomplete page inspection. Refresh to try again.');
   if(verdict==='PASS')count++;
  }
 }
 return{count,total:paths.length};
}

export function googleAccountEmail(){
 try{const account=googleAccount(googleConfig().account);return account.client_email||account.account_email||'';}catch{return '';}
}
export function googleUsesExistingLogin(){try{return googleAccount(googleConfig().account).type==='authorized_user';}catch{return false;}}
export async function savedGoogleConnection(sb:SupabaseClient){
 const row=await sb.from('admin_cache').select('value,fetched_at').eq('key','google_connection').abortSignal(AbortSignal.timeout(10000)).maybeSingle();
 if(row.error)throw new Error('Google connection settings could not be loaded.');
 return {settings:googleSettingsInput(row.data?.value||googleConfig()),verifiedAt:row.data?.fetched_at??null};
}
export async function savedGoogleSettings(sb:SupabaseClient):Promise<GoogleSettings>{
 return (await savedGoogleConnection(sb)).settings;
}
/** Page-specific Search Console evidence; missing access stays an explicit source gap. */
export async function seoSearchEvidence(path:string,c:GoogleSettings){
 if(!/^\/(?:[a-z0-9-]+\/)*$/.test(path))throw new Error('Choose a public content page.');
 if(!c.site)throw new Error('Select and connect a Search Console property in Backend.');
 const range=googleReportRange(Date.now(),'America/Los_Angeles');
 const data=await request(searchUrl(c.site),{
  startDate:range.start,endDate:range.end,dimensions:['query'],rowLimit:20,dataState:'final',
  dimensionFilterGroups:[{filters:[{dimension:'page',operator:'equals',expression:SITE+path}]}],
 });
 return {available:true,property:c.site,page:SITE+path,range,timeZone:'America/Los_Angeles',dataState:'final',rows:data.rows||[],note:'Top returned query rows only; privacy filtering and Search Console aggregation can omit queries.'};
}
