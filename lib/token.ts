import {createHmac,timingSafeEqual} from 'node:crypto';
import type {User} from './types';
function secret(){const s=process.env.API_TOKEN_SECRET;if(!s)throw Error('API_TOKEN_SECRET not set');return s;}
function signature(payload:string){return createHmac('sha256',secret()).update(payload).digest('base64url');}
export function issueToken(user:User){const payload=Buffer.from(JSON.stringify({...user,exp:Math.floor(Date.now()/1000)+3600})).toString('base64url');return payload+'.'+signature(payload);}
export function verifyToken(header:string|null):User|null{
 if(!header?.startsWith('Bearer '))return null;
 try{const [payload,sig,extra]=header.slice(7).split('.');if(!payload||!sig||extra)return null;const expected=signature(payload);if(sig.length!==expected.length||!timingSafeEqual(Buffer.from(sig),Buffer.from(expected)))return null;
 const p=JSON.parse(Buffer.from(payload,'base64url').toString('utf8'));
 if(p.exp<=Date.now()/1000||!['student','staff'].includes(p.role)||typeof p.username!=='string'||typeof p.id!=='string')return null;
 return {id:p.id,username:p.username,role:p.role};
 }catch{return null;}
}
