import type {Booking, ListResult, Slot} from './types';
export function apiBase(){return (process.env.API_BASE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:3000')).replace(/\/$/,'');}
export async function readApi<T>(path:string,init:RequestInit & {next?:{revalidate:number}}={}):Promise<T>{
 const response=await fetch(apiBase()+'/api/v1'+path,init);
 if(!response.ok)throw Object.assign(new Error('API request failed ('+response.status+')'),{status:response.status});
 return response.json() as Promise<T>;
}
export const getResources=(q:string,page:number)=>readApi<ListResult<Slot>>('/resources?'+new URLSearchParams({q,page:String(page),limit:'4'}),{cache:'no-store'});
export const getResource=(id:string)=>readApi<{data:Slot}>('/resources/'+encodeURIComponent(id),{next:{revalidate:60}});
export const getStaffBookings=(token:string)=>readApi<{data:Booking[]}>('/bookings',{cache:'no-store',headers:{Authorization:'Bearer '+token}});
