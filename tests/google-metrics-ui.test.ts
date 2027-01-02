import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {build} from 'esbuild';

const script=(await build({entryPoints:['src/scripts/admin/metrics.ts'],bundle:true,format:'iife',write:false})).outputFiles[0].text;
function node(){
 return {textContent:'Loading…',hidden:false,children:[] as any[],dataset:{},style:{},setAttribute(){},
  replaceChildren(){this.children=[];},append(...items:unknown[]){this.children.push(...items);}};
}
function render(view:'stats'|'dashboard',data:object,indexed:Promise<Response>=Promise.resolve(Response.json({count:2,total:3}))){
 const metrics:Record<string,ReturnType<typeof node>>={};
 for(const key of ['period','updated','source',...view==='stats'?['sessions','engagement']:['clicks','indexed']])metrics[key]=node();
 const errors=node(),pages=node(),chart={...node(),after(){},parentElement:{querySelector:()=>null}};
 const region={isConnected:true,querySelectorAll:()=>Object.values(metrics),querySelector:(s:string)=>{
  if(s==='[data-series]')return chart;
  if(s==='[data-google-error]')return errors;
  if(s==='[data-top-pages]')return view==='dashboard'?pages:null;
  return metrics[s.match(/"(.+)"/)?.[1]??'']||null;
 }};
 const document={querySelector:()=>region,createElement:node,addEventListener(){}};
 const fetch=async (url:string)=>url.endsWith('?kind=indexed')?indexed:Response.json(data);
 vm.runInNewContext(script,{document,fetch});
 return {metrics,errors,pages,chart};
}
const tick=()=>new Promise<void>(resolve=>setImmediate(resolve));
const result={sessions:0,engagement:0,clicks:0,series:[{date:'20261230',sessions:0}],topPages:[],
 range:{start:'2026-12-30',end:'2026-12-31'},fetched_at:'2027-01-01T14:00:00Z'};

test('Stats distinguishes zero sessions from missing days and ignores unrelated Search Console errors',async()=>{
 const {metrics,errors,chart}=render('stats',{...result,searchError:'Search Console cannot access the property.'});
 await tick();
 assert.equal(metrics.sessions.textContent,'0');
 assert.equal(metrics.engagement.textContent,'0 s');
 assert.equal(errors.hidden,true);
 assert.equal(chart.children[0].dataset.missing,'false');
 assert.equal(chart.children[1].dataset.missing,'true');
});
test('failed GA4 components and a delayed inspection cannot overwrite working clicks or each other',async()=>{
 let finish!:(r:Response)=>void;
 const inspection=new Promise<Response>(resolve=>finish=resolve);
 const {metrics,errors,pages,chart}=render('dashboard',{...result,series:null,topPages:null,seriesError:'Analytics timed out.',topPagesError:'Analytics timed out.'},inspection);
 await tick();
 assert.equal(metrics.clicks.textContent,'0');
 assert.equal(metrics.indexed.textContent,'Loading…');
 assert.equal(errors.textContent,'Analytics timed out.');
 assert.equal(errors.hidden,false);
 assert.match(pages.children[0].textContent,/unavailable/);
 assert.match(chart.textContent,/unavailable/);
 finish(Response.json({error:'Search Console denied access.'},{status:502}));
 await tick();
 assert.equal(metrics.indexed.textContent,'Unavailable');
 assert.match(errors.textContent,/Analytics timed out.*Search Console denied/);
});
test('only failed summary cards show unavailable while daily data remains visible',async()=>{
 const {metrics,errors,chart}=render('stats',{...result,sessions:null,engagement:null,summaryError:'Analytics could not load the report.'});
 await tick();
 assert.equal(metrics.sessions.textContent,'Unavailable');
 assert.equal(metrics.engagement.textContent,'Unavailable');
 assert.equal(chart.children.length,2);
 assert.match(errors.textContent,/Analytics/);
});
