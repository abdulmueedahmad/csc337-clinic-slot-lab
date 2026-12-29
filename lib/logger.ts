import pino from 'pino';
import {randomUUID} from 'node:crypto';
const log=pino({base:null,redact:['password','accessToken','authorization'],level:'info'});
export async function traced(req:Request,handler:()=>Promise<Response>){
 const id=req.headers.get('x-correlation-id')||randomUUID();
 const context=log.child({correlationId:id,method:req.method,path:new URL(req.url).pathname});
 const start=Date.now();context.info('request started');let result:Response;
 try{result=await handler();}catch{result=Response.json({message:'Service unavailable.'},{status:503});}
 context.info({status:result.status,durationMs:Date.now()-start},'request finished');
 result.headers.set('x-correlation-id',id);return result;
}
