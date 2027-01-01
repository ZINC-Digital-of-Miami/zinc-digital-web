export const prerender=false;
import type {APIRoute} from 'astro';
import {requireStaff} from '../../../lib/auth';
import {createServerClient} from '../../../lib/supabase';
import {reply} from '../../../lib/admin-http';
import {metrics,indexed,googleConfig,savedGoogleConnection} from '../../../lib/google';
export const GET:APIRoute=async ctx=>{
 const staff=requireStaff(ctx);if(staff instanceof Response)return staff;
 if(!googleConfig().account)return reply({error:'Connect Google to load Analytics and Search Console.'},503);
 const sb=createServerClient(ctx),isIndexed=ctx.url.searchParams.get('kind')==='indexed';
 try{
  const {settings:config,verifiedAt}=await savedGoogleConnection(sb);
  const key=(isIndexed?'google_indexed:':'google_metrics:v3:')+config.property+':'+config.site;
  const cached=await sb.from('admin_cache').select('value,fetched_at').eq('key',key).maybeSingle();
  if(cached.error)return reply({error:'Metrics cache is unavailable. Apply the admin migration first.'},503);
  const ttl=isIndexed?86400000:21600000;
  const previous=cached.data;
  // Rechecking the same property must invalidate earlier results, even for an in-flight read.
  if(previous&&Date.now()-Date.parse(previous.fetched_at)<ttl&&previous.value?.verifiedAt===verifiedAt){
   return reply({...previous.value,fetched_at:previous.fetched_at});
  }
  const value={...await (isIndexed?indexed(config):metrics(config)),verifiedAt};
  // Inspections can span many batches. Discard results if the owner saved
  // settings while they were in progress, even for the same property.
  const current=await savedGoogleConnection(sb);
  if(current.verifiedAt!==verifiedAt||current.settings.property!==config.property||current.settings.site!==config.site){
   return reply({error:'The Google connection changed during this check. Refresh to try again.'},409);
  }
  const fetched_at=new Date().toISOString();
  if('searchError' in value&&(value.searchError||value.summaryError||value.seriesError||value.topPagesError)){
   return reply({...value,fetched_at});
  }
  const saved=await sb.from('admin_cache').upsert({key,value,fetched_at});
  if(saved.error)return reply({...value,fetched_at,cacheError:'The Google report loaded but could not be cached.'});
  return reply({...value,fetched_at});
 }catch(e){return reply({error:e instanceof Error?e.message:'Metrics could not be loaded.'},502);}
};
