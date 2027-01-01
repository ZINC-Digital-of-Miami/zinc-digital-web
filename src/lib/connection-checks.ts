export type ConnectionCheck={name:string;status:'verified'|'configured'|'failed'|'unavailable';detail:string};
// Leave time to deliver the other results before the admin's 30-second fetch deadline.
export async function connectionCheck(name:string,operation:()=>Promise<string>,timeout=24000):Promise<ConnectionCheck>{
 let timer:ReturnType<typeof setTimeout>|undefined;
 try{
  const deadline=new Promise<never>((_,reject)=>{
   timer=setTimeout(()=>reject(new Error(name+' timed out. Check again.')),timeout);
  });
  return {name,status:'verified',detail:await Promise.race([operation(),deadline])};
 }
 catch(e){return{name,status:'failed',detail:e instanceof Error?e.message:'Access could not be verified.'};}
 finally{clearTimeout(timer);}
}
