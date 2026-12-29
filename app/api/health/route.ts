import {apiBase} from '@/lib/api';
import {traced} from '@/lib/logger';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export async function GET(req:Request){
 return traced(req,async()=>{
  let reachable=false;
  try{const res=await fetch(apiBase()+'/api/v1/resources?page=1&limit=1',{cache:'no-store',signal:AbortSignal.timeout(5000)});reachable=res.ok;}catch{}
  return Response.json({status:reachable?'healthy':'unhealthy',uptime:Math.round(process.uptime()),timestamp:new Date().toISOString(),dependencies:{api:reachable?'up':'down'}},{status:reachable?200:503,headers:{'Cache-Control':'no-store'}});
 });
}
