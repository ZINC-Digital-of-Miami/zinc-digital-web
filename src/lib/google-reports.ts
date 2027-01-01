// Validate each native report before its consumer marks that part available.
// Google may omit empty repeated fields and a zero rowCount in JSON.
type Column={name:string};
type DateWindow={startDate?:string;endDate?:string};
type AnalyticsQuery={metrics:Column[];dimensions?:Column[];limit?:number;offset?:number;dateRanges?:DateWindow[]};
type AnalyticsRow={metricValues?:{value:string}[];dimensionValues?:{value:string}[]};
type AnalyticsResult={
 metricHeaders?:Column[];dimensionHeaders?:Column[];rowCount?:number;rows?:AnalyticsRow[];
 metadata?:{timeZone?:string;emptyReason?:string};
};
type SearchQuery=DateWindow&{dimensions?:string[];rowLimit?:number};
type SearchResult={responseAggregationType?:string;rows?:{keys?:string[];clicks:number;impressions:number;ctr?:number;position?:number}[]};

function reportingDay(iso:string,range?:DateWindow){
 const calendar=/^\d{4}-\d{2}-\d{2}$/;
 if(!calendar.test(iso))return false;
 const day=new Date(iso+'T00:00:00Z');
 if(!Number.isFinite(day.getTime())||day.toISOString().slice(0,10)!==iso)return false;
 if(range?.startDate&&calendar.test(range.startDate)&&iso<range.startDate)return false;
 if(range?.endDate&&calendar.test(range.endDate)&&iso>range.endDate)return false;
 return true;
}
function matches(columns:Column[]|undefined,expected:Column[]){
 return (!expected.length&&columns===undefined)||(Array.isArray(columns)&&columns.length===expected.length&&expected.every(({name},i)=>columns[i]?.name===name));
}
function validAnalytics(query:AnalyticsQuery,data:AnalyticsResult){
 const {metrics,dimensions=[],limit=10000,offset=0}=query;
 const {rows=[],rowCount,metadata}=data;
 if(!Array.isArray(rows)||!matches(data.metricHeaders,metrics)||!matches(data.dimensionHeaders,dimensions))return false;
 // rowCount describes the entire query, including rows beyond the requested page.
 if(rowCount!==undefined&&(!Number.isSafeInteger(rowCount)||rowCount<0||rows.length!==Math.min(limit,Math.max(0,rowCount-offset))))return false;
 if(rows.length>limit||(!dimensions.length&&rows.length>1))return false;
 if(!rows.length&&rowCount===undefined&&!metadata?.timeZone&&!metadata?.emptyReason)return false;
 if(metadata?.timeZone!==undefined){
  if(typeof metadata.timeZone!=='string')return false;
  try{new Intl.DateTimeFormat('en-US',{timeZone:metadata.timeZone});}catch{return false;}
 }
 const days=new Set<string>();
 return rows.every(row=>{
  const values=row?.metricValues,labels=row?.dimensionValues===undefined?[]:row.dimensionValues;
  if(!Array.isArray(values)||values.length!==metrics.length)return false;
  if(!Array.isArray(labels)||labels.length!==dimensions.length)return false;
  return metrics.every((_,i)=>{
   const v=values[i]?.value;
   return typeof v==='string'&&v.trim()!==''&&Number.isFinite(Number(v))&&Number(v)>=0;
  })&&dimensions.every(({name},i)=>{
   const v=labels[i]?.value;
   if(typeof v!=='string')return false;
   if(name!=='date')return true;
   if(!/^\d{8}$/.test(v)||!reportingDay(v.slice(0,4)+'-'+v.slice(4,6)+'-'+v.slice(6),query.dateRanges?.[0]))return false;
   if(dimensions.length===1&&days.has(v))return false;
   days.add(v);
   return true;
  });
 });
}

function validSearch(query:SearchQuery,data:SearchResult){
 const {dimensions=[],rowLimit=1000}=query;
 const {rows=[],responseAggregationType:aggregation}=data;
 if(data.rows===undefined||aggregation!==undefined){
  if(!aggregation||!['byProperty','byPage','byNewsShowcasePanel'].includes(aggregation))return false;
 }
 if(!Array.isArray(rows)||rows.length>rowLimit||(!dimensions.length&&rows.length>1))return false;
 const ranked=dimensions.length===1&&['query','date'].includes(dimensions[0]);
 const seen=new Set<string>();
 return rows.every(row=>{
  const keys=row?.keys===undefined?[]:row.keys;
  if(!Array.isArray(keys)||keys.length!==dimensions.length||keys.some(key=>typeof key!=='string'||!key.trim()))return false;
  if(dimensions.some((name,i)=>name==='date'&&!reportingDay(keys[i],query)))return false;
  // Rank comparisons and language groups drop rows without a usable position.
  if(ranked){
   if(!row.impressions||row.position===undefined||row.position<1||seen.has(keys[0]))return false;
   seen.add(keys[0]);
  }
  return [row?.clicks,row?.impressions].every(n=>Number.isFinite(n)&&n>=0)&&
   [row?.ctr,row?.position].every(n=>n===undefined||(Number.isFinite(n)&&n>=0));
 });
}

export function validateGoogleReport(url:string,query:unknown,data:unknown){
 if(url.endsWith(':runReport')&&!validAnalytics(query as AnalyticsQuery,data as AnalyticsResult))throw new Error('Google Analytics returned an incomplete report.');
 if(url.endsWith('/searchAnalytics/query')&&!validSearch(query as SearchQuery,data as SearchResult))throw new Error('Search Console returned an incomplete report.');
}
