import type {NextAuthOptions} from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import {apiBase} from './api';
import type {Role,User} from './types';
export const authOptions:NextAuthOptions={
 session:{strategy:'jwt',maxAge:3600},pages:{signIn:'/login'},secret:process.env.NEXTAUTH_SECRET,
 providers:[CredentialsProvider({name:'Clinic demo',credentials:{username:{label:'Username'},password:{label:'Password',type:'password'}},async authorize(credentials){
  if(!credentials?.username||!credentials?.password)return null;
  try{const r=await fetch(apiBase()+'/api/v1/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(credentials),cache:'no-store'});if(!r.ok)return null;
  const {user,accessToken}=await r.json() as {user:User;accessToken:string};
  return {id:user.id,name:user.username,role:user.role,accessToken};}catch{return null;}
 }})],
 callbacks:{async jwt({token,user}){if(user){token.role=user.role;token.accessToken=user.accessToken;}return token;},
 async session({session,token}){session.user={...session.user,role:token.role as Role};session.accessToken=token.accessToken as string;return session;}}
};
