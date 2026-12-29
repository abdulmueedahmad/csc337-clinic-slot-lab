import {existsSync,mkdirSync,readFileSync,writeFileSync,renameSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {tmpdir} from 'node:os';
import type { Booking } from './types';
function file(){return process.env.LAB_DATA_FILE || (process.env.VERCEL?join(tmpdir(),'csc337-clinic-bookings.json'):join(process.cwd(),'.lab-data','bookings.json'));}
export function readBookings(): Booking[]{const p=file();return existsSync(p)?JSON.parse(readFileSync(p,'utf8')) as Booking[]:[];}
export function updateBookings<T>(fn:(bookings:Booking[])=>T):T{
 // Synchronous read-modify-write avoids interleaving requests within a process.
 // The local demo is durable on disk; serverless /tmp is instance-local and ephemeral.
 const p=file(), data=readBookings();const result=fn(data); mkdirSync(dirname(p),{recursive:true});
 const tmp=p+'.'+process.pid+'.tmp';writeFileSync(tmp,JSON.stringify(data,null,2));renameSync(tmp,p);return result;
}
