import {getServerSession} from 'next-auth';
import {redirect} from 'next/navigation';
import {authOptions} from '@/lib/auth';
import {getStaffBookings} from '@/lib/api';
import StaffTable from '@/components/StaffTable';
export const dynamic='force-dynamic';
export default async function Staff(){const session=await getServerSession(authOptions);if(!session)redirect('/login?callbackUrl=%2Fstaff');if(session.user.role!=='staff')redirect('/dashboard');
 let data;try{data=(await getStaffBookings(session.accessToken)).data;}catch{return <div className="wrap py-12"><h1 className="text-3xl font-bold">Staff dashboard</h1><p role="alert" className="mt-4 text-red-700">Unable to load staff data.</p></div>}
 return <div className="wrap py-12"><h1 className="text-4xl font-bold">Staff dashboard</h1><p className="mt-2 text-slate-600">Review appointments and move each status forward.</p><StaffTable initial={data} token={session.accessToken}/></div>}
