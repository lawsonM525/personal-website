import { createHash,timingSafeEqual } from 'node:crypto'
import { valid,writeFeed } from '../../../scoreboard/feed'
export const runtime='nodejs'
export const dynamic='force-dynamic'
const hash=(s:string)=>createHash('sha256').update(s).digest()
export async function POST(req:Request){
  const token=process.env.SCOREBOARD_SYNC_TOKEN
  if(!token||!timingSafeEqual(hash(req.headers.get('authorization')||''),hash('Bearer '+token)))return new Response(null,{status:404})
  const text=await req.text()
  if(text.length>3000000)return new Response(null,{status:413})
  const feed=JSON.parse(text||'null')
  if(!valid(feed))return new Response(null,{status:400})
  try{
    await writeFeed(JSON.stringify(feed))
    return Response.json({checked:feed.checked,count:feed.posts.length},{headers:{'Cache-Control':'no-store'}})
  }catch(e){
    const kind=e instanceof Error && ['config','key','setup','private','write','verify','read','format'].includes(e.message)?e.message:'connection'
    return Response.json({error:kind},{status:503})
  }
}
