// Validate each native report before its consumer marks that part available.
// Google may omit empty repeated fields and a zero rowCount in JSON.
type Column={name:string};
type AnalyticsQuery={metrics:Column[];dimensions?:Column[];limit?:number;offset?:number};
type AnalyticsRow={metricValues?:{value:string}[];dimensionValues?:{value:string}[]};
type AnalyticsResult={
 metricHeaders?:Column[];dimensionHeaders?:Column[];rowCount?:number;rows?:AnalyticsRow[];
 metadata?:{timeZone?:string;emptyReason?:string};
};
type SearchQuery={dimensions?:string[];rowLimit?:number};
type SearchResult={responseAggregationType?:string;rows?:{keys?:string[];clicks:number;impressions:number;ctr?:number;position?:number}[]};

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
 return rows.every(row=>{
  const values=row?.metricValues,labels=row?.dimensionValues===undefined?[]:row.dimensionValues;
  if(!Array.isArray(values)||values.length!==metrics.length)return false;
  if(!Array.isArray(labels)||labels.length!==dimensions.length)return false;
  return metrics.every((_,i)=>{
   const v=values[i]?.value;
   return typeof v==='string'&&v.trim()!==''&&Number.isFinite(Number(v))&&Number(v)>=0;
  })&&dimensions.every(({name},i)=>{
   const v=labels[i]?.value;
   return typeof v==='string'&&(name!=='date'||/^\d{8}$/.test(v));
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
 return rows.every(row=>{
  const keys=row?.keys===undefined?[]:row.keys;
  if(!Array.isArray(keys)||keys.length!==dimensions.length||keys.some(key=>typeof key!=='string'))return false;
  return [row?.clicks,row?.impressions].every(n=>Number.isFinite(n)&&n>=0)&&
   [row?.ctr,row?.position].every(n=>n===undefined||(Number.isFinite(n)&&n>=0));
 });
}

export function validateGoogleReport(url:string,query:unknown,data:unknown){
 if(url.endsWith(':runReport')&&!validAnalytics(query as AnalyticsQuery,data as AnalyticsResult))throw new Error('Google Analytics returned an incomplete report.');
 if(url.endsWith('/searchAnalytics/query')&&!validSearch(query as SearchQuery,data as SearchResult))throw new Error('Search Console returned an incomplete report.');
}
