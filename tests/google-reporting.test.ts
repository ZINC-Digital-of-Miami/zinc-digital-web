import {test, type TestContext} from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {trafficComparisons} from '../src/lib/seo-review-dashboard.ts';

const settings={property:'494489814',site:'https://www.zincdigital.co/'};
const env={GOOGLE_AUTHORIZED_USER_JSON:JSON.stringify({type:'authorized_user',client_id:'test',client_secret:'test',refresh_token:'test'})};
// Run the real handlers, including OAuth, validation, source selection and caching, against local fixtures.
const bundle=await build({
 stdin:{contents:`
   export {GET as status,POST as save} from './src/pages/api/admin/google';
   export {GET as get} from './src/pages/api/admin/metrics';
   export {reviewGoogle} from './src/lib/seo-review-google';
 `,resolveDir:process.cwd()},
 bundle:true,write:false,platform:'node',format:'esm',define:{'import.meta.env':JSON.stringify(env)},
 plugins:[{name:'admin-fixtures',setup(b){
  b.onResolve({filter:/^(\.\.\/\.\.\/\.\.\/lib\/(auth|supabase)|\.\.\/data\/site|\.\/content)$/},args=>({path:args.path,namespace:'fixture'}));
  b.onLoad({filter:/.*/,namespace:'fixture'},()=>({contents:`
   export const createServerClient=ctx=>ctx.db;
   export const requireStaff=(ctx,role)=>role && ctx.role!==role?new Response(null,{status:403}):{role:ctx.role};
   export const SITE="https://www.zincdigital.co", noindexPaths=new Set();
   export const loadPublished=async()=>({routes:[{path:"/"},{path:"/work/"}]});
  `}));
 }}]
});
let instance=0;
type Kind='auth'|'stream'|'sites'|'property'|'search'|'inspection'|'summary'|'series'|'top';
const ok=(v:unknown)=>Response.json(v);
const denied=()=>Response.json({error:'private provider message'},{status:403});

async function fixture(t:TestContext){
 const api=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64')+'#'+ ++instance);
 const rows=new Map<string,{key:string,value:any,fetched_at:string}>();
 rows.set('google_connection',{key:'google_connection',value:settings,fetched_at:'2026-12-01T08:00:00Z'});
 const calls:Kind[]=[];
 const override:Partial<Record<Kind,()=>Response|Promise<Response>>>={};
 const db={from:(table:string)=>{
  assert.equal(table,'admin_cache');
  let key='';
  const q={select:()=>q,eq:(_:string,id:string)=>{key=id;return q;},abortSignal:()=>q,
   maybeSingle:async()=>({data:rows.get(key)??null}),upsert:async(row:any)=>{rows.set(row.key,row);return {};}};
  return q;
 }};
 const context=(suffix='')=>({db,role:'owner',url:new URL('https://www.zincdigital.co/api/admin/metrics/'+suffix)});
 const read=async(suffix='')=>(await api.get(context(suffix))).json();
 const status=async()=>(await api.status(context())).json();
 const save=(kind:string,role='owner')=>api.save({...context(),role,request:new Request('https://www.zincdigital.co/api/admin/google/',{method:'POST',headers:{origin:'https://www.zincdigital.co','content-type':'application/json'},body:JSON.stringify({...settings,kind})})});
 const entry={siteUrl:settings.site,permissionLevel:'siteOwner'};
 const mock=(k:Kind,value:unknown)=>{calls.push(k);return override[k]?.()??ok(value);};
 t.mock.method(globalThis,'fetch',async (url:string,init:RequestInit)=>{
  if(url==='https://oauth2.googleapis.com/token')return mock('auth',{access_token:'test',expires_in:3600});
  if(url.includes('/dataStreams'))return mock('stream',{dataStreams:[{webStreamData:{measurementId:'G-BV43HRVJ18'}}]});
  if(url.endsWith('/sites'))return mock('sites',{siteEntry:[entry,{siteUrl:'https://different.example/',permissionLevel:'siteOwner'}]});
  if(url.endsWith(encodeURIComponent(settings.site)))return mock('property',entry);
  if(url.endsWith('/searchAnalytics/query')){
   const dimension=JSON.parse(String(init.body)).dimensions?.[0];
   if(dimension==='device')return mock('top',{responseAggregationType:'byPage',rows:[]});
   return mock('search',{responseAggregationType:dimension?'byPage':'byProperty',rows:dimension?[]:[{clicks:7,impressions:210,ctr:7/210,position:11}]});
  }
  if(url.endsWith(':runFunnelReport'))return ok({rows:[]});
  if(url.endsWith('index:inspect'))return mock('inspection',{inspectionResult:{indexStatusResult:{verdict:'PASS'}}});
  assert.match(url,/:runReport$/);
  const options=JSON.parse(String(init.body)),dim=options.dimensions?.[0]?.name;
  const headers={metricHeaders:options.metrics,dimensionHeaders:options.dimensions||[],metadata:{timeZone:'America/Chicago'}};
  if(dim&&dim!=='deviceCategory'&&dim!=='date'&&dim!=='pagePath')return ok({...headers,rows:[]});
  const values:Record<string,string>={sessions:dim==='date'?'3':'12',userEngagementDuration:'240',activeUsers:'6',screenPageViews:'9',engagedSessions:'6',engagementRate:'0.5',keyEvents:'2',eventCount:'3'};
  const metricValues=options.metrics.map(({name}:{name:string})=>({value:values[name]}));
  return mock(dim==='date'?'series':dim?'top':'summary',{...headers,rowCount:1,rows:[{metricValues,dimensionValues:dim?[{value:dim==='date'?'20261228':dim==='deviceCategory'?'mobile':'/work/'}]:[]}]});
 });
 return {api,rows,calls,override,read,status,save};
}

