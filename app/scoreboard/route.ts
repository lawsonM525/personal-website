import { readFeed } from './feed'
import { createDecipheriv, createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { gunzipSync } from 'node:zlib'
import snapshot from './team.enc.json'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const headers = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'none'; font-src 'self' data:; img-src 'self' data:; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'"
}
const hash = (s: string) => createHash('sha256').update(s).digest()
const equal = (a: string, b: string) => timingSafeEqual(hash(a),hash(b))
const unavailable = () => new Response(null, {status: 404, headers})
const ttl = 8 * 60 * 60
const cookie = '__Secure-mcScore'
function config() {
  const key = Buffer.from(process.env.SCOREBOARD_KEY || '', 'base64')
  const password = process.env.SCOREBOARD_PASSWORD
  if (!password || key.length !== 32) return null
  const sign = (exp: string) => createHmac('sha256',key).update('scoreboard-v1:'+exp+':'+password).digest('hex')
  return {key,password,sign}
}
function login(status=200) {
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Team scoreboard · Michelle’s Computer</title>
<style>
@font-face{font-family:Mouse;src:url('/brand-work/mouse-memoirs.woff2') format('woff2');font-display:swap}
*{box-sizing:border-box}body{margin:0;background:linear-gradient(#02102c9c,#050d1bd9),url('/homepage/denim-wallpaper-d.webp') center top/750px repeat #071731;color:#fff;font:16px system-ui,sans-serif;min-height:100svh;display:grid;place-items:center}
main{width:min(88vw,395px);padding:40px 0}header{display:flex;align-items:center;gap:12px;font-weight:700}
i{display:grid;place-items:center;color:#111;background:#ff80ca;border-radius:10px;font:bold 22px system-ui;width:40px;height:40px;transform:rotate(-7deg)}
h1{margin:32px 0;font:clamp(60px,14vw,84px)/.95 Mouse,system-ui;letter-spacing:-1px}span{color:#ff80ca}
label{font-weight:600}input,button{color:inherit;width:100%;font:inherit;border-radius:12px;padding:15px;margin-top:10px;background:#1a181f;border:1px solid #666}
button{background:#c6fc69;color:#111;font-weight:bold;cursor:pointer;border:none;margin-top:20px}input:focus-visible,button:focus-visible{outline:3px solid #ff80ca;outline-offset:3px}p{color:#ffabda}
</style><main><header><i>m.</i> michelle’s computer</header>
<h1>team <span>scoreboard</span></h1>
<form method="post" action="/scoreboard"><label for="password">Team password</label>
<input id="password" name="password" type="password" autocomplete="current-password" required maxlength="128">
${status===401?'<p role="alert">That password didn’t match. Try again.</p>':status===429?'<p role="alert">Please wait a minute and try again.</p>':''}
<button>Open scoreboard →</button></form></main></html>`,{status,headers})
}

// Short cooldown for repeated failed attempts on the same instance.
const attempts = new Map<string,{until:number,count:number}>()
export async function POST(request:Request) {
  const cfg=config()
  if (!cfg) return unavailable()
  if (request.headers.get('sec-fetch-site')==='cross-site' ||
      !request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded') ||
      Number(request.headers.get('content-length'))>1024) return unavailable()
  const ip=request.headers.get('x-real-ip')||'local'
  const now=Date.now()
  if (attempts.size>500) for (const [k,v] of attempts) if (v.until<now) attempts.delete(k)
  const entry=attempts.get(ip)
  const limit=entry && entry.until>now ? entry : {until:now+60000,count:0}
  if (limit.count>=8) return login(429)
  const value=new URLSearchParams(await request.text()).get('password')||''
  if (!equal(value,cfg.password)) {
    limit.count++
    attempts.set(ip,limit)
    return login(401)
  }
  attempts.delete(ip)
  const exp=String(now+ttl*1000)
  return new Response(null,{status:303,headers:{...headers,Location:'/scoreboard',
    'Set-Cookie':`${cookie}=${exp}.${cfg.sign(exp)}; Path=/scoreboard; Secure; HttpOnly; SameSite=Lax; Max-Age=${ttl}`}})
}
export async function GET(request:Request) {
  const cfg=config()
  if(!cfg) return unavailable()
  const found=(request.headers.get('cookie')||'').match(/(?:^|;\s*)__Secure-mcScore=(\d{13})\.([0-9a-f]{64})(?:;|$)/)
  if(!found || Number(found[1])<=Date.now() || !equal(cfg.sign(found[1]),found[2])) return login()
  try {
    const contentKey=Buffer.from(process.env.SCOREBOARD_DESK_CONTENT_KEY||'','base64')
    const decipher=createDecipheriv('aes-256-gcm',contentKey,Buffer.from(snapshot.iv,'base64'))
    decipher.setAuthTag(Buffer.from(snapshot.tag,'base64'))
    let page=gunzipSync(Buffer.concat([decipher.update(Buffer.from(snapshot.data,'base64')),decipher.final()])).toString('utf8')
    const data = await readFeed().catch(()=>null)
    const payload = JSON.stringify(data || {unavailable:true}).replace(/</g,'\\u003c')
    page=page.replace(/(<script id="tracking" type="application\/json">)[^<]*(<\/script>)/,(_,a,b)=>a+payload+b)
    const script=page.match(/<script>([\s\S]*?)<\/script>/)?.[1]
    if(!script || !page.includes('Team edition') || page.includes('function sales('))return unavailable()
    return new Response(page,{headers:{...headers,
      'Content-Security-Policy':headers['Content-Security-Policy']+"; script-src 'sha256-"+hash(script).toString('base64')+"'"}})
  }catch{return unavailable()}
}
