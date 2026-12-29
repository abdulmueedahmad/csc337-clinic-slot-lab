import {getServerSession} from 'next-auth';
import {redirect} from 'next/navigation';
import {authOptions} from '@/lib/auth';
import Dashboard from '@/components/Dashboard';
export const dynamic='force-dynamic';
export default async function DashboardPage({searchParams}:{searchParams:Promise<{slot?:string}>}){const session=await getServerSession(authOptions);if(!session)redirect('/login?callbackUrl=%2Fdashboard');if(session.user.role!=='student')redirect('/staff');const p=await searchParams;return <Dashboard token={session.accessToken} username={session.user.name||'student'} initialSlot={p.slot||''}/>}
