"use client"

import { useEffect, useRef, useState } from "react"
import { ExplorerIcon, type ExplorerIconKind } from "@/components/explore/explorer-icon"
import slides from "./slides.json"
import styles from "./intro.module.css"

const chapters: {id:string; label:string; start:number; icon:ExplorerIconKind}[] = [
  {id:"hello",label:"Welcome",start:1,icon:"terminal"},
  {id:"about",label:"Meet Michelle",start:3,icon:"paper"},
  {id:"why",label:"Your goals",start:9,icon:"folder"},
  {id:"process",label:"The process",start:14,icon:"paint"},
  {id:"packages",label:"Packages",start:21,icon:"folder"},
  {id:"details",label:"The details",start:24,icon:"paper"},
  {id:"fit",label:"The fit",start:29,icon:"magazine"},
  {id:"next",label:"Let’s talk",start:32,icon:"penpals"},
]
const packages = [
  {letter:"C",name:"The campaign bundle",price:"$43,200",lines:["2 Reels","Cross-posted to TikTok, LinkedIn and Stories","90 days of paid usage"]},
  {letter:"B",name:"The multi-platform launch",price:"$21,600",lines:["1 Reel","A TikTok and LinkedIn post","30 days of paid usage"]},
  {letter:"A",name:"The hero Reel",price:"$8,000",lines:["1 Reel","One focused introduction to the audience","No paid usage rights"]},
]
const photos:Record<string,{src:string;alt:string}> = {
  portrait:{src:"/begin/michelle-photos/michelle-yellow-sweater-portrait.jpeg",alt:"Michelle wearing a yellow sweater"},
  coding:{src:"/begin/michelle-photos/michelle-coding-bandana.jpeg",alt:"Michelle working at her computer"},
  discovery:{src:"/begin/michelle-photos/speaking-panel.jpeg",alt:"Michelle speaking on a panel"},
  production:{src:"/begin/michelle-photos/michelle-speaking-pink-scarf.jpeg",alt:"Michelle speaking, wearing a pink scarf"},
  partnership:{src:"/begin/michelle-photos/michelle-at-openai-office.jpeg",alt:"Michelle at the OpenAI office"},
}
const callouts:Record<number,{label:string;text:string}> = {
  4:{label:"The edge",text:"Tech and human, at the same time."},
  15:{label:"Fit call",text:"15 minutes to get clear on your goal."},
  16:{label:"Deliverable",text:"A script you approve before I film."},
  17:{label:"Deliverable",text:"Live, on schedule."},
  19:{label:"Not guesses",text:"Real examples, on the call."},
  20:{label:"One-off vs. partner",text:"Popping in once → showing up all quarter."},
}
const mail = (body:string) => `mailto:team@michellescomputer.com?subject=${encodeURIComponent("Working with Michelle")}&body=${encodeURIComponent(body)}`

