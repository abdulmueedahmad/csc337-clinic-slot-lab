import type {Booking, BookingStatus, ListResult, Slot, User} from './types';
export const slots: Slot[] = [
 {id:'ent-01',name:'ENT consultation',date:'2027-01-06',time:'09:00 AM',location:'Campus Clinic • Room 1',description:'Routine ear, nose and throat consultation.',available:true},
 {id:'general-01',name:'General consultation',date:'2027-01-06',time:'09:30 AM',location:'Campus Clinic • Room 2',description:'General checkup and health advice.',available:true},
 {id:'hearing-01',name:'Hearing assessment',date:'2027-01-06',time:'10:00 AM',location:'Campus Clinic • Room 1',description:'Basic hearing screening appointment.',available:true},
 {id:'ent-02',name:'ENT follow-up',date:'2027-01-06',time:'10:30 AM',location:'Campus Clinic • Room 1',description:'Follow-up clinic consultation.',available:true},
 {id:'general-02',name:'General follow-up',date:'2027-01-07',time:'11:00 AM',location:'Campus Clinic • Room 2',description:'Follow-up routine checkup.',available:true},
 {id:'hearing-02',name:'Hearing consultation',date:'2027-01-07',time:'11:30 AM',location:'Campus Clinic • Room 1',description:'Discuss hearing concerns with clinic staff.',available:true},
 {id:'wellness-01',name:'Wellness check',date:'2027-01-07',time:'12:00 PM',location:'Campus Clinic • Room 2',description:'General preventive wellness visit.',available:true},
 {id:'ent-03',name:'ENT consultation',date:'2027-01-07',time:'12:30 PM',location:'Campus Clinic • Room 1',description:'Routine ENT appointment.',available:true}
];
const transitions: Record<BookingStatus,BookingStatus[]> = {pending:['confirmed','cancelled'],confirmed:['completed','cancelled'],completed:[],cancelled:[]};
export class ApiError extends Error { status:number; constructor(status:number,message:string){super(message);this.status=status;this.name='ApiError';} }
export function isTaken(bookings:Booking[],id:string){return bookings.some(b=>b.resourceId===id && b.status!=='cancelled');}
export function catalogue(bookings:Booking[]):Slot[]{return slots.map(s=>({...s,available:!isTaken(bookings,s.id)}));}
export function paginate(bookings:Booking[],q:string,page:number,limit:number):ListResult<Slot>{
 if(!Number.isInteger(page)||page<1||!Number.isInteger(limit)||limit<1||limit>50) throw new ApiError(422,'Page must be positive and limit must be 1–50.');
 const items=catalogue(bookings).filter(s=>[s.name,s.description,s.location,s.date].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
 return {data:items.slice((page-1)*limit,page*limit),meta:{page,limit,total:items.length,totalPages:Math.ceil(items.length/limit)}};
}
export function createBooking(bookings:Booking[],user:User,resourceId:unknown,id:string,now:string):Booking{
 if(user.role!=='student')throw new ApiError(403,'Student access required.');
 if(typeof resourceId!=='string'||!resourceId.trim())throw new ApiError(422,'Choose a clinic slot.');
 const slot=slots.find(s=>s.id===resourceId);
 if(!slot)throw new ApiError(422,'Invalid clinic slot.');
 if(isTaken(bookings,slot.id))throw new ApiError(409,'Slot already taken.');
 const result:Booking={id,resourceId:slot.id,resourceName:slot.name,username:user.username,status:'pending',createdAt:now};
 bookings.push(result);return result;
}
export function changeStatus(bookings:Booking[],user:User,id:string,status:unknown):Booking{
 if(user.role!=='staff')throw new ApiError(403,'Staff access required.');
 const item=bookings.find(b=>b.id===id);if(!item)throw new ApiError(404,'Appointment not found.');
 if(typeof status!=='string'||!transitions[item.status].includes(status as BookingStatus))throw new ApiError(422,'Status must move forward.');
 item.status=status as BookingStatus;return item;
}
