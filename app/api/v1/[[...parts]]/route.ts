import {handleApi} from '@/lib/api-handler';
import {traced} from '@/lib/logger';
export const runtime='nodejs';
export const dynamic='force-dynamic';
type Context={params:Promise<{parts?:string[]}>};
async function run(req:Request,ctx:Context){const {parts=[]}=await ctx.params;return traced(req,()=>handleApi(req,parts));}
export {run as GET,run as POST,run as PATCH};
