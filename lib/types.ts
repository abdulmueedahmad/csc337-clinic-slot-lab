export type Role = 'student' | 'staff';
export type User = {id:string; username:string; role:Role};
export type Slot = {id:string; name:string; date:string; time:string; location:string; description:string; available:boolean};
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type Booking = {id:string; resourceId:string; resourceName:string; username:string; status:BookingStatus; createdAt:string};
export type ListResult<T> = {data:T[];meta:{page:number;limit:number;total:number;totalPages:number}};
