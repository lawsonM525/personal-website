import { Mouse_Memoirs } from "next/font/google";
import { CountUpMetric } from "../count-up-metric";
import Image from "next/image";
import { ChalkTrail } from "../chalk-trail";
import { PlayableReelCard } from "../playable-reel-card";

const display = Mouse_Memoirs({subsets:["latin"],weight:"400"});
const font = display.className;
const title = "Michelle Lawson × OpenAI | 2026 recap";
const description = "The Codex videos that took off, what my audience kept watching between campaigns, and where we could go next.";
export const metadata = {
  title, description, robots: { index:false, follow:false },
  openGraph: {title, description, url:"https://michellescomputer.com/begin/openai/2026", images:["/begin/reels/posters/codex-huge-update.jpg"]},
  twitter: {card:"summary" as const,title,description,images:["/begin/reels/posters/codex-huge-update.jpg"]}
};

const posts = [
  {
    "p": "Instagram",
    "t": "Sponsored",
    "u": "https://www.instagram.com/reel/DXfaldaDbfc/",
    "n": 4000000
  },
  {
    "p": "Instagram",
    "t": "Sponsored",
    "u": "https://www.instagram.com/reel/DWgzpR3AKIC/",
    "n": 461000
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/permalink.php?story_fbid=pfbid029NmatgWvToDrVe98YidTFQpoKj5HaZENuXkG7pkdNV4QdhHedWeHccgkRshJSk56l&id=61553378611961",
    "n": 406347
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/permalink.php?story_fbid=pfbid0GjM12m3swmwFdqNNBvUwbg55cNN4oCHiV7TZU3VQzspHBTACJAr2bmy1BJemguJNl&id=61553378611961",
    "n": 154920
  },
  {
    "p": "Instagram",
    "t": "Organic",
    "u": "https://www.instagram.com/reel/DeQPftFg4ey/",
    "n": 115398
  },
  {
    "p": "Instagram",
    "t": "Organic",
    "u": "https://www.instagram.com/reel/DdWIPPFvV0X/",
    "n": 108600
  },
  {
    "p": "Instagram",
    "t": "Organic",
    "u": "https://www.instagram.com/p/DZenvojG892/?img_index=1",
    "n": 65900
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://fb.watch/L8seFmSU5q/",
    "n": 58900
  },
  {
    "p": "Instagram",
    "t": "Organic",
    "u": "https://www.instagram.com/reel/DYOLOeGtd2m/",
    "n": 38345
  },
  {
    "p": "Instagram",
    "t": "Organic",
    "u": "https://www.instagram.com/reel/DaKYjSXNxlA/",
    "n": 35700
  },
  {
    "p": "Instagram",
    "t": "Sponsored",
    "u": "https://www.instagram.com/reel/DWWsgqPjMsm/",
    "n": 20400
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/gYN4r7V8",
    "n": 17970
  },
  {
    "p": "Instagram",
    "t": "Sponsored",
    "u": "https://www.instagram.com/reel/DbteBPPhrRl/",
    "n": 17031
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/permalink.php?story_fbid=pfbid0zHq8rovM5ajm4jGHdmX2pbR3Tgumcq2NcH2PL7zZbgcgup4STcC7TT4LjisYz8Gvl&id=61553378611961",
    "n": 16123
  },
  {
    "p": "Instagram",
    "t": "Organic",
    "u": "https://www.instagram.com/reel/DWYvBzYDt4H/",
    "n": 16000
  },
  {
    "p": "Instagram",
    "t": "Sponsored",
    "u": "https://www.instagram.com/reel/Deu6SKJvbQV/",
    "n": 15400
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/gdc3UEr9",
    "n": 15154
  },
  {
    "p": "Instagram",
    "t": "Organic",
    "u": "https://www.instagram.com/reel/DanuZG5uvLd/",
    "n": 14300
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/permalink.php?story_fbid=pfbid02tdmBSmoCpmKzyUVboEJqDtVBQmsRAgMmW7WUYLmDn9BUj9xcHbnFUs2N9HXxMKdZl&id=61553378611961",
    "n": 13678
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/gWVcRJzG",
    "n": 13396
  },
  {
    "p": "Instagram",
    "t": "Sponsored",
    "u": "https://www.instagram.com/reel/DdkC_4tyTqk/",
    "n": 12600
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/gDXQH2QF",
    "n": 12576
  },
  {
    "p": "Instagram",
    "t": "Sponsored",
    "u": "https://www.instagram.com/reel/DZnXrGFwV_G/",
    "n": 11000
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/gdgGdebR",
    "n": 10267
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/permalink.php?story_fbid=pfbid0csg6qfZjoV61z7ZxAN7k5ZbMTukFcw7FEQAixeEq9CioZw7uuypYHPpZ4XznRhfkl&id=61553378611961",
    "n": 10214
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/reel/1553702089588334",
    "n": 10041
  },
  {
    "p": "Instagram",
    "t": "Organic",
    "u": "https://www.instagram.com/reel/DbTovtGv13u/",
    "n": 9200
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/gaduV93Q",
    "n": 9181
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/permalink.php?story_fbid=pfbid0gj1Y7MdxA8JJGiE1pN5PARdhaxk976ihN8ZL6DW49ULKBQ1wK4c12yRr68CEyaUkl&id=61553378611961",
    "n": 7322
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/gm764QdJ",
    "n": 4456
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/g6AkZta2",
    "n": 4295
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/reel/1588314076670025",
    "n": 4021
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/reel/1362216089413319",
    "n": 3994
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/reel/2038523077011425",
    "n": 3776
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/reel/2140987950627949",
    "n": 3094
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/permalink.php?story_fbid=pfbid0BpCSXbSKyH5KbSNDbpzDJ3tnLgckvEoUj6RgvhSHAH8oKzZW1pJ14o8egMaMh5M8l&id=61553378611961",
    "n": 2687
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/permalink.php?story_fbid=pfbid0LvSu9u6CVdwUiYQibhk7Eipg76JiqAQNCfxo4Vv5chqQ5Sap2SZDVHa2R8TYpoBrl&id=61553378611961",
    "n": 2571
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/gQpw-CtA",
    "n": 2132
  },
  {
    "p": "Instagram",
    "t": "Sponsored",
    "u": "https://www.instagram.com/reel/DfXyfYkgU_j/",
    "n": 1687
  },
  {
    "p": "Facebook",
    "t": "Sponsored",
    "u": "https://www.facebook.com/reel/1802246884358180",
    "n": 1680
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://fb.watch/L8scVNXI44/",
    "n": 1557
  },
  {
    "p": "LinkedIn",
    "t": "Sponsored",
    "u": "https://lnkd.in/p/gTjfnXfw",
    "n": 1410
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/reel/1094509106779807",
    "n": 1305
  },
  {
    "p": "Instagram",
    "t": "Organic",
    "u": "https://www.instagram.com/reel/Dah-yhAu4fK/",
    "n": 1300
  },
  {
    "p": "LinkedIn",
    "t": "Organic",
    "u": "https://lnkd.in/p/gHj7wwwj",
    "n": 1183
  },
  {
    "p": "Facebook",
    "t": "Organic",
    "u": "https://www.facebook.com/reel/1409459930663203",
    "n": 988
  }
];
const format = (n:number) => n.toLocaleString("en-US");
const total = (rows:typeof posts) => rows.reduce((sum,row)=>sum+row.n,0);
const link = "underline underline-offset-4 decoration-white/50 hover:decoration-white";
const heading = font+" text-5xl sm:text-7xl leading-none mb-6 text-white";
const copy = "max-w-3xl text-lg sm:text-xl leading-relaxed text-white/85";
const titles = [
  "What’s new in Codex 2.0",
  "Free Codex access for students",
  "How to give an AI agent clear instructions",
  "How OpenAI employees use agents",
  "How I edit videos with Codex",
  "Giving ChatGPT a physical body",
  "ChatGPT Futures 2026",
  "Getting AI to challenge your thinking",
  "How to vibe code for free",
  "Getting AI to disagree with you",
  "Showcasing your work with Codex",
  "OpenAI DevDay 2026",
  "Building a digital closet",
  "Running an AI company",
  "Can Codex replace OpenClaw?",
  "Codex in the ChatGPT desktop app",
  "Giving ChatGPT a body",
  "Three ways to build an app with AI",
  "Going to OpenAI DevDay",
  "How I use ChatGPT to think",
  "My Codex wardrobe project",
  "Becoming a ChatGPT Futures honoree",
  "Moving your workflow to Codex",
  "Building an AI executive team",
  "Who’s secretly using AI at work?",
  "The ChatGPT desktop app",
  "The ChatGPT desktop app",
  "Setting up your first Dot",
  "What happens when students can’t explain AI’s answers?",
  "Applying for jobs with ChatGPT",
  "How to brief an AI agent",
  "Building a digital closet",
  "Giving ChatGPT a body",
  "Trying Codex 2.0",
  "Editing videos with Codex",
  "Creative uses of AI at AfroTech",
  "Why I use Dot",
  "What creators built with AI at AfroTech",
  "Docs and slides in ChatGPT Space",
  "Exploring ChatGPT Space",
  "What belongs in your AI chats?",
  "Codex tips for ChatGPT desktop",
  "How I use Codex on desktop",
  "AI tools for your job search",
  "OpenAI on LinkedIn",
  "OpenAI DevDay 2026"
];
const films = [[0,"codex-huge-update","13.6K","238"],[4,"","3.7K","124"],[1,"codex-for-students","2.5K","271"]] as const;
const csv = [["Title","Platform","Type","Impressions","URL"],...posts.map((r,i)=>[titles[i],r.p,r.t,r.n,r.u])]
.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\r\n");
const poster = "data:application/octet-stream;base64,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";

