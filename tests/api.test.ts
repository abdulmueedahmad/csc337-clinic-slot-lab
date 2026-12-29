/** @jest-environment node */
import supertest from 'supertest';
import {createServer} from 'node:http';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {handleApi} from '@/lib/api-handler';
const temp=mkdtempSync(join(tmpdir(),'clinic-lab-test-'));
beforeAll(()=>{process.env.LAB_DATA_FILE=join(temp,'bookings.json');process.env.API_TOKEN_SECRET='test-only-signing-secret-not-production';});
afterAll(()=>{delete process.env.LAB_DATA_FILE;delete process.env.API_TOKEN_SECRET;rmSync(temp,{recursive:true,force:true});});
const server=createServer(async(req,res)=>{
 const chunks:Buffer[]=[];for await(const chunk of req)chunks.push(Buffer.from(chunk));const payload=Buffer.concat(chunks);
 const path=req.url||'/';const url='http://localhost'+path;
 const headers=new Headers();for(const [k,v] of Object.entries(req.headers)){if(typeof v==='string')headers.set(k,v);}
 const response=await handleApi(new Request(url,{method:req.method,headers,...(payload.length?{body:payload.toString('utf8')}: {})}),new URL(url).pathname.replace(/^\/api\/v1\//,'').split('/'));
 res.statusCode=response.status;response.headers.forEach((v,k)=>res.setHeader(k,v));res.end(await response.text());
});
test('Route handler protects bookings (401 unauthenticated, 200 authenticated), verifies 201/409/422 and staff status progression',async()=>{
 const api=supertest(server);
 await api.get('/api/v1/bookings/mine').expect(401);
 const student=await api.post('/api/v1/auth/login').send({username:'student1',password:'pass1234'}).expect(200);
 const staff=await api.post('/api/v1/auth/login').send({username:'staff1',password:'pass1234'}).expect(200);
 const auth='Bearer '+student.body.accessToken, staffAuth='Bearer '+staff.body.accessToken;
 await api.get('/api/v1/bookings/mine').set('Authorization',auth).expect(200);
 const created=await api.post('/api/v1/bookings').set('Authorization',auth).send({resourceId:'ent-01'}).expect(201);
 await api.post('/api/v1/bookings').set('Authorization',auth).send({resourceId:'ent-01'}).expect(409);
 await api.post('/api/v1/bookings').set('Authorization',auth).send({resourceId:''}).expect(422);
 await api.get('/api/v1/resources/no-such-slot').expect(404);
 await api.get('/api/v1/bookings/mine').set('Authorization',auth).expect(200).expect(r=>{expect(r.body.data).toHaveLength(1);});
 await api.patch('/api/v1/bookings/'+created.body.data.id+'/status').set('Authorization',auth).send({status:'confirmed'}).expect(403);
 await api.patch('/api/v1/bookings/'+created.body.data.id+'/status').set('Authorization',staffAuth).send({status:'confirmed'}).expect(200);
 await api.patch('/api/v1/bookings/'+created.body.data.id+'/status').set('Authorization',staffAuth).send({status:'pending'}).expect(422);
});
