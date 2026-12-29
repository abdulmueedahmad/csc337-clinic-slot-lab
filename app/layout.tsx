import './globals.css';
import type {Metadata} from 'next';
import Link from 'next/link';
export const metadata:Metadata={title:'Campus Clinic | Appointment Service',description:'CSC337 campus resource booking demo'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className="min-h-screen flex flex-col">
 <header className="border-b border-slate-200 bg-white"><div className="wrap flex flex-wrap items-center justify-between gap-4 py-4"><Link href="/" className="flex items-center gap-3 font-bold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-teal text-2xl text-white">+</span><span>Campus Clinic<small className="block text-xs font-normal text-slate-500">Resource booking service</small></span></Link><nav aria-label="Main navigation" className="flex flex-wrap items-center gap-4 text-sm font-medium"><Link href="/resources">Clinic slots</Link><Link href="/dashboard">My appointments</Link><Link href="/staff">Staff</Link><Link href="/login" className="rounded-lg border border-slate-300 px-4 py-2">Sign in</Link></nav></div></header>
 <main className="flex-1">{children}</main><footer className="mt-14 border-t border-slate-200 bg-white"><div className="wrap flex flex-wrap justify-between gap-2 py-5 text-sm text-slate-600"><span>Abdul Mueed Ahmad — SP23-BCS-004</span><span>CSC337 • COMSATS University Islamabad • Academic demo</span></div></footer>
 </body></html>}
