'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <div className="wrap py-12"><h1 className="text-3xl font-bold">Unable to load this page</h1><p className="my-4 text-slate-600">Please try again.</p><button onClick={reset} className="btn">Retry</button></div>}
