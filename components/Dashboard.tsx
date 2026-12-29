'use client';
import {QueryClient,QueryClientProvider,useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {useState} from 'react';
import {signOut} from 'next-auth/react';
import type {Booking,Slot} from '@/lib/types';
import {BookingForm} from './BookingForm';
async function request<T>(url:string,token:string,init:RequestInit={}):Promise<T>{
 const r=await fetch(url,{...init,cache:'no-store',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token,...init.headers}});const b=await r.json();if(!r.ok)throw new Error(b.message||'Request failed.');return b;
}
function Content({token,username,initialSlot}:{token:string;username:string;initialSlot:string}){
 const qc=useQueryClient();
 const bookings=useQuery({queryKey:['mine',username],queryFn:()=>request<{data:Booking[]}>('/api/v1/bookings/mine',token)});
 const slots=useQuery({queryKey:['slots'],queryFn:()=>request<{data:Slot[]}>('/api/v1/resources?limit=50',token)});
 const [message,setMessage]=useState('');
 const mutation=useMutation({mutationFn:(id:string)=>request<{data:Booking}>('/api/v1/bookings',token,{method:'POST',body:JSON.stringify({resourceId:id})}),
 onMutate:async(id)=>{setMessage('');await qc.cancelQueries({queryKey:['mine',username]});const previous=qc.getQueryData<{data:Booking[]}>(['mine',username]);const slot=slots.data?.data.find(s=>s.id===id);const item:Booking={id:'optimistic-'+Date.now(),resourceId:id,resourceName:slot?.name||'Clinic slot',username,status:'pending',createdAt:new Date().toISOString()};qc.setQueryData(['mine',username],{data:[...(previous?.data||[]),item]});return {previous};},
 onError:(_error,_id,ctx)=>{qc.setQueryData(['mine',username],ctx?.previous||{data:[]});},
 onSuccess:()=>setMessage('Appointment created successfully.'),
 onSettled:()=>{qc.invalidateQueries({queryKey:['mine',username]});qc.invalidateQueries({queryKey:['slots']});}});
 return <div className="wrap py-12"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold text-teal">Student dashboard</p><h1 className="mt-2 text-4xl font-bold">My appointments</h1><p className="mt-2 text-slate-600">Signed in as {username}</p></div><button className="secondary" onClick={()=>signOut({callbackUrl:'/login'})}>Sign out</button></div><div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.5fr]"><section className="panel"><h2 className="mb-4 text-xl font-bold">New appointment</h2>{slots.isPending?<p>Loading clinic slots…</p>:slots.isError?<p role="alert" className="text-red-700">{slots.error.message}</p>:<BookingForm slots={slots.data.data} initialSlot={initialSlot} onBook={id=>mutation.mutate(id)} busy={mutation.isPending} apiError={mutation.error?.message}/>}{message&&<p role="status" className="mt-4 text-sm font-semibold text-teal">{message}</p>}</section><section className="panel"><h2 className="mb-4 text-xl font-bold">Booking history</h2>{bookings.isPending?<p>Loading appointments…</p>:bookings.isError?<div role="alert"><p className="text-red-700">{bookings.error.message}</p><button className="secondary mt-3" onClick={()=>bookings.refetch()}>Retry</button></div>:!bookings.data.data.length?<p className="text-slate-500">No appointments yet.</p>:<ul className="divide-y divide-slate-100">{bookings.data.data.map(b=><li key={b.id} className="flex items-center justify-between gap-4 py-4"><div><p className="font-semibold">{b.resourceName}</p><small className="text-slate-500">{b.id.startsWith('optimistic-')?'Saving…':b.resourceId}</small></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-sm capitalize text-teal">{b.status}</span></li>)}</ul>}</section></div></div>
}
export default function Dashboard(props:{token:string;username:string;initialSlot:string}){const [client]=useState(()=>new QueryClient({defaultOptions:{queries:{retry:false}}}));return <QueryClientProvider client={client}><Content {...props}/></QueryClientProvider>}
