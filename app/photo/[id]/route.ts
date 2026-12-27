import {env} from 'cloudflare:workers'
export async function GET(req:Request){
 const id=new URL(req.url).pathname.split('/').pop()!
 const file=await env.BUCKET!.get(id)
 return file?new Response(file.body,{headers:{'Content-Type':file.httpMetadata?.contentType||'image/webp','Cache-Control':'public,max-age=31536000,immutable'}}):new Response(null,{status:404})
}
