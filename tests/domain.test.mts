import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ApiError,paginate,createBooking,changeStatus,catalogue} from '../lib/domain.ts';
import type {Booking,User} from '../lib/types.ts';
const student:User={id:'student1',username:'student1',role:'student'},staff:User={id:'staff1',username:'staff1',role:'staff'};
test('search and pagination',()=>{const r=paginate([],'ENT consultation',1,1);assert.equal(r.data.length,1);assert.equal(r.meta.total,2);assert.equal(r.meta.totalPages,2);});
test('booking succeeds, duplicate conflicts, invalid fails',()=>{const b:Booking[]=[];assert.equal(createBooking(b,student,'ent-01','b1','2026-12-29').status,'pending');assert.equal(catalogue(b)[0].available,false);assert.throws(()=>createBooking(b,student,'ent-01','b2','2026-12-29'),(e:unknown)=>e instanceof ApiError&&e.status===409);assert.throws(()=>createBooking(b,student,'','b3','2026-12-29'),(e:unknown)=>e instanceof ApiError&&e.status===422);});
test('staff only and forward-only transition',()=>{const b:Booking[]=[];createBooking(b,student,'ent-01','b1','2026-12-29');assert.throws(()=>changeStatus(b,student,'b1','confirmed'),(e:unknown)=>e instanceof ApiError&&e.status===403);assert.equal(changeStatus(b,staff,'b1','confirmed').status,'confirmed');assert.throws(()=>changeStatus(b,staff,'b1','pending'),(e:unknown)=>e instanceof ApiError&&e.status===422);assert.equal(changeStatus(b,staff,'b1','completed').status,'completed');});
