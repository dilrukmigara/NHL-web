import {neon} from '@neondatabase/serverless'
import {env} from 'cloudflare:workers'
import {owner} from '../../guard'
export const dynamic='force-dynamic'
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'cache-control':'private, no-store'}})
async function state(req:Request){
 const db=neon((env as typeof env & {DATABASE_URL:string}).DATABASE_URL)
 const [row]=await db`SELECT * FROM nlh_store.store WHERE id=1`
 return {db,row,u:{userId:row?.owner||"store-manager"},admin:await owner(req)}
}
export async function GET(req:Request){
 const {row,admin}=await state(req)
 return json({admin,version:row?.version||0,data:row?JSON.parse(row.data):null})
}
export async function POST(req:Request){
 const {db,row,u,admin}=await state(req)
 if(!admin||!u||req.headers.get('x-nlh')!=='manage'||req.headers.get('sec-fetch-site')==='cross-site')return json('Access denied',403)
 if(req.headers.get('content-type')==='image/jpeg'){
 const bytes=await req.arrayBuffer()
 if(bytes.byteLength>2000000||new Uint8Array(bytes)[0]!==255||new Uint8Array(bytes)[1]!==216)return json('Invalid photo',400)
 const id=crypto.randomUUID()
 await env.BUCKET!.put(id,bytes,{httpMetadata:{contentType:'image/jpeg'}})
 return json('/photo/'+id)
 }
 const {version,data}=await req.json() as any
 if(!Array.isArray(data?.items)||!Array.isArray(data.people)||data.items.some((p:any)=>!p.name||!/^\/(photo\/[\da-f-]+|\d+\.webp)$/.test(p.img)||!(p.price>0)||!Number.isInteger(p.stock)||p.stock<0))return json('Check product fields',400)
 const raw=JSON.stringify(data)
 if(raw.length>500000)return json('Catalog too large',413)
 const result=row?await db`UPDATE nlh_store.store SET data=${raw}, version=version+1 WHERE id=1 AND owner=${u.userId} AND version=${version} RETURNING version`:await db`INSERT INTO nlh_store.store VALUES(1,${u.userId},${raw},1) ON CONFLICT DO NOTHING RETURNING version`
 return result.length?json({version:result[0].version}):json('Store has changed. Reload before editing.',409)
}
