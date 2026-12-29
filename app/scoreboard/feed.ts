import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto'

const bucket='michelle-scoreboard-private'
const file='instagram-v1.bin'
const fields=['Views','Follows','Shares','Saves','Likes','Comments']
const date=(v:unknown)=>typeof v==='string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z$/.test(v) && Number.isFinite(Date.parse(v))
type Dict=Record<string,unknown>
function only(o:unknown,keys:string[]):o is Dict{
  return !!o && typeof o==='object' && !Array.isArray(o) && Object.keys(o).every(k=>keys.includes(k))
}
export function valid(feed:unknown):feed is {checked:string,posts:Dict[]} {
  if(!only(feed,['checked','posts']) || !date(feed.checked) || !Array.isArray(feed.posts) || feed.posts.length>5000) return false
  const seen=new Set<string>()
  for(const p of feed.posts){
    if(!only(p,['id','title','published','format','lane','distribution','stats']) ||
       typeof p.id!=='string'|| !/^[a-zA-Z0-9_-]{11}$/.test(p.id)||seen.has(p.id)||
       typeof p.title!=='string'||p.title.length>150||!date(p.published)||
       !['Reel','Carousel','Photo'].includes(String(p.format))||
       !['Trial','Main','Unknown','Paid'].includes(String(p.distribution))||
       !['Review','Teaching','Quick','Related upload'].includes(String(p.lane))||
       !only(p.stats,['day','week','current'])) return false
    seen.add(p.id)
    for(const [k,m] of Object.entries(p.stats)){
      if(!only(m,['asof',...fields])||!date(m.asof)||!fields.every(f=>m[f]===null||(Number.isSafeInteger(m[f])&&Number(m[f])>=0))) return false
      const age=(Date.parse(String(m.asof))-Date.parse(String(p.published)))/3600000
      if(age<0||(k==='day'&&(age<24||age>26))||(k==='week'&&(age<168||age>170)))return false
    }
  }
  return true
}
async function storage(path:string,init:RequestInit={}){
  const base=process.env.SUPABASE_URL,token=process.env.SUPABASE_SERVICE_ROLE_KEY
  if(!base||!token)throw Error('config')
  return fetch(base.replace(/\/$/,'')+'/storage/v1/'+path,{...init,cache:'no-store',signal:AbortSignal.timeout(7000),headers:{
    apikey:token,Authorization:'Bearer '+token,...init.headers
  }})
}
function dataKey(){
  const key=Buffer.from(process.env.SCOREBOARD_KEY||'','base64')
  if(key.length!==32)throw Error('key')
  return key
}
export async function readFeed(){
  const r=await storage('object/authenticated/'+bucket+'/'+file+'?v='+Date.now())
  if(!r.ok)throw Error('read')
  const bytes=Buffer.from(await r.arrayBuffer())
  const cipher=createDecipheriv('aes-256-gcm',dataKey(),bytes.subarray(0,12))
  cipher.setAuthTag(bytes.subarray(12,28))
  const feed:unknown=JSON.parse(Buffer.concat([cipher.update(bytes.subarray(28)),cipher.final()]).toString())
  if(!valid(feed))throw Error('format')
  return feed
}
export async function writeFeed(json:string){
  let info=await storage('bucket/'+bucket)
  if(!info.ok){
    const create=await storage('bucket',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:bucket,name:bucket,public:false})})
    if(!create.ok)throw Error('setup')
    info=await storage('bucket/'+bucket)
  }
  if(!info.ok || (await info.json()).public!==false)throw Error('private')
  const iv=randomBytes(12)
  const cipher=createCipheriv('aes-256-gcm',dataKey(),iv)
  const sealed=Buffer.concat([cipher.update(json),cipher.final()])
  const r=await storage('object/'+bucket+'/'+file,{method:'POST',headers:{'Content-Type':'application/octet-stream','x-upsert':'true','Cache-Control':'no-store'},body:new Uint8Array(Buffer.concat([iv,cipher.getAuthTag(),sealed]))})
  if(!r.ok)throw Error('write')
  if(JSON.stringify(await readFeed())!==json)throw Error('verify')
}
