import {metricSeries} from '../../lib/metric-series';

type Range={start:string;end:string};
type Series={date:string;sessions:number}[];
type Page={path:string;views:number};

function drawSeries(chart:Element,rows:Series|null,range:Range){
 const region=chart.parentElement!;
 chart.replaceChildren();
 if(!rows){
  chart.textContent='Organic sessions unavailable.';
  region.querySelector('[data-series-values]')?.remove();
  return;
 }
 const series=metricSeries(rows,range),max=Math.max(1,...series.map(x=>x.sessions??0));
 for(const point of series){const bar=document.createElement('i');bar.style.height=point.sessions===null||point.sessions===0?'2px':(point.sessions/max*100)+'%';bar.dataset.missing=String(point.sessions===null);bar.title=point.date+': '+(point.sessions===null?'Not reported':point.sessions+' organic sessions');bar.setAttribute('aria-hidden','true');chart.append(bar);}
 let detail=region.querySelector('[data-series-values]');if(!detail){detail=document.createElement('details');detail.setAttribute('data-series-values','');chart.after(detail);}
 detail.replaceChildren();const summary=document.createElement('summary');summary.textContent='Daily values · gaps mean not reported';detail.append(summary);
 const table=document.createElement('table');table.className='a-series-table';const caption=document.createElement('caption');caption.textContent='Organic sessions by reporting date';table.append(caption);
 const head=document.createElement('tr');for(const label of ['Date','Organic sessions']){const th=document.createElement('th');th.scope='col';th.textContent=label;head.append(th);}table.append(head);
 for(const point of series){const row=document.createElement('tr'),date=document.createElement('td'),value=document.createElement('td');date.textContent=point.date;value.textContent=point.sessions===null?'Not reported':point.sessions.toLocaleString();row.append(date,value);table.append(row);}detail.append(table);
}

function drawPages(top:Element,rows:Page[]|null){
 top.replaceChildren();
 if(!rows?.length){
  const empty=document.createElement('li');
  empty.textContent=rows?'No page views in this period.':'Top pages unavailable.';
  top.append(empty);return;
 }
 for(const page of rows){
  const li=document.createElement('li');li.className='a-actions';
  const path=document.createElement('span');path.textContent=page.path;
  const views=document.createElement('strong');views.textContent=page.views.toLocaleString()+' views';
  li.append(path,views);top.append(li);
 }
}

async function readReport(suffix=''){
 const res=await fetch('/api/admin/metrics/'+suffix);
 const data=await res.json().catch(()=>null);
 if(!res.ok||!data)throw new Error(data?.error||'Google reports could not be loaded. Refresh to try again.');
 return data;
}

// Focus refreshes can replace the dashboard while the daily inspection is still running.
let inspection:ReturnType<typeof readReport>|undefined;
async function load(){
 const region=document.querySelector('[data-google-metrics]');if(!region)return;
 const notice=region.querySelector<HTMLElement>('[data-google-error]')!;
 const errors=new Set<string>();
 const warn=(message?:string)=>{
  if(message)errors.add(message);
  notice.textContent=[...errors].join(' ');notice.hidden=!errors.size;
 };
 const metric=(name:string)=>region.querySelector<HTMLElement>('[data-metric="'+name+'"]');
 const set=(key:string,value:string)=>{const card=metric(key);if(card)card.textContent=value;};
 const card=metric('indexed'),chart=region.querySelector('[data-series]'),top=region.querySelector('[data-top-pages]');
 if(card){
  inspection??=readReport('?kind=indexed').finally(()=>{inspection=undefined;});
  inspection.then(data=>{
   card.textContent=data.count+' / '+data.total;warn(data.cacheError);
  }).catch(e=>{card.textContent='Unavailable';warn('Indexed pages unavailable. '+e.message);});
 }
 try{
  const data=await readReport();
  if(!region.isConnected)return;
  const source=data.source;
  const searchDates=card&&data.searchRange?' · '+data.searchRange.start+' – '+data.searchRange.end:'';
  set('source',source?'GA4 property '+source.analyticsProperty+' · Reporting days: '+(source.analyticsTimeZone||'timezone unavailable')+(card?' · Search Console: '+(source.searchConsoleProperty||'not connected')+' (Pacific time)'+searchDates:''):'Google property details unavailable.');
  set('sessions',data.sessions==null?'Unavailable':data.sessions.toLocaleString());
  set('engagement',data.engagement==null?'Unavailable':Math.round(data.engagement)+' s');
  set('clicks',data.clicks==null?'Unavailable':data.clicks.toLocaleString());
  set('period',data.series?data.range.start+' – '+data.range.end:'');
  set('updated',new Date(data.fetched_at).toLocaleString('en-US',{timeZone:'America/Chicago'})+' CT');
  if(chart)drawSeries(chart,data.series,data.range);
  if(top)drawPages(top,data.topPages);
  if(metric('sessions'))warn(data.summaryError);
  if(metric('clicks'))warn(data.searchError);
  if(top)warn(data.topPagesError);
  warn(data.seriesError);warn(data.cacheError);
 }catch(e){
  for(const el of region.querySelectorAll('[data-metric]:not([data-metric="indexed"])'))if(el.textContent?.startsWith('Loading'))el.textContent='Unavailable';
  region.querySelector('[data-series-values]')?.remove();
  if(chart)chart.textContent='Organic sessions unavailable.';
  if(top)drawPages(top,null);
  warn((e as Error).message);
 }
}
void load();
document.addEventListener('admin:refresh',()=>void load());
