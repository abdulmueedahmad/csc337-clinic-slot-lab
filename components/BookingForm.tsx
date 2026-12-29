'use client';
import {useState} from 'react';
import type {Slot} from '@/lib/types';
export function BookingForm({slots,onBook,busy=false,apiError='',initialSlot=''}:{slots:Slot[];onBook:(id:string)=>void;busy?:boolean;apiError?:string;initialSlot?:string}){
 const [id,setId]=useState(initialSlot),[validation,setValidation]=useState('');
 return <form noValidate onSubmit={e=>{e.preventDefault();if(!id){setValidation('Choose a clinic slot.');return;}setValidation('');onBook(id);}} className="space-y-4"><div><label htmlFor="slot" className="label">Clinic slot</label><select id="slot" className="field" value={id} onChange={e=>{setId(e.target.value);setValidation('');}}><option value="">Select a clinic slot</option>{slots.map(s=><option key={s.id} value={s.id}>{s.name} • {s.date} • {s.time}{s.available?'':' (taken)'}</option>)}</select></div>{(validation||apiError)&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-800">{validation||apiError}</p>}<button disabled={busy} className="btn">{busy?'Booking…':'Book appointment'}</button></form>
}
