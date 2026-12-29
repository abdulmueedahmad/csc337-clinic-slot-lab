import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getResource} from '@/lib/api';
import type {Slot} from '@/lib/types';
export const revalidate=60;
export async function generateStaticParams(){return [];}
export default async function ResourceDetail({params}:{params:Promise<{id:string}>}){
 const {id}=await params;let slot:Slot;try{slot=(await getResource(id)).data;}catch(e){if((e as {status?:number}).status===404)notFound();throw e;}
 return <div className="wrap py-12"><Link href="/resources" className="text-sm font-semibold text-teal">← All clinic slots</Link><section className="panel mt-6 max-w-3xl"><span className="text-sm font-semibold text-teal">CLINIC SLOT</span><h1 className="mt-2 text-4xl font-bold">{slot.name}</h1><p className="mt-3 text-lg text-slate-600">{slot.description}</p><dl className="my-8 grid gap-5 border-y border-slate-100 py-6 sm:grid-cols-3">{[['Date',slot.date],['Time',slot.time],['Location',slot.location]].map(([k,v])=><div key={k}><dt className="text-sm text-slate-500">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>)}</dl><Link href={'/dashboard?slot='+encodeURIComponent(slot.id)} className="btn">Make appointment</Link><p className="mt-4 text-sm text-slate-500">Current availability is checked when booking.</p></section></div>
}