export default function Intro() {
  const [mode,setMode] = useState<"read"|"record">("read")
  const [active,setActive] = useState(1)
  const [copied,setCopied] = useState(false)
  const [fullscreen,setFullscreen] = useState(false)
  const [ready,setReady] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLElement>(null)
  const activeRef=useRef(1)
  useEffect(()=>setReady(true),[])
  function go(n:number) {
    const target=document.getElementById(`scene-${n}`)
    const panel=scroller.current
    if(target && panel) panel.scrollTo({top:panel.scrollTop+target.getBoundingClientRect().top-panel.getBoundingClientRect().top,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})
  }
  useEffect(()=>{
    let frame=0
    const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
      let nearest=1, distance=Infinity
      document.querySelectorAll<HTMLElement>('[data-intro-scene]').forEach(el=>{
        const d=Math.abs(el.getBoundingClientRect().top-(scroller.current?.getBoundingClientRect().top ?? 0))
        if(d<distance){distance=d;nearest=Number(el.dataset.introScene)}
      });activeRef.current=nearest;setActive(nearest)
    })}
    const el=scroller.current
    el?.addEventListener('scroll',update,{passive:true});update()
    const hash=()=>{const n=Number(location.hash.replace('#scene-',''));if(n>=1 && n<=34)go(n)}
    hash();window.addEventListener('hashchange',hash)
    return()=>{el?.removeEventListener('scroll',update);window.removeEventListener('hashchange',hash);cancelAnimationFrame(frame)}
  },[])
  useEffect(()=>{
    function keys(event:KeyboardEvent){
      if(mode!=="record" || event.altKey || event.metaKey || event.ctrlKey || (event.target instanceof Element && event.target.closest('input,textarea,select,button,a,summary')))return
      if(['ArrowRight','PageDown','ArrowLeft','PageUp'].includes(event.key)){
        event.preventDefault();go(Math.max(1,Math.min(34,activeRef.current+(['ArrowRight','PageDown'].includes(event.key)?1:-1))))
      }
    }
    document.addEventListener('keydown',keys);return()=>document.removeEventListener('keydown',keys)
  },[mode])
  async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await root.current?.requestFullscreen()}catch{setFullscreen(false)}}
  useEffect(()=>{const change=()=>setFullscreen(Boolean(document.fullscreenElement));document.addEventListener('fullscreenchange',change);return()=>document.removeEventListener('fullscreenchange',change)},[])
  async function copy(){try{await navigator.clipboard.writeText('team@michellescomputer.com');setCopied(true)}catch{setCopied(false)}}
  const currentChapter=slides[active-1].chapter
  return <div ref={root} className={styles.site} data-view={mode} data-intro-ready={ready} onClick={event=>{
      const link=(event.target as Element).closest<HTMLAnchorElement>('a[href^="#scene-"]')
      if(!link)return
      event.preventDefault();const n=Number(link.hash.replace('#scene-',''));go(n)
      history.replaceState(history.state,'',link.hash)
      if(link.className===styles.skip)scroller.current?.focus({preventScroll:true})
    }}>
    <a href="#scene-1" className={styles.skip}>Skip to introduction</a>
    <header className={styles.header}>
      <a className={styles.brand} href="/"><img src="/homepage/michelle-profile-v3.jpg" width="36" height="36" alt=""/><span>Michelle’s Computer</span></a>
      <div className={styles.modes} role="group" aria-label="Page view">
        <button disabled={!ready} aria-pressed={mode==='read'} onClick={()=>{setMode('read');requestAnimationFrame(()=>go(active))}}>Read</button>
        <button disabled={!ready} aria-pressed={mode==='record'} onClick={()=>{setMode('record');requestAnimationFrame(()=>go(active))}}>Present</button>
      </div>
      <button className={styles.full} onClick={full}>{fullscreen?'Exit fullscreen':'Fullscreen'}</button>
    </header>
    <aside className={styles.shortcuts} aria-label="Jump to chapter">
      {chapters.map(ch=><a key={ch.id} href={`#scene-${ch.start}`} aria-current={ch.id===currentChapter?'location':undefined}><ExplorerIcon kind={ch.icon} size={54}/><span>{ch.label}</span></a>)}
    </aside>
    <div className={styles.desktop}>
      <div className={styles.window}>
        <div className={styles.titlebar}><ExplorerIcon kind="paper" size={22}/><span>working-with-michelle.exe</span><span className={styles.sceneCount}>{String(active).padStart(2,'0')} / 34</span><span className={styles.chrome} aria-hidden="true">▁ □</span></div>
    <main ref={scroller} className={styles.scenes} tabIndex={0} aria-label="Partnership introduction">
      {slides.map(s=>{
        const callout=callouts[s.number], photo=callout?undefined:photos[s.kind], chapter=chapters.find(c=>c.id===s.chapter)!
        return <section className={styles.scene} id={`scene-${s.number}`} key={s.number} data-intro-scene={s.number} data-kind={s.kind} aria-labelledby={`title-${s.number}`}>
            <div className={styles.body}>
              <div className={styles.kicker}>{chapter.label}</div>
              <div className={`${styles.composition} ${photo || callout || s.kind==='hero' ? styles.split:''}`}>
                <div className={styles.copy}>
                  {s.number===1?<h1 id={`title-${s.number}`}>{s.title}</h1>:<h2 id={`title-${s.number}`}>{s.title}</h2>}
                  {!callout && <p className={styles.subtitle}>{s.subtitle}</p>}
                  {!!s.points.length && !['brands','process','packages','fit','hero'].includes(s.kind) && <ul className={['team','steps','agenda','timeline','recap','revisions','outcomes'].includes(s.kind)?styles.tiles:styles.points}>{s.points.map((p,i)=><li key={p}><span className={styles.pointNumber}>{String(i+1).padStart(2,'0')}</span><span>{p}</span></li>)}</ul>}
                  {s.kind==='hero' && <a className={styles.primary} href="#scene-2">Here’s how we work <span aria-hidden="true">↓</span></a>}
                </div>
                {s.kind==='hero' && <img className={styles.desk} src="/homepage/computer-desk-v2.webp" alt="An illustrated computer surrounded by books, plants and creative tools" fetchPriority="high"/>}
                {callout && <aside className={styles.callout}><span>{callout.label}</span><strong>{callout.text}</strong></aside>}
                {photo && <figure className={styles.photo}><div className={styles.photoBar}>michelle.jpg</div><img src={photo.src} alt={photo.alt} loading="lazy"/></figure>}
              </div>
              {s.kind==='brands' && <div className={styles.brands}>{s.points.map(p=><span key={p}>{p}</span>)}</div>}
              {s.kind==='process' && <ol className={styles.process}>{s.points.map((p,i)=><li key={p}><a href={`#scene-${[15,16,17,18,20][i]}`}><ExplorerIcon kind={(['paper','paint','terminal','folder','penpals'] as ExplorerIconKind[])[i]} size={62}/><span>0{i+1}</span><strong>{p}</strong></a></li>)}</ol>}
              {s.kind==='packages' && <div className={styles.packages}>{packages.map(p=><article key={p.letter}><div className={styles.packageBar}>Package {p.letter}</div><div className={styles.packageBody}><strong className={styles.price}>{p.price}</strong><h3>{p.name}</h3><ul>{p.lines.map(l=><li key={l}>{l}</li>)}</ul><a href={mail(`Hi team,\n\nI’m interested in package ${p.letter}.\nNumber of videos: \nBrand and product: \nCampaign goal: \nTimeline: \n\nThank you!`)}>Ask about {p.letter} <span aria-hidden="true">↗</span></a></div></article>)}</div>}
              {s.kind==='usage' && <div className={styles.usage}>{packages.slice().reverse().map(p=><div key={p.letter}><strong>Package {p.letter}</strong><span>{p.letter==='A'?'Organic only':p.letter==='B'?'30 days paid usage':'90 days paid usage'}</span></div>)}</div>}
              {s.kind==='fit' && <div className={styles.brands}>{s.points.map((p,i)=><span key={p}><ExplorerIcon kind={(['terminal','folder','paper','magazine'] as ExplorerIconKind[])[i]} size={54}/>{p}</span>)}</div>}
              {s.kind==='reel' && <a className={styles.evidence} href="/partnerships#work">See the actual videos <span aria-hidden="true">↗</span></a>}
              {s.kind==='evidence' && <a className={styles.evidence} href="/begin/openai/2026">Explore the OpenAI campaign recap <span aria-hidden="true">↗</span></a>}
              {['contact','thanks'].includes(s.kind) && <div className={styles.contact}><ExplorerIcon kind="penpals" size={84}/><div><a className={styles.primary} href={mail('Hi team,\n\nPackage: \nNumber of videos: \nBrand and campaign goal: \nPreferred timing for a 15-minute call: \n\nThank you!')}>Email the team <span aria-hidden="true">↗</span></a><p><a href="mailto:team@michellescomputer.com">team@michellescomputer.com</a><button onClick={copy}>{copied?'Copied':'Copy'}</button></p><span role="status" className={styles.srOnly}>{copied?'Email address copied':''}</span></div></div>}
              <div className={styles.reading}>{s.reading.map((p,i)=><p key={i}>{p}</p>)}</div>
            </div>
        </section>
      })}
    </main>
      <div className={styles.windowFooter}><span>{chapters.find(ch=>ch.id===currentChapter)?.label} · Michelle Lawson</span><a href={`#scene-${active<34?active+1:1}`}>{active<34?'Continue ↓':'Back to the beginning ↑'}</a></div>
      </div>
    </div>
    <footer className={styles.taskbar}><a href="/"><ExplorerIcon kind="terminal" size={24}/><span>My computer</span></a><div className={styles.progress}><span style={{width:`${active/34*100}%`}}/></div><span className={styles.current}>{active} / 34</span><button aria-label="Previous section" disabled={active===1} onClick={()=>go(active-1)}>←</button><button aria-label="Next section" disabled={active===34} onClick={()=>go(active+1)}>→</button></footer>
  </div>
}