test('connection cards and saves verify the report, not just property discovery',async t=>{
 const {status,save,override,calls,rows}=await fixture(t);
 override.sites=()=>ok({siteEntry:[{siteUrl:settings.site,permissionLevel:'siteUnverifiedUser'}]});
 override.search=denied;
 const result=await status();
 assert.equal(result.ga4.connected,true);
 assert.equal(result.gsc.connected,false);
 assert.deepEqual(result.sites,[]);
 assert.match(result.gsc.error,/Search Console/);
 assert.doesNotMatch(JSON.stringify(result),/private provider/);
 assert.equal((await save('gsc')).status,502);
 assert.equal(rows.get('google_connection')!.fetched_at,'2026-12-01T08:00:00Z');
 assert.equal(calls.filter(v=>v==='search').length,2,'permission errors must not be retried');
 assert.equal((await save('gsc','editor')).status,403);
});
test('reject a readable GA4 property without the ZINC tag and keep Search Console',async t=>{
 const {status,save,read,override,calls}=await fixture(t);
 override.stream=()=>ok({dataStreams:[{webStreamData:{measurementId:'G-OTHER'}}]});
 const result=await status();
 assert.equal(result.ga4.connected,false);
 assert.match(result.ga4.error,/ZINC website tag/);
 assert.equal(result.gsc.connected,true);
 assert.equal((await save('ga4')).status,502);
 const data=await read();
 assert.equal(data.sessions,null);
 assert.equal(data.clicks,7);
 assert.equal(calls.includes('summary'),false);
});
test('discovery is separate from report access, and only ZINC properties with verified access are offered',async t=>{
 const {status,override}=await fixture(t);
 const connected=await status();
 assert.equal(connected.ga4.connected,true);
 assert.equal(connected.gsc.connected,true);
 assert.deepEqual(connected.sites,[settings.site]);
 override.sites=denied;
 const failed=await status();
 assert.equal(failed.gsc.connected,true);
 assert.deepEqual(failed.sites,[]);
 assert.match(failed.discoveryError,/could not be listed/);
});
test('a failed login is shared and then cleared, with no credential details in the response',async t=>{
 const {read,override,calls}=await fixture(t);
 override.auth=denied;
 const error=await read();
 assert.equal(error.sessions,null);
 assert.equal(error.clicks,null);
 assert.doesNotMatch(JSON.stringify(error),/private provider|refresh_token|client_secret/);
 assert.deepEqual(calls,['auth']);
 delete override.auth;
 assert.equal((await read()).clicks,7);
 assert.equal(calls.filter(k=>k==='auth').length,2);
});
test('incomplete Google responses cannot suppress another service or become a cached zero',async t=>{
 const {read,override,rows}=await fixture(t);
 override.series=()=>ok({rows:[{}]});
 override.summary=()=>ok({rows:[{metricValues:[]}]});
 override.inspection=()=>ok({inspectionResult:{}});
 const data=await read();
 assert.equal(data.clicks,7);
 assert.equal(data.sessions,null);
 assert.equal(data.series,null);
 assert.match(data.seriesError,/Analytics/);
 assert.match((await read('?kind=indexed')).error,/inspection/i);
 assert.equal(rows.size,1);
});
test('incomplete envelopes cannot verify access, save settings or cache zeros',async t=>{
 const {status,save,read,override,rows}=await fixture(t);
 override.summary=()=>ok({rowCount:1});
 override.search=()=>ok({});
 const checks=await status();
 assert.equal(checks.ga4.connected,false);
 assert.equal(checks.gsc.connected,false);
 for(const kind of ['ga4','gsc'])assert.equal((await save(kind)).status,502);
 const data=await read();
 assert.equal(data.sessions,null);
 assert.equal(data.clicks,null);
 assert.equal(data.series[0].sessions,3);
 assert.equal(rows.size,1);
 assert.equal(rows.get('google_connection')!.fetched_at,'2026-12-01T08:00:00Z');
});
const metricHeaders=['sessions','userEngagementDuration','activeUsers'].map(name=>({name}));
test('zero-row Google responses can omit repeated fields when the report metadata is present',async t=>{
 const {read,override,rows}=await fixture(t);
 override.summary=()=>ok({metricHeaders,metadata:{timeZone:'America/Chicago'}});
 override.search=()=>ok({responseAggregationType:'byProperty'});
 const data=await read();
 assert.equal(data.sessions,0);
 assert.equal(data.clicks,0);
 assert.equal(data.summaryError,'');
 assert.equal(data.searchError,'');
 assert.equal(rows.size,2);
});
test('reject missing rows, inconsistent counts and shuffled columns but preserve explicit zeros',async t=>{
 const {read,override,rows}=await fixture(t);
 const row={metricValues:['0','0','0'].map(value=>({value}))};
 for(const invalid of [
  {metricHeaders,rowCount:1,rows:[]},
  {metricHeaders,rowCount:2,rows:[row]},
  {metricHeaders:metricHeaders.toReversed(),rows:[row]},
  {metricHeaders,rowCount:-1,rows:[]}
 ]){
  override.summary=()=>ok(invalid);
  assert.equal((await read()).sessions,null);
  assert.equal(rows.size,1);
 }
 override.summary=()=>ok({metricHeaders,rowCount:1,rows:[row]});
 override.search=()=>ok({responseAggregationType:'byProperty',rows:[{clicks:0,impressions:0,ctr:0,position:0}]});
 const data=await read();
 assert.equal(data.sessions,0);
 assert.equal(data.engagement,0);
 assert.equal(data.clicks,0);
 assert.equal(rows.size,2);
});
test('an isolated report outage keeps working reports, retries once and is not cached',async t=>{
 const {read,override,calls,rows}=await fixture(t);
 override.series=()=>{throw new DOMException('test','TimeoutError');};
 const data=await read();
 assert.equal(data.sessions,12);
 assert.equal(data.engagement,40);
 assert.equal(data.clicks,7);
 assert.equal(data.series,null);
 assert.match(data.seriesError,/Analytics.*timed out/);
 assert.deepEqual(data.topPages,[{path:'/work/',views:9}]);
 assert.equal(calls.filter(k=>k==='series').length,2);
 assert.equal(rows.size,1);
 delete override.series;
 const healthy=await read();
 assert.deepEqual(healthy.series,[{date:'20261228',sessions:3}]);
 const prior=calls.length;
 assert.deepEqual(await read(),healthy);
 assert.equal(calls.length,prior);
 assert.equal(calls.filter(k=>k==='auth').length,1);
});
test('missing summaries or top pages are distinct from an empty report',async t=>{
 const {read,override}=await fixture(t);
 override.summary=denied;override.top=denied;
 const data=await read();
 assert.equal(data.sessions,null);
 assert.equal(data.engagement,null);
 assert.equal(data.topPages,null);
 assert.match(data.topPagesError,/Analytics/);
 assert.equal(data.series[0].sessions,3);
 assert.equal(data.source.analyticsTimeZone,'America/Chicago');
 assert.equal(data.clicks,7);
});
test('Search Console recovers immediately, preserves valid zeros and refreshes after a save',async t=>{
 const {read,override,calls,save,rows}=await fixture(t);
 override.search=denied;
 const error=await read();
 assert.equal(error.sessions,12);
 assert.equal(error.clicks,null);
 assert.match(error.searchError,/Search Console/);
 assert.doesNotMatch(JSON.stringify(error),/private provider/);
 assert.equal(rows.size,1);
 override.search=()=>ok({rows:[]});
 const empty=await read();
 assert.equal(empty.clicks,0);
 assert.equal(empty.impressions,0);
 assert.equal(empty.searchError,'');
 delete override.search;
 assert.equal((await save('gsc')).status,200);
 assert.equal((await read()).clicks,7);
 assert.equal(calls.filter(k=>k==='summary').length,3);
});
test('coalesce OAuth calls, recover once on expiry and distinguish throttling from permission loss',async t=>{
 const {read,calls,override}=await fixture(t);
 let n=0;
 override.search=()=>++n===1?new Response(null,{status:401}):ok({rows:[{clicks:4,impressions:7}]});
 override.summary=()=>new Response(null,{status:429});
 const data=await read();
 assert.equal(data.clicks,4);
 assert.equal(calls.filter(k=>k==='auth').length,2);
 assert.equal(calls.filter(k=>k==='summary').length,1);
 assert.match(data.summaryError,/quota|limit/i);
 assert.equal(data.sessions,null);
});
test('weekly failures in device breakdowns preserve comparable totals with explicit coverage gaps',async t=>{
 const {api,override}=await fixture(t);
 override.top=denied;
 const reports=await api.reviewGoogle(settings,new Set(['/']));
 const [ga4,gsc]=reports;
 for(const source of [ga4,gsc]){
  assert.equal(source.available,true);
  assert.match(source.gap,/devices/i);
  assert.equal(source.periods[0].devices,null);
 }
 const comparison=trafficComparisons(reports);
 assert.equal(comparison.find(x=>x.label==='Sessions')?.current,12);
 assert.equal(comparison.find(x=>x.label==='Engagement rate')?.current,0.5);
 assert.equal(comparison.find(x=>x.label==='Key events')?.current,2);
 assert.equal(comparison.find(x=>x.label==='Search clicks')?.previous,7);
});
test('partial weekly rows cannot invent engagement or key events or hide healthy breakdowns',async t=>{
 const {api,override}=await fixture(t);
 const headers=['sessions','engagedSessions','engagementRate','keyEvents'].map(name=>({name}));
 override.summary=()=>ok({metricHeaders:headers,metadata:{timeZone:'America/Chicago'},rowCount:1,rows:[{metricValues:[{value:'44'}]}]});
 const reports=await api.reviewGoogle(settings,new Set(['/']));
 assert.equal(reports[0].available,true);
 assert.match(reports[0].gap,/summary/);
 assert.equal(reports[0].periods[0].summary,null);
 assert.equal(reports[0].periods[0].devices.rows[0].sessions,12);
 const comparison=trafficComparisons(reports);
 for(const item of comparison.filter(x=>x.source==='GA4'))assert.equal(item.current,null);
 assert.equal(comparison.find(x=>x.label==='Search clicks')?.current,7);
});
test('a missing weekly summary is not converted to a zero and a full outage stays unavailable',async t=>{
 const {api,override}=await fixture(t);
 override.summary=denied;
 const reports=await api.reviewGoogle(settings,new Set(['/']));
 assert.equal(reports[0].periods[0].summary,null);
 assert.match(reports[0].gap,/summary/);
 assert.equal(trafficComparisons(reports).find(x=>x.label==='Sessions')?.current,null);
 override.stream=denied;override.search=denied;override.top=denied;
 const deniedReports=await api.reviewGoogle(settings,new Set(['/']));
 assert.deepEqual(deniedReports.map((s:{available:boolean})=>s.available),[false,false,false]);
 assert.deepEqual(trafficComparisons(deniedReports),[]);
});
test('return only complete URL inspection counts and reuse the daily cache',async t=>{
 const {read,calls,override,save}=await fixture(t);
 override.inspection=denied;
 assert.match((await read('?kind=indexed')).error,/Search Console/);
 delete override.inspection;
 const report=await read('?kind=indexed');
 assert.equal(report.count,2);
 assert.equal(report.total,2);
 assert.deepEqual(await read('?kind=indexed'),report);
 assert.equal(calls.filter(k=>k==='inspection').length,4);
 assert.equal((await save('gsc')).status,200);
 override.inspection=denied;
 assert.match((await read('?kind=indexed')).error,/Search Console/);
 assert.equal(calls.filter(k=>k==='inspection').length,6);
});
test('an in-progress inspection cannot return or cache a stale count after reverification',async t=>{
 const {read,override,save,rows}=await fixture(t);
 const started=Promise.withResolvers<void>(),release=Promise.withResolvers<void>();
 override.inspection=async()=>{
  started.resolve();
  await release.promise;
  return ok({inspectionResult:{indexStatusResult:{verdict:'PASS'}}});
 };
 const pending=read('?kind=indexed');
 await started.promise;
 try{assert.equal((await save('gsc')).status,200);}
 finally{release.resolve();}
 const result=await pending;
 assert.equal(result.count,undefined);
 assert.match(result.error,/changed|rechecked/i);
 assert.equal(rows.size,1);
 override.inspection=denied;
 assert.match((await read('?kind=indexed')).error,/Search Console/);
});
