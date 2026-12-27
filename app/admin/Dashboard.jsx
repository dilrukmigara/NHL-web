'use client'
import Shell from './Shell'
import Backup from '../Backup'
import {useState,useEffect} from 'react'
import {Search, ShoppingCart, MapPin, Menu, Heart, HardHat, X, MessageCircle, Plus, Minus, Grid2X2, Phone, Trash2, Settings, Hammer, BrickWall, Droplets, Zap, Shovel, PaintRoller} from 'lucide-react'
import {seed,cats,areas,trades,districts} from '../data'
const worklink='https://nlh-worklink.fabulousduck4.chatgpt.site'
const money=v=>'Rs. '+v.toLocaleString('en-US')
const link=(msg='',phone='0719780053')=>'https://wa.me/94'+phone.slice(1)+'?text='+encodeURIComponent(msg)
const opts=list=>list.map(a=><option key={a}>{a}</option>)
function logo(){return <span className="logo"><img src="/logo.png" alt="NLH Store"/></span>}
function safe(url,host){try{let u=new URL(url);return u.protocol==='https:'&&(u.hostname===host||u.hostname.endsWith('.'+host))}catch{return false}}
async function send(body,photo=false){
 let res=await fetch('/api/store',{method:'POST',headers:{'x-nlh':'manage','Content-Type':photo?'image/jpeg':'application/json'},body:photo?body:JSON.stringify(body)})
 let r=await res.json();if(!res.ok)throw Error(r);return r
}
async function upload(file){
 let bitmap=await createImageBitmap(file),c=document.createElement('canvas'),scale=Math.min(1,1200/Math.max(bitmap.width,bitmap.height))
 c.width=bitmap.width*scale;c.height=bitmap.height*scale;c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height)
 const blob=await new Promise(done=>c.toBlob(done,'image/jpeg',0.86));if(!blob)throw Error('Invalid image');return send(blob,true)
}
export default function Store({manage=false}){
 const [data,set]=useState(seed),[version,V]=useState(0),[admin,A]=useState(false),[query,Q]=useState(''),[category,C]=useState(''),[sort,S]=useState('Featured'),[mode,M]=useState(''),[focus,F]=useState(null),[cart,B]=useState({}),[likes,L]=useState([]),[fav,H]=useState(false),[busy,W]=useState(false),[error,E]=useState(''),[district,D]=useState('Kalutara'),[area,R]=useState(''),[trade,T]=useState(''),[notice,N]=useState(''),[ready,Z]=useState(false)

 const [quick,quickEdit]=useState(null);const [status,filter]=useState('All stock')
 useEffect(()=>{fetch('/api/store',{cache:'no-store'}).then(r=>r.json()).then(r=>{if(!r.admin)throw Error();if(r.data)set(r.data);V(r.version);A(true);M('Admin');Z(true)}).catch(()=>N('Unable to load inventory. Please reload and sign in.'))},[])
 function open(m,p=null){E('');M(m);F(p);window.scrollTo(0,0)}
  async function save(next){W(true);try{let v=await send({data:next,version});set(next);V(v.version);clear();open('Admin')}catch(e){E(e.message)}finally{W(false)}}
 async function submit(e){
 e.preventDefault();const fd=new FormData(e.target),p=Object.fromEntries(fd)
 if(mode==='Social links'){if((p.fb&&!safe(p.fb,'facebook.com'))||(p.tt&&!safe(p.tt,'tiktok.com')))return E('Enter the full HTTPS profile URLs.');return save({...data,...p})}
 const products=mode==='Product editor',field=products?'items':'people'
 if(!p.name.trim())return E('Please enter a name.')
 if(products){W(true);try{p.img=p.photo.size?await upload(p.photo):focus?.img;if(!p.img)throw Error('Choose an image.')}catch{W(false);return E('Choose a smaller valid photo.')}delete p.photo;p.price=Number(p.price);p.stock=Number(p.stock);p.sample=fd.has('sample')}
 p.id=focus?.id||crypto.randomUUID()
 save({...data,[field]:[p,...data[field].filter(x=>x.id!==p.id)]})
 }

 const all=data.items
 const rules={'All stock':()=>true,'Available':p=>p.stock>0,'Low stock':p=>p.stock>0&&p.stock<=5,'Sold out':p=>!p.stock,'Sample':p=>p.sample,'Real products':p=>!p.sample}
 function clear(s='All stock'){Q('');C('');filter(s);S('Featured')}
 const shown=all.filter(p=>rules[status](p)&&(!category||p.cat===category)&&[p.name,p.cat,p.keys,p.desc].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 if(sort==='Name')shown.sort((a,b)=>a.name.localeCompare(b.name))
 if(sort==='Quantity')shown.sort((a,b)=>a.stock-b.stock)
 if(sort==='Price')shown.sort((a,b)=>a.price-b.price)
 const home=mode==='Admin'
 if(!ready)return <p>{notice||'Loading inventory…'}</p>
 const tab=home?'Inventory':mode==='Social links'?'Settings':mode
 return <Shell tab={tab} title={mode==='Product editor'?(focus?'Edit product':'Add product'):tab} go={l=>open(l==='Inventory'?'Admin':l==='Settings'?'Social links':l)} add={home?()=>open('Product editor'):null} busy={busy} error={error}
 stats={home?Object.keys(rules).slice(0,4).map(k=>[k==='All stock'?'Total products':k==='Low stock'?'Low stock · 1–5':k,all.filter(rules[k]).length,()=>clear(k)]):[]}>
 {home&&<>
 <div className="dfilter"><input type="search" placeholder="Search products or keywords" value={query} onChange={e=>Q(e.target.value)}/><select aria-label="Category" value={category} onChange={e=>C(e.target.value)}><option value="">All categories</option>{opts(cats)}</select><select aria-label="Stock" value={status} onChange={e=>filter(e.target.value)}>{opts(Object.keys(rules))}</select><select aria-label="Sort by" value={sort} onChange={e=>S(e.target.value)}>{opts(['Featured','Name','Quantity','Price'])}</select></div>
 <div className="drow"><strong>{shown.length} products</strong><button onClick={()=>clear()}>Reset filters</button></div>
 {shown.map(p=><div className="ditem" key={p.id}><img src={p.img} alt=""/><div><strong>{p.name}</strong><small>{p.cat}{p.sample?' · Sample':''}</small></div><div><b>{money(p.price)}</b><br/><em className={p.stock<=5?'warn':''}>{p.stock?p.stock+' in stock':'Sold out'}</em></div>
 <div className="dactions"><button disabled={busy} onClick={()=>quickEdit(quick===p.id?null:p.id)}>Stock</button><button disabled={busy} onClick={()=>open('Product editor',p)}>Edit</button><button className="danger" disabled={busy} onClick={()=>confirm('Remove '+p.name+'?')&&save({...data,items:all.filter(x=>x.id!==p.id)})}>Delete</button></div>{quick===p.id&&<form style={{gridColumn:'1/-1'}} onSubmit={e=>{e.preventDefault();let f=e.currentTarget.elements;quickEdit(null);save({...data,items:all.map(x=>x.id===p.id?{...x,stock:Number(f.qty.value),price:Number(f.retail.value)}:x)})}}><label>Stock quantity<input name="qty" type="number" required min="0" defaultValue={p.stock}/></label><label>Selling price (Rs.)<input name="retail" required type="number" step="0.01" min="0.01" defaultValue={p.price}/></label><button className="primary" disabled={busy}>Save price & stock</button><button type="button" onClick={()=>quickEdit(null)}>Cancel</button></form>}</div>)}
 {!shown.length&&<p>No matching products.</p>}
 </>}
 {mode==='Import HTML'&&<> <Backup existing={data.items} cats={cats} commit={async rows=>{
   const added=[]
   for(const r of rows){
    const img=await upload(await (await fetch(r.photo)).blob())
    added.push({id:crypto.randomUUID(),name:r.name,stock:+r.stock,price:+r.price,cat:r.cat,keys:'',desc:'',img,sample:false})
   }
   const next={...data,items:[...added,...data.items]}
   const result=await send({data:next,version});V(result.version);set(next);location.reload()
  }}/></>}
 {mode==='Social links'&&<><h3>Social profiles</h3></>}
  {admin&&['Product editor','Trade contact','Social links'].includes(mode)&&<form onSubmit={submit} className="stack">
 {mode==='Social links'?<>{['fb','tt'].map((x,i)=><label key={x}>{i?'TikTok':'Facebook'} profile URL<input type="url" name={x} defaultValue={data[x]}/></label>)}</>:<>
 <label>Name<input required name="name" defaultValue={focus?.name}/></label>
 {mode==='Product editor'?<>
 <label>Category<select name="cat" defaultValue={focus?.cat}>{opts(cats)}</select></label>
 <label>Price (Rs.)<input name="price" type="number" min="0.01" step="0.01" required defaultValue={focus?.price}/></label>
 <label>Stock<input name="stock" type="number" min="0" required defaultValue={focus?.stock??1}/></label>
 <label>Search keywords<input name="keys" placeholder="pipe, bata, බට" defaultValue={focus?.keys}/></label>
 <label>Description<textarea name="desc" defaultValue={focus?.desc}/></label>
 {focus?.img&&<img width="100" src={focus.img} alt="Current product"/>}<label>Photo {focus&&'(leave blank to keep)'}<input name="photo" type="file" accept="image/*" required={!focus}/></label>
 <label><input type="checkbox" name="sample" defaultChecked={focus?.sample}/> Sample item</label>
 </>:<><label>Area<select name="area" defaultValue={focus?.area}>{opts(areas)}</select></label><label>Trade<select name="trade" defaultValue={focus?.trade}>{opts(trades)}</select></label><label>Phone / WhatsApp<input name="phone" required pattern="0[0-9]{9}" placeholder="07XXXXXXXX" defaultValue={focus?.phone}/></label><label><input required type="checkbox"/> Permission obtained to list this contact</label></>}</>}
 <button disabled={busy} className="primary">{busy?'Saving…':'Save'}</button><button type="button" disabled={busy} onClick={()=>open('Admin')}>Back to admin</button></form>}

 {mode==='Social links'&&<><hr/><h3>Sample catalog</h3><p>{all.filter(p=>p.sample).length} sample products. Removing samples keeps real products.</p>
 <button className="danger" disabled={busy||!all.some(p=>p.sample)} onClick={()=>confirm('Permanently remove all sample products?')&&save({...data,items:all.filter(p=>!p.sample)})}>Remove sample products</button>
 {data.people.map(p=><div className="drow" key={p.id}>Archived contact · {p.name}<button onClick={()=>open('Trade contact',p)}>Edit</button><button disabled={busy} onClick={()=>confirm('Remove contact?')&&save({...data,people:data.people.filter(x=>x.id!==p.id)})}>Delete</button></div>)}</>}
 </Shell>
 }
 