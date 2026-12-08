import { Mouse_Memoirs } from "next/font/google";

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
const poster = "/begin/openai/2026/footage-49.webp";
export const dynamic = "force-static";

function RecapTotal({value}:{value:string}) {
  const frames = Array.from({length:12},(_,i)=>{
    const amount = parseFloat(value)*(i+1)/13;
    return value.endsWith("M") ? amount.toFixed(2)+"M" : String(Math.round(amount));
  });
  return <span className="recap-total" aria-label={value}>
    <span aria-hidden="true" className="recap-digits" data-steps={frames.join("\n")}>{value}</span>
  </span>
}

export default function Recap(){
  return <main className="begin-openai-page bg-black text-white pt-16" style={{cursor:"url('/begin/chalk-cursor.png') 12 12, auto"}}>
    <ChalkTrail/>
    <div className="mx-auto max-w-6xl px-6 sm:px-12 pb-32">
      <style>{`
        .recap-total {display:block; overflow:hidden; height:1.25em; line-height:1.25em; margin:.12em auto}
        .recap-digits {position:relative; display:block}
        @media (prefers-reduced-motion:no-preference) {
          .recap-digits::before {content:attr(data-steps);white-space:pre;position:absolute;bottom:100%;left:0;width:100%}
          .recap-digits {animation:recap-count 600ms steps(12,end) 1}
          @keyframes recap-count {from {transform:translateY(1200%)} to {transform:translateY(0)}}
        }
      `}</style>
      <header className="relative text-center pt-16 sm:pt-24 pb-20">
        <p className="text-sm font-bold tracking-[.18em] uppercase">2026 in review</p>
        <h1 className={font+" mt-5 text-[clamp(3rem,9vw,7.8rem)] leading-none"}>Michelle Lawson × OpenAI</h1>
        <Image src="/begin/chalk-heart.png" width={90} height={90} alt="" className="absolute top-9 right-0 w-12 rotate-12 sm:w-20"/>
        <p className="mx-auto max-w-2xl mt-7 text-lg sm:text-2xl leading-relaxed">Together, we showed ambitious Gen Z students, builders and creators how to use OpenAI’s tools to bring their ideas to life.</p>
        <div className="grid grid-cols-3 max-w-2xl mx-auto mt-10">
          {[[ "5.74M","impressions"],["46","posts"],["36","organic posts"]].map(([n,label])=><div key={label}><span className={font+" block text-[clamp(2rem,8vw,4.5rem)] [&_span]:!min-w-0"}><RecapTotal value={n}/></span><span className="text-sm sm:text-lg">{label}</span></div>)}
        </div>
        <a href="#numbers" className="inline-block mt-9 rounded-full ring-1 ring-white/60 px-6 py-3 hover:bg-white hover:text-black">See the numbers</a>
      </header>
      <section>
        <h2 className={heading}>What caught my audience’s attention?</h2>
        <p className={copy}>My audience wants to know what a new release makes possible for them. Across Instagram, Facebook and LinkedIn, people took an interest in how OpenAI employees use agents at work, what students can try for free and how I use AI in my own creative projects. My favorite part is showing them enough of the process to try it themselves. Here are three examples from Instagram.</p>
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
                <Image src={poster} loading="lazy" unoptimized width={360} height={640} alt="Michelle showing 12 hours 49 minutes of footage" className="w-full h-full object-cover"/>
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
          return <details key={p} open={p==="Instagram"} className="recap-row py-4 group">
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
        <p className={copy+" mx-auto"}>This year, I got to introduce my audience to Codex and then show them what I was doing with it in my own life.</p>
        <p className={copy+" mx-auto mt-5"}>I’d love to explore a longer-term partnership as a Codex ambassador. We could keep working together on launches and give my audience more of the everyday experiments they’ve enjoyed between campaigns.</p>
        <a className="inline-block rounded-full ring-1 ring-white/70 px-9 py-5 mt-9 text-xl font-semibold hover:text-black hover:bg-white" href="mailto:team@michellescomputer.com,%20michelle@michellescomputer.com,%20mona@michellescomputer.com?subject=OpenAI%20and%20Michelle%20Lawson">Let’s talk about it</a>
      </section>
    </div>
  </main>
}
