import {randomUUID,timingSafeEqual} from 'node:crypto';
import {ApiError,catalogue,paginate,createBooking,changeStatus} from './domain';
import {readBookings,updateBookings} from './store';
import {issueToken,verifyToken} from './token';
import type {User} from './types';
const demoUsers:User[]=[{id:'student1',username:'student1',role:'student'},{id:'staff1',username:'staff1',role:'staff'}];
function json(data:unknown,status=200){return Response.json(data,{status,headers:{'Cache-Control':'no-store'}});}
function required(request:Request,role:'student'|'staff'){const user=verifyToken(request.headers.get('authorization'));if(!user)throw new ApiError(401,'Login required.');if(user.role!==role)throw new ApiError(403,role+' access required.');return user;}
async function body(request:Request){try{const b=await request.json();if(!b||typeof b!=='object'||Array.isArray(b))throw Error();return b;}catch{throw new ApiError(422,'Invalid request body.');}}
function passwordMatches(value:unknown){const pass=Buffer.from('pass1234');return typeof value==='string'&&Buffer.byteLength(value)===pass.length&&timingSafeEqual(Buffer.from(value),pass);}
export async function handleApi(req:Request,parts:string[]):Promise<Response>{
 try{
 const path=parts.join('/'), method=req.method, params=new URL(req.url).searchParams;
 if(method==='POST'&&path==='auth/login'){const b=await body(req),user=demoUsers.find(u=>u.username===b.username);if(!user||!passwordMatches(b.password))throw new ApiError(401,'Invalid username or password.');return json({accessToken:issueToken(user),user});}
 if(method==='GET'&&path==='resources'){return json(paginate(readBookings(),params.get('q')||'',Number(params.get('page')||1),Number(params.get('limit')||6)));}
 if(method==='GET'&&parts[0]==='resources'&&parts.length===2){const slot=catalogue(readBookings()).find(s=>s.id===parts[1]);if(!slot)throw new ApiError(404,'Clinic slot not found.');return json({data:slot});}
 if(method==='POST'&&path==='bookings'){const u=required(req,'student'),b=await body(req);return json({data:updateBookings(items=>createBooking(items,u,b.resourceId,randomUUID(),new Date().toISOString()))},201);}
 if(method==='GET'&&path==='bookings/mine'){const u=required(req,'student');return json({data:readBookings().filter(b=>b.username===u.username)});}
 if(method==='GET'&&path==='bookings'){required(req,'staff');return json({data:readBookings()});}
 if(method==='PATCH'&&parts[0]==='bookings'&&parts[2]==='status'&&parts.length===3){const u=required(req,'staff'),b=await body(req);return json({data:updateBookings(items=>changeStatus(items,u,parts[1],b.status))});}
 return json({message:'Endpoint not found.'},404);
 }catch(e){return e instanceof ApiError?json({message:e.message},e.status):json({message:'Service unavailable.'},503);}
}
