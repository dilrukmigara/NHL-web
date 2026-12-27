'use client'
import Backup from './Backup'
import {useState,useEffect} from 'react'
import {Search, ShoppingCart, MapPin, Menu, Heart, HardHat, X, MessageCircle, Plus, Minus, Grid2X2, Phone, Trash2, Settings, Hammer, BrickWall, Droplets, Zap, Shovel, PaintRoller} from 'lucide-react'
import {seed,cats,areas,trades,districts} from './data'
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
 useEffect(()=>{fetch('/api/store').then(r=>r.json()).then(r=>{if(r.data)set(r.data);V(r.version);A(manage&&r.admin);if(manage&&r.admin)open("Admin");Z(true)}).catch(()=>N('Store offline. Showing sample products.'))
 B(JSON.parse(localStorage.getItem('nlhBag')||'{}'));L(JSON.parse(localStorage.getItem('nlhFav')||'[]'))
 const esc=e=>{if(e.key==='Escape')M('')};window.addEventListener('keydown',esc);return()=>window.removeEventListener('keydown',esc)},[])
 function open(m,p=null){E('');M(m);F(p)}
 function browse(c='',f=false){C(c);H(f);Q('');open('');setTimeout(()=>document.querySelector('#shop').scrollIntoView({behavior:'smooth'}),40)}
 function like(id){let l=likes.includes(id)?likes.filter(v=>v!==id):[...likes,id];L(l);localStorage.setItem('nlhFav',JSON.stringify(l))}
 function add(p,d=1,show=true){let b={...cart,[p.id]:Math.max(0,Math.min(p.stock,(cart[p.id]||0)+d))};B(b);localStorage.setItem('nlhBag',JSON.stringify(b));if(show)open('Cart')}
 const bag=data.items.filter(p=>cart[p.id]>0),total=bag.reduce((sum,p)=>sum+p.price*cart[p.id],0)
 const results=data.items.filter(p=>(!fav||likes.includes(p.id))&&(!category||category===p.cat)&&query.toLowerCase().trim().split(/\s+/).every(k=>[p.name,p.keys,p.cat,p.desc].join(' ').toLowerCase().includes(k)))
 if(sort!=='Featured')results.sort((a,b)=>(a.price-b.price)*(sort==='Price: low first'?1:-1))
 const people=data.people.filter(p=>(!area||p.area===area)&&(!trade||p.trade===trade))
 async function save(next){W(true);try{let v=await send({data:next,version});set(next);V(v.version);open('Admin')}catch(e){E(e.message)}finally{W(false)}}
 async function submit(e){
 e.preventDefault();const fd=new FormData(e.target),p=Object.fromEntries(fd)
 if(mode==='Social links'){if((p.fb&&!safe(p.fb,'facebook.com'))||(p.tt&&!safe(p.tt,'tiktok.com')))return E('Enter the full HTTPS profile URLs.');return save({...data,...p})}
 const products=mode==='Product editor',field=products?'items':'people'
 if(!p.name.trim())return E('Please enter a name.')
 if(products){W(true);try{p.img=p.photo.size?await upload(p.photo):focus?.img;if(!p.img)throw Error('Choose an image.')}catch{W(false);return E('Choose a smaller valid photo.')}delete p.photo;p.price=Number(p.price);p.stock=Number(p.stock);p.sample=fd.has('sample')}
 p.id=focus?.id||crypto.randomUUID()
 save({...data,[field]:[p,...data[field].filter(x=>x.id!==p.id)]})
 }
 const finding=query||category||fav
 return <>
 <div className="bar"><div className="wrap row"><span><MapPin size={15}/> Lathpandura, Kalutara</span><a href="tel:+94719780053"><Phone size={14}/>071 978 0053</a></div></div>
 <header className="wrap row"><button aria-label="Home" onClick={()=>{C('');Q('');H(false);window.scrollTo(0,0)}}>{logo()}</button>
 <form className="search" onSubmit={e=>{e.preventDefault();document.querySelector('#shop').scrollIntoView()}}><input placeholder="Search products, tools and more..." aria-label="Search products" value={query} onChange={e=>{Q(e.target.value);C('');H(false)}}/><button aria-label="Search"><Search/></button></form>
 <button className="saved" aria-label="Saved items" onClick={()=>browse('',true)}><Heart/> <em>Saved</em></button><button onClick={()=>open('Cart')}><ShoppingCart/><em>Cart</em><b>{bag.reduce((n,p)=>n+cart[p.id],0)}</b></button></header>
 <nav><div className="wrap row"><button onClick={()=>open('Categories')}><Menu/>Categories</button><button onClick={()=>browse()}>Shop all</button>{cats.slice(0,5).map(c=><button className="desktop" key={c} onClick={()=>browse(c)}>{c}</button>)}<a className="pro" href={worklink}><HardHat/> NLH Connect</a></div></nav>
 <main className="wrap">{notice&&<p>{notice}</p>}
 {!finding&&<><div className="duo"><section className="hero"><small>NEW LATHPADURA HARDWARE</small><h1>Tools for<br/>every <i>project.</i></h1><p>From home repairs to the job site.</p><button className="primary" onClick={()=>browse()}>Shop products</button></section>
 <section className="finder" id="manpower">
 <div className="row"><strong><HardHat/> NLH Connect</strong><span><MapPin size={16}/> Kalutara</span></div>
 <h2>සේවාවක් හොයනවද?</h2>
 <p>ලත්පඳුර, බදුරලිය, මතුගම සහ අගලවත්ත අවට සේවා 24ක් අතරින් තෝරන්න.</p>
 <a className="primary" href={worklink}><Search size={18}/> සේවාවක් සොයන්න</a>
 <a href={worklink+'/?join=1'}>සේවා සපයන්නෙකු ලෙස එක්වන්න</a>
 </section></div>
 <div className="quick">{[Hammer,BrickWall,Droplets,Zap,Shovel,PaintRoller].map((Icon,i)=><a key={i} href={worklink+'/?job='+[1,0,2,3,6,4][i]}><Icon size={22}/>{trades[i].split(' • ')[1]}</a>)}</div>
 <div className="row title"><h2>Shop by category</h2><button onClick={()=>open('Categories')}>View all</button></div>
 <div className="categories">{cats.slice(0,8).map((c,i)=><button key={c} onClick={()=>browse(c)}><img src={'/'+i*2+'.webp'} alt=""/>{c}</button>)}</div>
 </>}
 <div className="row title" id="shop"><h2>{fav?'Saved items':category|| (query?'Search results':'All products')} <sub>{results.length}</sub></h2>{finding&&<button onClick={()=>browse()}>Clear</button>}<select aria-label="Sort products" value={sort} onChange={e=>S(e.target.value)}>{opts(['Featured','Price: low first','Price: high first'])}</select></div>
 <div className="products">{results.map(p=><article key={p.id}><button className="heart" aria-label="Save product" onClick={()=>like(p.id)}><Heart fill={likes.includes(p.id)?'#ff6900':'none'}/></button><button className="product" onClick={()=>open('Product',p)}><img src={p.img} alt={p.name}/><small>{p.cat}{p.sample?' · Sample':''}</small><strong>{p.name}</strong></button><div className="row"><strong>{money(p.price)}</strong><button className="plus" aria-label="Add to cart" disabled={!p.stock} onClick={()=>add(p)}>{p.stock?<Plus/>:'Sold out'}</button></div></article>)}</div>
 {!results.length&&<p>No products here yet. <button onClick={()=>browse()}>Browse all</button></p>}</main>
 <footer><div className="wrap row"><strong>NLH STORE</strong><a href={link()}>WhatsApp</a>{[['Facebook',data.fb,'facebook.com'],['TikTok',data.tt,'tiktok.com']].map(([name,url,host])=>safe(url,host)?<a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>:<span key={name}>{name} · Coming soon</span>)}{admin&&<button onClick={()=>open('Admin')}><Settings/>Admin</button>}</div></footer>
 <a className="wa" href={link('Hello NLH Store!')} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={30}/></a>
 {mode&&<div className="shade" onClick={e=>{if(e.target===e.currentTarget&&!busy)open('')}}><section key={mode} role="dialog" aria-modal="true" aria-label={mode} className="modal">
 <div className="row top"><h2>{mode}</h2><button disabled={busy} onClick={()=>open('')} aria-label="Close"><X/></button></div>
 {error&&<p role="alert">{error}</p>}
 {mode==='Categories'&&<div className="stack">{cats.map(c=><button key={c} onClick={()=>browse(c)}><Grid2X2/>{c}</button>)}</div>}
 {mode==='Product'&&focus&&<><img className="detail" src={focus.img} alt={focus.name}/><small>{focus.cat} {focus.sample&&'· Sample listing'}</small><h2>{focus.name}</h2><p>{focus.desc}</p><p>{money(focus.price)} · {focus.stock} available</p><button disabled={!focus.stock} className="primary" onClick={()=>add(focus)}>Add to cart</button> <a className="outline" href={link('Please confirm availability of '+focus.name)}>WhatsApp</a></>}
 {mode==='Cart'&&<>{bag.map(p=><div className="line" key={p.id}><img src={p.img} alt=""/><div>{p.name}<br/>{money(p.price*cart[p.id])}</div><button aria-label="Decrease quantity" onClick={()=>add(p,-1,false)}><Minus/></button>{cart[p.id]}<button aria-label="Increase quantity" onClick={()=>add(p,1,false)}><Plus/></button><button aria-label="Remove" onClick={()=>add(p,-cart[p.id],false)}><Trash2/></button></div>)}
 {bag.length?<><h2>Subtotal · {money(total)}</h2><p>Confirm price, availability and delivery with NLH before payment. Sample items are for enquiries only.</p>
 {bag.some(p=>cart[p.id]>p.stock)?<p>Remove unavailable items before ordering.</p>:ready&&<a className="primary" target="_blank" rel="noreferrer" href={link(['NLH Store – please confirm my order:',...bag.map(p=>cart[p.id]+' × '+p.name+' '+money(cart[p.id]*p.price)+(p.sample?' (sample enquiry)':'')),'Subtotal '+money(total),'Please confirm delivery charges.'].join('\n'))}>Order via WhatsApp</a>}</>:<p>Your cart is empty.</p>} <button className="outline" onClick={()=>open('')}>Continue shopping</button></>}
{admin&&mode==='Admin'&&<>
 <Backup existing={data.items} cats={cats} commit={async rows=>{
   const added=[]
   for(const r of rows){
    const img=await upload(await (await fetch(r.photo)).blob())
    added.push({id:crypto.randomUUID(),name:r.name,stock:+r.stock,price:+r.price,cat:r.cat,keys:'',desc:'',img,sample:false})
   }
   const next={...data,items:[...added,...data.items]}
   const result=await send({data:next,version});V(result.version);set(next);location.reload()
  }}/><div className="tools"><button className="primary" onClick={()=>open('Product editor')}>Add product</button><a className="outline" href={worklink+"/admin"}>Manage on Connect</a><button className="outline" onClick={()=>open('Social links')}>Social links</button></div>
 {(data.people.length?['people','items']:['items']).map(field=><div key={field}><h3>{field==='items'?'Inventory':'Previous contacts (archive)'} ({data[field].length})</h3>{data[field].map(p=><div className="line" key={p.id}>{p.img&&<img src={p.img} alt=""/>}<div>{p.name}<br/>{p.img?money(p.price)+' · '+p.stock+' units':p.area}</div><button onClick={()=>open(p.img?'Product editor':'Trade contact',p)}>Edit</button><button aria-label="Delete" disabled={busy} onClick={()=>confirm('Remove '+p.name+'?')&&save({...data,[field]:data[field].filter(x=>x.id!==p.id)})}><Trash2/></button></div>)}</div>)}
 {data.items.some(p=>p.sample)&&<button className="outline" onClick={()=>confirm('Remove all products marked sample?')&&save({...data,items:data.items.filter(p=>!p.sample)})}>Remove sample products</button>}</>}
 {admin&&['Product editor','Trade contact','Social links'].includes(mode)&&<form onSubmit={submit} className="stack">
 {mode==='Social links'?<>{['fb','tt'].map((x,i)=><label key={x}>{i?'TikTok':'Facebook'} profile URL<input type="url" name={x} defaultValue={data[x]}/></label>)}</>:<>
 <label>Name<input required name="name" defaultValue={focus?.name}/></label>
 {mode==='Product editor'?<>
 <label>Category<select name="cat" defaultValue={focus?.cat}>{opts(cats)}</select></label>
 <label>Price (Rs.)<input name="price" type="number" min="0.01" step="0.01" required defaultValue={focus?.price}/></label>
 <label>Stock<input name="stock" type="number" min="0" required defaultValue={focus?.stock??1}/></label>
 <label>Search keywords<input name="keys" placeholder="pipe, bata, බට" defaultValue={focus?.keys}/></label>
 <label>Description<textarea name="desc" defaultValue={focus?.desc}/></label>
 <label>Photo {focus&&'(leave blank to keep)'}<input name="photo" type="file" accept="image/*" required={!focus}/></label>
 <label><input type="checkbox" name="sample" defaultChecked={focus?.sample}/> Sample item</label>
 </>:<><label>Area<select name="area" defaultValue={focus?.area}>{opts(areas)}</select></label><label>Trade<select name="trade" defaultValue={focus?.trade}>{opts(trades)}</select></label><label>Phone / WhatsApp<input name="phone" required pattern="0[0-9]{9}" placeholder="07XXXXXXXX" defaultValue={focus?.phone}/></label><label><input required type="checkbox"/> Permission obtained to list this contact</label></>}</>}
 <button disabled={busy} className="primary">{busy?'Saving…':'Save'}</button><button type="button" disabled={busy} onClick={()=>open('Admin')}>Back to admin</button></form>}
 </section></div>}</>
}
