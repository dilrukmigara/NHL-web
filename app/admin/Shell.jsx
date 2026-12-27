'use client'
import {Plus,ArrowUpRight,LogOut,Boxes,Upload,Settings,Users,MessageSquare,Package,AlertCircle,CheckCircle,Layers} from 'lucide-react'
export default function Shell({worker=false,tab,go,add,stats=[],title,error,busy,children}){
 const links=worker?['Workers','Feedback','Import HTML']:['Inventory','Import HTML','Settings']
 const icons=worker?[Users,MessageSquare,Upload]:[Boxes,Upload,Settings]
 async function logout(){try{let r=await fetch('/api/session',{method:'POST',headers:{'X-Admin':'1','Content-Type':'application/json'},body:'{"logout":true}'});if(!r.ok)throw Error();location.replace('/admin')}catch{alert('Could not sign out. Retry.')}}
 return <div className="nlhd">
 <div className="dtop"><div className="dwrap drow"><strong>NLH <span>{worker?'Connect':'Store'}</span> <small>ADMIN</small></strong><div className="drow"><a href="/" target="_blank">View site <ArrowUpRight/></a><button onClick={logout} disabled={busy}><LogOut/> Sign out</button></div></div></div>
 <div className="dwrap">
 <div className="dtabs">{links.map((l,i)=>{let Icon=icons[i];return <button key={l} disabled={busy} className={tab===l?'current':''} onClick={()=>go(l)}><Icon/>{l}</button>})}<a href={'https://nlh-'+(worker?'store':'worklink')+'.fabulousduck4.chatgpt.site/admin'}>{worker?'Store':'Connect'} <ArrowUpRight/></a></div>
 <div className="drow dhead"><h1>{title||tab}</h1>{add&&<button className="dmain" disabled={busy} onClick={add}><Plus/> Add {worker?'worker':'product'}</button>}</div>
 {error&&<p role="alert">{error}</p>}
 {stats.length>0&&<div className="dstats">{stats.map(([name,value,action],i)=>{let Icon=[worker?Users:Package,CheckCircle,AlertCircle,Layers][i];return <button disabled={busy} key={name} onClick={action}><Icon/><span>{name}<b>{value}</b></span></button>})}</div>}
 <div className="dbox" key={tab}>{children}</div>
 </div></div>
}
