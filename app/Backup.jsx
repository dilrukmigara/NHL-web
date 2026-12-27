'use client'
import {useState} from 'react'
export function parse(text,w){
 const count=text.match(w?/<main data-workers="(\d+)">/:/<main data-nlh-count="(\d+)">/)
 const pattern=w?/<article data-worker="([^"]+)">(?:<img src="(data:image\/jpeg;base64,[A-Za-z0-9+/]+=*)">)?<h2>/g:/<article data-record="([^"]+)"><img src="(data:image\/jpeg;base64,[A-Za-z0-9+/]+=*)"/g
 const rows=Array.from(text.matchAll(pattern),([,s,photo=''])=>{
 const {name,phone='',areas,jobs,rates='',price,consent}=JSON.parse(decodeURIComponent(s))
 if(typeof name!=='string'||!name.trim()||w&&(!Array.isArray(areas)||!Array.isArray(jobs)||typeof phone!=='string'||typeof rates!=='string'))throw Error()
 return w?{name,phone:phone.replace(/^\+94/,'0'),areas,jobs,photo,rates,publicPhone:consent===true}:{name,cost:Number(price),photo,price:'',stock:'',cat:'Other'}
 })
 if(!rows.length||rows.length!==Number(count?.[1]))throw Error()
 return rows
}
export default function Backup({existing,commit,cats,towns,jobs}){
 const w=!!towns,[rows,R]=useState([]),[msg,M]=useState(''),[busy,B]=useState(false)
 const key=r=>r.name.trim().toLowerCase()+(w?'|'+r.phone:'')
 async function load(e){
 const file=e.target.files[0];if(!file)return
 R([]);B(true);M('Reading…')
 try{
 let seen=new Set(existing.map(key)),all=parse(await file.text(),w)
 const items=all.map(r=>{
 if(w){r.jobs=r.jobs.filter(i=>Number.isInteger(i)&&jobs[i]);r.areas=r.areas.filter(i=>Number.isInteger(i)&&towns[i]).map(i=>towns[i])}
 let blocked=w&&(!r.jobs.length||!r.areas.length),duplicate=seen.has(key(r));seen.add(key(r))
 return {...r,blocked,duplicate,selected:!blocked&&!duplicate}
 })
 R(items);M(items.length+' records · Review before publishing')
 }catch{M('Choose a valid NLH '+(w?'Workers':'Stock')+' HTML backup.')}finally{B(false);e.target.value=''}
 }
 const chosen=rows.filter(r=>r.selected&&!r.done)
 async function run(){
 if(!w&&chosen.some(r=>!(+r.price>0)||!r.stock||!Number.isInteger(+r.stock)||+r.stock<0))return M('Enter selling price and stock for each selection.')
 if(!confirm('Publish '+chosen.length+' records? '+(w?'Confirm permission for profiles and photos.':'Check your selling prices.')))return
 B(true)
 try{await commit(chosen,r=>{r.done=true;R([...rows])});M('Published '+chosen.length)}catch(e){M('Stopped · '+e.message+' · Check saved entries before retrying.')}finally{B(false)}
 }
 return <section style={{padding:14,background:'#eef3fb',color:'#122344',borderRadius:14,display:'grid',gap:12,minWidth:0}}>
 <label>Import {w?'Workers':'Stock'} HTML<input disabled={busy} type="file" accept=".html,.htm,text/html" style={{width:'100%'}} onChange={load}/></label>
 {msg}
 {!!rows.length&&<><small>{w?'Notes stay private. Phone visible only if checked.':'Supplier details and cost stay private. Enter retail prices.'}</small><button disabled={busy} onClick={()=>R(rows.map(r=>({...r,selected:false})))}>Clear selection</button><div style={{maxHeight:'42vh',overflow:'auto'}}>
 {rows.map((r,i)=><fieldset key={i} disabled={busy||r.done||r.blocked} style={{minWidth:0,display:'grid',gap:6,marginBottom:12}}>
 {r.photo&&<img loading="lazy" width="66" src={r.photo} alt=""/>}
 <label><input type="checkbox" checked={r.selected&&!r.done} onChange={e=>{r.selected=e.target.checked;R([...rows])}}/>{r.name} {r.done?'✓ Saved':r.blocked?'Fix service or area first':r.duplicate?'Possible duplicate':''}</label>
 {w?<><small>{r.areas.join(', ')} · {r.jobs.map(i=>jobs[i][1]).join(', ')} · {r.rates}</small>{r.phone&&<label><input type="checkbox" checked={r.publicPhone} onChange={e=>{r.publicPhone=e.target.checked;R([...rows])}}/>Show {r.phone} publicly with permission</label>}</>:<>
 <small>Cost Rs. {r.cost}</small><select defaultValue="Other" onChange={e=>r.cat=e.target.value}>{cats.map(c=><option key={c}>{c}</option>)}</select>
 <input type="number" placeholder="Selling price (Rs.)" onChange={e=>r.price=e.target.value}/><input type="number" placeholder="Stock qty" onChange={e=>r.stock=e.target.value}/></>}
 </fieldset>)}</div><button disabled={busy||!chosen.length} onClick={run}>{busy?'Saving…':'Publish selected · '+chosen.length}</button></>}
 </section>
}