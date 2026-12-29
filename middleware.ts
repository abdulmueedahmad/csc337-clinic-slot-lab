import {NextRequest,NextResponse} from 'next/server';
import {getToken} from 'next-auth/jwt';
export async function middleware(req:NextRequest){
 const id=req.headers.get('x-correlation-id')||crypto.randomUUID(), headers=new Headers(req.headers);headers.set('x-correlation-id',id);
 const path=req.nextUrl.pathname;let response:NextResponse;
 if(path.startsWith('/dashboard')||path.startsWith('/staff')){
  const session=await getToken({req,secret:process.env.NEXTAUTH_SECRET});
  if(!session){const url=new URL('/login',req.url);url.searchParams.set('callbackUrl',path);response=NextResponse.redirect(url);}
  else if(path.startsWith('/staff')&&session.role!=='staff')response=NextResponse.redirect(new URL('/dashboard',req.url));
  else response=NextResponse.next({request:{headers}});
 }else response=NextResponse.next({request:{headers}});
 response.headers.set('x-correlation-id',id);return response;
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico).*)']};
