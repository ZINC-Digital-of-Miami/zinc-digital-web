import {setTimeout as delay} from 'node:timers/promises';
import {validateGoogleReport} from './google-reports';

type Credential={value:string;expires:number};
const retryable=new Set([408,500,502,503,504]);
const backoff=()=>delay(250+Math.random()*250);

function serviceName(url:string){
 const {origin,pathname}=new URL(url);
 if(origin==='https://analyticsdata.googleapis.com'||origin==='https://analyticsadmin.googleapis.com')return 'Google Analytics';
 if(origin==='https://searchconsole.googleapis.com'||(origin==='https://www.googleapis.com'&&pathname.startsWith('/webmasters/')))return 'Search Console';
 throw new Error('Unknown Google reporting service.');
}

function failure(service:string,status:number){
 if(status===401)return new Error(service+' could not authenticate. Check the Google login in Backend.');
 if(status===403||status===404)return new Error(service+' cannot access the selected property. Check the connected account’s permissions and verify the property in Backend.');
 if(status===429)return new Error(service+' reached its request limit. Try again later.');
 if(status===408||status===504)return new Error(service+' timed out. Refresh to try again.');
 if(status===400)return new Error(service+' rejected the report request. Check the selected property and report settings.');
 return new Error(service+' is temporarily unavailable. Refresh to try again.');
}

/** All calls are read-only, including Google's POST-based reporting and inspection APIs. */
export function createGoogleReader(authorize:()=>Promise<Credential>){
 let credential:Credential|undefined;
 let pending:Promise<Credential>|undefined;
 function token(){
  if(credential&&credential.expires>Date.now()+60000)return credential;
  // Concurrent dashboards and review reports must share one OAuth exchange.
  pending??=authorize().then(value=>credential=value).finally(()=>{pending=undefined;});
  return pending;
 }
 return async function read(url:string,body?:unknown){
  const service=serviceName(url);
  for(let attempt=0;attempt<2;attempt++){
   let session:Credential;
   try{session=await token();}
   catch{throw new Error(service+' could not sign in to Google. Check the Google connection in Backend.');}
   let response:Response,result;
   try{
    response=await fetch(url,{
     method:body===undefined?'GET':'POST',redirect:'error',
     headers:{authorization:'Bearer '+session.value,'content-type':'application/json'},
     body:JSON.stringify(body),signal:AbortSignal.timeout(10000)
    });
    if(response.ok){
     result=await response.json();
     if(!result||typeof result!=='object'||Array.isArray(result)||result.error)throw new Error();
    }
   }catch(error){
    const timeout=error instanceof Error&&(error.name==='TimeoutError'||error.name==='AbortError');
    if(!attempt&&(timeout||error instanceof TypeError)){await backoff();continue;}
    throw failure(service,timeout?408:0);
   }
   if(response.ok){
    validateGoogleReport(url,body,result);
    return result;
   }
   // Never relay a provider payload or an OAuth token to the admin or review evidence.
   await response.body?.cancel().catch(()=>{});
   if(response.status===401){
    if(credential===session)credential=undefined;
    if(!attempt)continue;
   }
   if(!attempt&&retryable.has(response.status)){await backoff();continue;}
   throw failure(service,response.status);
  }
  throw failure(service,0);
 };
}
