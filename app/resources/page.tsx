import Link from 'next/link';
import {getResources} from '@/lib/api';
import {ResourceCard} from '@/components/ResourceCard';
export const dynamic='force-dynamic';
export default async function Resources({searchParams}:{searchParams:Promise<{q?:string;page?:string}>}){
 const params=await searchParams,q=typeof params.q==='string'?params.q:'',page=Math.max(1,Math.floor(Number(params.page)||1));
 let result;try{result=await getResources(q,page);}catch{return <div className="wrap py-14"><h1 className="text-3xl font-bold">Clinic slots</h1><p role="alert" className="mt-4 text-red-700">Catalogue unavailable. Please try again.</p></div>}
 const {data,meta}=result;const href=(n:number)=>'/resources?'+new URLSearchParams({q,page:String(n)});
 return <div className="wrap py-12"><p className="font-semibold text-teal">Appointment catalogue</p><h1 className="mb-3 mt-2 text-4xl font-bold">Clinic slots</h1><p className="text-slate-600">Find a suitable time and view the slot details.</p><form action="/resources" className="my-7 flex gap-3"><label className="sr-only" htmlFor="q">Search clinic slots</label><input className="field" id="q" name="q" defaultValue={q} placeholder="Search by service or location…"/><button className="btn">Search</button></form><div className="mb-4 text-sm text-slate-500">{meta.total} slots found</div><div className="grid gap-5 md:grid-cols-2">{data.map(slot=><ResourceCard key={slot.id} slot={slot}/>)}</div>{!data.length&&<p className="panel">No clinic slots match your search.</p>}<nav aria-label="Pagination" className="mt-7 flex items-center gap-3">{page>1&&<Link className="secondary" href={href(page-1)}>Previous</Link>}<span className="text-sm text-slate-600">Page {meta.page} of {Math.max(1,meta.totalPages)}</span>{page<meta.totalPages&&<Link className="secondary" href={href(page+1)}>Next</Link>}</nav></div>
}
