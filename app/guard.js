import {env} from 'cloudflare:workers'
const cookie='__Host-nlh'
const token=req=>req.headers.get('cookie')?.match(/(?:^|; )__Host-nlh=([a-f0-9-]{36})\b/)?.[1]
export async function owner(req){
 const id=token(req)
 if(!id)return false
 return !!await env.DB.prepare("SELECT id FROM admin_sessions WHERE id=? AND expires>?").bind(id,Date.now()).first()
}
export async function login(req){
 if(req.headers.get('x-admin')!=='1'||req.headers.get('sec-fetch-site')==='cross-site')return Response.json(false,{status:403})
 const db=env.DB,now=Date.now(),b=await req.json()
 const reply=(id='',status=200)=>Response.json(!!id,{status,headers:{'Cache-Control':'no-store','Set-Cookie':cookie+'='+id+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+(id?28800:0)}})
 await db.exec('CREATE TABLE IF NOT EXISTS admin_sessions(id TEXT PRIMARY KEY,expires INTEGER)')
 if(b.logout){await db.prepare('DELETE FROM admin_sessions WHERE id=?').bind(token(req)||'').run();return reply()}
 if(!b.password)return Response.json(await owner(req))
 await db.exec('CREATE TABLE IF NOT EXISTS admin_attempts(ip TEXT PRIMARY KEY,n INTEGER,expires INTEGER)')
 const ip=req.headers.get('cf-connecting-ip')||'global'
 await db.batch(['admin_sessions','admin_attempts'].map(t=>db.prepare('DELETE FROM '+t+' WHERE expires<=?').bind(now)))
 const row=await db.prepare('INSERT INTO admin_attempts VALUES(?,1,?) ON CONFLICT(ip) DO UPDATE SET n=n+1 RETURNING n').bind(ip,now+600000).first()
 if(row.n>8)return reply('',429)
 if(!env.NLH_ADMIN_PASSWORD||b.password!==env.NLH_ADMIN_PASSWORD)return reply('',401)
 const id=crypto.randomUUID()
 await db.batch([db.prepare('INSERT INTO admin_sessions VALUES(?,?)').bind(id,now+28800000),db.prepare('DELETE FROM admin_attempts WHERE ip=?').bind(ip)])
 return reply(id)
}