export default function Recap(){
  return <main className="begin-openai-page bg-black text-white pt-16" style={{cursor:"url('/begin/chalk-cursor.png') 12 12, auto"}}>
    <ChalkTrail/>
    <div className="mx-auto max-w-6xl px-6 sm:px-12 pb-32">
      <header className="relative text-center pt-16 sm:pt-24 pb-20">
        <p className="text-sm font-bold tracking-[.18em] uppercase">2026 in review</p>
        <h1 className={font+" mt-5 text-[clamp(3rem,9vw,7.8rem)] leading-none"}>Michelle Lawson × OpenAI</h1>
        <Image src="/begin/chalk-heart.png" width={90} height={90} alt="" className="absolute top-9 right-0 w-12 rotate-12 sm:w-20"/>
        <p className="mx-auto max-w-2xl mt-7 text-lg sm:text-2xl leading-relaxed">Together, we showed ambitious Gen Z students, builders and creators how to use OpenAI’s tools to bring their ideas to life.</p>
        <div className="grid grid-cols-3 max-w-2xl mx-auto mt-10">
          {[[ "5.74M","impressions"],["46","posts"],["36","organic posts"]].map(([n,label],index)=><div key={label}><span className={font+" block text-[clamp(2rem,8vw,4.5rem)] [&_span]:!min-w-0"}><CountUpMetric value={n} delayMs={index*110}/></span><span className="text-sm sm:text-lg">{label}</span></div>)}
        </div>
        <a href="#numbers" className="inline-block mt-9 rounded-full ring-1 ring-white/60 px-6 py-3 hover:bg-white hover:text-black">See the numbers</a>
      </header>
      <section>
        <h2 className={heading}>What caught my audience’s attention?</h2>
        <p className={copy}>What’s new in Codex? What can I get for free as a student? And can it edit my videos? Here’s how I answered those questions on Instagram.</p>
        <style>{`
          @media (prefers-reduced-motion:no-preference) {
            @keyframes recap-in {from {opacity:0;transform:translateY(22px)} to {opacity:1;transform:none}}
            @supports (animation-timeline:view()) {
              .recap-film, .recap-row {animation:recap-in linear both;animation-timeline:view();animation-range:entry 0% entry 35%}
            }
            .recap-row[open] table {animation:recap-in .3s ease-out}
          }
          @media(hover:none){.recap-film .metrics {opacity:1;transform:none}}
        `}</style>
        <div className="mt-9 grid gap-8 sm:grid-cols-3">
          {films.map(([i,file,likes,comments])=><figure key={i} className="recap-film mx-auto w-full max-w-xs">
            <div className="group relative aspect-[9/16] overflow-hidden rounded-3xl motion-safe:transition-transform motion-safe:hover:-translate-y-1">
              {file ? <PlayableReelCard reel={{title:titles[i],instagramUrl:posts[i].u,videoSrc:"/begin/reels/"+file+".mp4",posterSrc:"/begin/reels/posters/"+file+".jpg"}}/> :
              <a href={posts[i].u} target="_blank" rel="noreferrer" aria-label="Watch the video editing reel on Instagram" className="block h-full">
                <Image src={poster} unoptimized width={360} height={640} alt="Michelle in blue under the title Edit videos with ChatGPT" className="w-full h-full object-cover"/>
                <Image src="/begin/generated/chalk-play-button.png" width={64} height={64} alt="" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
              </a>}
              <div className="metrics pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/85 to-transparent pt-16 pb-5 px-4 opacity-0 translate-y-2 transition-all group-hover:opacity-100 group-focus-within:opacity-100 group-hover:translate-y-0 group-focus-within:translate-y-0 group-has-[video[controls]]:hidden">
                <strong>{format(posts[i].n)} impressions</strong><p className="text-sm">{likes} likes · {comments} comments</p>
              </div>
            </div>
            <figcaption className="mt-4"><p className="text-xs tracking-widest uppercase font-bold mb-1">{posts[i].t}</p><a className={font+" text-3xl hover:underline"} href={posts[i].u} target="_blank" rel="noreferrer">{titles[i]} ↗</a></figcaption>
          </figure>)}
        </div>
      </section>
      <section className="my-24 sm:my-32 grid gap-9 md:grid-cols-[1fr_1.3fr]">
        <h2 className={heading}>I kept talking about OpenAI between campaigns.</h2>
        <div className={copy+" space-y-5"}>
          <p>My 36 organic posts earned 1.2 million impressions. Six of the eight posts with the most impressions were organic. On Facebook, <a className={link} href={posts[2].u}>how to give an AI agent instructions</a> and <a className={link} href={posts[3].u}>how OpenAI employees use agents</a> drew over half a million impressions together.</p>
          <p>My favorite was <a className={link} href={posts[4].u}>showing people how to edit videos with Codex</a>. It was my top organic Instagram post, with 115,398 impressions. “Computer use” can sound abstract until you watch an AI agent open your editing software and make a cut for you.</p>
        </div>
      </section>
      <section id="numbers" className="scroll-mt-24">
        <h2 className={heading}>All {format(total(posts))} impressions</h2>
        <p className={copy}><a className={link} download="Michelle-OpenAI-2026.csv" href={"data:text/csv;charset=utf-8,%EF%BB%BF"+encodeURIComponent(csv)}>Download all 46 posts as a CSV ↓</a></p>
        <div className="my-8 flex flex-wrap gap-x-16 gap-y-5">{["Sponsored","Organic"].map(t=>{
          const rows=posts.filter(r=>r.t===t);
          return <div key={t}><p className={font+" text-5xl"}>{format(total(rows))}</p>{rows.length} {t.toLowerCase()} posts · {Math.round(total(rows)/total(posts)*100)}% of impressions</div>
        })}</div>
        {["Instagram","Facebook","LinkedIn"].map((p,i)=>{
          const rows=posts.filter(r=>r.p===p);
          return <details key={p} className="recap-row py-4 group">
            <summary className="flex items-center gap-3 sm:gap-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <Image src={"/begin/chalk-numbers/chalk-circled-"+(i+1)+".png"} width={60} height={60} alt="" className="w-9 sm:w-14"/>
              <span className={font+" text-3xl sm:text-5xl"}>{p}</span>
              <span className="ml-auto text-right tabular-nums"><strong className="text-lg sm:text-2xl">{format(total(rows))}</strong><br/>{rows.length} posts</span>
              <span className="text-3xl group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <table className="w-full mt-5 text-left text-sm sm:text-lg"><thead><tr><th>Post</th><th>Type</th><th className="text-right">Impressions</th></tr></thead><tbody>
              {rows.map(r=><tr key={r.u}><td className="py-3 pr-2"><a className={link} href={r.u} target="_blank" rel="noreferrer">{titles[posts.indexOf(r)]} ↗</a></td><td>{r.t}</td><td className="text-right tabular-nums">{format(r.n)}</td></tr>)}
            </tbody></table>
          </details>
        })}
      </section>
      <section className="text-center mt-24 sm:mt-36">
        <h2 className={heading}>I’d love to keep working together.</h2>
        <p className={copy+" mx-auto"}>This year, I got to introduce my audience to Codex and then show them what I was doing with it in my own life. I still love that I got to make a video about how I edit my videos.</p>
        <p className={copy+" mx-auto mt-5"}>I’d love to explore a longer-term partnership as a Codex ambassador. We could keep working together on launches and give my audience more of the everyday experiments they’ve enjoyed between campaigns.</p>
        <a className="inline-block rounded-full ring-1 ring-white/70 px-9 py-5 mt-9 text-xl font-semibold hover:text-black hover:bg-white" href="mailto:team@michellescomputer.com,%20michelle@michellescomputer.com,%20mona@michellescomputer.com?subject=OpenAI%20and%20Michelle%20Lawson">Let’s talk about it</a>
      </section>
    </div>
  </main>
}
