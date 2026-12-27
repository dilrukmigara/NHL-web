'use client'
import {useState,useEffect} from 'react'
import Dashboard from './Dashboard'
async function auth(b){
 let r=await fetch('/api/session',{method:'POST',headers:{'X-Admin':'1','Content-Type':'application/json'},body:JSON.stringify(b)})
 if(!r.ok)throw Error(r.status===429?'Try again in 10 minutes':r.status===401?'Incorrect password':'Please retry')
 return r.json()
}
export default function Gate(){
 const [ok,set]=useState(false),[error,E]=useState('')
 useEffect(()=>{auth({}).then(set).catch(()=>E('Please sign in'))},[])
 if(ok)return <Dashboard manage={true}/>
 return <section style={{padding:'12vh 6%',background:'#061a39',minHeight:'100vh'}}><form style={{background:'white',color:'#061a39',borderRadius:22,maxWidth:390,padding:28,margin:'auto',display:'grid',gap:20}} onSubmit={async e=>{e.preventDefault();try{set(await auth({password:e.target.elements.pass.value}))}catch(x){E(x.message)}}}><strong style={{fontSize:24}}>NLH • Store</strong><label>Admin password<input style={{width:'100%',padding:12,fontSize:16,border:'1px solid #ccc'}} required type="password" autoComplete="current-password" name="pass"/></label><button style={{padding:14,background:'#ff761a',borderRadius:12,color:'#091831'}}>Sign in</button>{error}<a href="/">Back to site</a></form></section>
}
