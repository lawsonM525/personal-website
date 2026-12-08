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
