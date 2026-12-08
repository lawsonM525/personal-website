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
const poster = "data:application/octet-stream;base64,/9j//gAQTGF2YzYyLjExLjEwMAD/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xACfAAABBQEBAQAAAAAAAAAAAAAEBQABAwIGBwgBAAMBAQEBAAAAAAAAAAAAAAABAwIEBQYQAAEEAAQDBgIHBQcDAwQDAQECAAMRBCESMUEFURNhInEykYFCFLGhBlIjweHR8HIzkmJTghWi8SRD4tKyNLR1c4M2dEWTEQEBAAICAgICAwADAQEAAAAAAQIRAzESIVFBEwQyYSKRwaFCcf/AABEIAoABaAMBIgACEQADEQD/2gAMAwEAAhEDEQA/ADnDbb5mzbcOWA2222gltw2wJbcNsCW3DbAltw5YDbbbYEtuHLDNtttgNy4csM2222EbbbloIbctsCG3LbAbbltgZbctsCG3LbAhty4YDbbbYDbbbYDcNtsM3DbbAhw229Mm222wG222wJbcNtBLbhywG222wG222wJbbbYEtuHLGjbbbYDcuHLAbbbbAblw5aCXDbhhJbcNsNpttthIcvLlgS222wIcNtsBtttsCG222GbhttgNtw2wMuXDb0yltw2wJbbbYDbcNsCW3DloG222wJbbbYaW3DlgS24csM2222A3LbbQNtttgNttywG5bbYDbbbYDbbbYEOHLhgS24bYDbbbYDbbbYEOHLhgNw22wG24bYENttvTJtttsBtttsBttuGBLbhyw0tuG2gly4csM2222BLbbbAly8uWgltw5YDbbbYDcuHLAltw5YDbbbYEtvLbAl5bbYDcNtsBtttsBtuG2A223DAbhttgNttthobbbemGW3LhgNy220DcNtsM3Lh6YZtttsBuXDlgNy4csBuXDlgS2220DbbcsCHLbmmBDb1TdMDL03TbDS4ctsCHDltgN5cuGBDbbbAbhy4YDcNtsBuG22A3DltgQ224YEtuG3phDbbbRm5bbYaHLhywJbeSQkEkgAbkmgPiXAUkgKCgQdjYo+R2YG2222BLbbBlxmGhVokmQhWVgna9tX4fjTAPcsCXG4aFWmSaNJoGieB2JrYHqcmcCCAQQQdiNiwJctuWjQ25YqcTAqQxJljMgu0BQKhW+V3kwCXpw9MBtuW2A23ha0RJK1qCUpFlRNAB1wzRYhOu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";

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
                <Image src={poster} unoptimized width={360} height={640} alt="Michelle explaining how to edit a video with Codex" className="w-full h-full object-cover"/>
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
