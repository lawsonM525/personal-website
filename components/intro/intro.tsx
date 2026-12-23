"use client"

import { useEffect, useRef, useState } from "react"
import { ExplorerIcon, type ExplorerIconKind } from "@/components/explore/explorer-icon"
import { HomeHeader } from "@/components/homepage/home-desktop"
import { ComputerSoundProvider, useComputerSound } from "@/components/homepage/computer-sounds"
import sourceCopy from "./source-copy.json"

type Slide = {n:number; title:string; text?:string[]; groups?:string[][]; brands?:string[]; callout?:string[]; action?:string}
const slides:Slide[]=sourceCopy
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
const stageIcons:ExplorerIconKind[]=["paper","paint","terminal","folder","penpals"]
const chapterFor=(n:number)=>[...chapters].reverse().find(ch=>n>=ch.start)!
function WelcomeLine({text}:{text:string}) {
  const [length,setLength]=useState(0)
  const sound=useComputerSound()
  const feedback=useRef(sound)
  feedback.current=sound
  const line=useRef<HTMLParagraphElement>(null)
  useEffect(()=>{
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)")
    let timer:ReturnType<typeof setInterval>|undefined
    let delay:ReturnType<typeof setTimeout>|undefined
    const stop=()=>{clearTimeout(delay);clearInterval(timer);feedback.current?.stopTyping()}
    const unlock=()=>{if(!motion.matches)feedback.current?.unlock()}
    const visible=()=>{const el=line.current, panel=el?.closest("main");if(!el||!panel)return false;const a=el.getBoundingClientRect(),b=panel.getBoundingClientRect();return a.bottom>b.top&&a.top<b.bottom}
    const gesture=()=>{if(visible())unlock()}
    document.addEventListener("pointerdown",gesture)
    document.addEventListener("keydown",gesture)
    const finish=()=>{if(motion.matches){stop();setLength(text.length)}}
    if(motion.matches)setLength(text.length)
    else delay=setTimeout(()=>{
      // Attempt audio once; browser policy may keep it suspended until a gesture.
      // The text never waits on audio, and ticks are never queued for later.
      if(visible())unlock()
      let count=0
      timer=setInterval(()=>{
        count++;setLength(Math.min(count,text.length))
        if(visible()&&text[count-1]?.trim())feedback.current?.type()
        if(count>=text.length){clearInterval(timer);document.removeEventListener("pointerdown",gesture);document.removeEventListener("keydown",gesture)}
      },48)
    },300)
    motion.addEventListener("change",finish)
    return()=>{stop();motion.removeEventListener("change",finish);document.removeEventListener("pointerdown",gesture);document.removeEventListener("keydown",gesture)}
  },[text])
  return <p ref={line} className={styles.welcome}><span className={styles.srOnly}>{text}</span><span className={styles.welcomeSpace} aria-hidden="true">{text}</span><span className={styles.welcomeTyped} aria-hidden="true">{text.slice(0,length)}{length<text.length&&<span className={styles.typingCaret}/>}</span></p>
}
function Portrait({priority=false}:{priority?:boolean}) {
  return <div className={styles.portrait}><img src="/begin/michelle-portrait.jpeg" alt="Michelle Lawson wearing white, photographed outdoors" loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"}/></div>
}
function Lines({slide}:{slide:Slide}) {
  return <div className={styles.lines}>{slide.text?.map((line,i)=><p key={line}><span className={styles.lineNumber} aria-hidden="true">{String(i+1).padStart(2,'0')}</span>{line}</p>)}</div>
}
function Callout({slide}:{slide:Slide}) {
  if(!slide.callout)return null
  return <aside className={styles.callout}>
    {![3,11,15,20,23].includes(slide.n)&&<ExplorerIcon kind={slide.n===17?'terminal':slide.n===4?'paint':'paper'} size={76}/>}
    <span className={styles.calloutLabel}>{slide.callout[0]}</span>
    {slide.callout.slice(1).map((line,i)=><strong key={line} className={slide.n===15&&i===0?styles.bigNumber:undefined}>{line}</strong>)}
  </aside>
}
function Groups({slide}:{slide:Slide}) {
  const timeline=[11,14,25].includes(slide.n)
  return <div className={`${styles.groups} ${timeline?styles.timeline:''} ${slide.n===22?styles.packages:''} ${[18,29].includes(slide.n)?styles.quad:''}`} style={{'--columns':slide.groups?.length} as React.CSSProperties}>
    {slide.groups?.map((g,i)=>{
      const content=<>
        {timeline&&<span className={styles.milestone} aria-hidden="true">{String(i+1).padStart(2,'0')}</span>}
        {[5,7,14,29].includes(slide.n)&&<ExplorerIcon kind={stageIcons[i%5]} size={64}/>}
        {slide.n===22?<><span className={styles.packageLabel}>{g[0]}</span><strong className={styles.price}>{g[1]}</strong><h3>{g[2]}</h3><p>{g[3]}</p></>:<><h3>{g[slide.n===11?1:0]}</h3>{g.slice(slide.n===11?2:1).map(t=><p key={t}>{t}</p>)}</>}
      </>
      return slide.n===14?<a className={styles.group} href={`#scene-${[15,16,17,18,20][i]}`} key={g[0]}>{content}</a>:<div className={styles.group} key={g[0]}>{content}</div>
    })}
  </div>
}
function EarlyCodedexVideo() {
  const video=useRef<HTMLVideoElement>(null)
  const [started,setStarted]=useState(false)
  const [failed,setFailed]=useState(false)
  useEffect(()=>{
    const el=video.current
    if(!el)return
    const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)el.pause()},{root:el.closest("main"),threshold:0})
    observer.observe(el)
    const visibility=()=>{if(document.hidden)el.pause()}
    document.addEventListener("visibilitychange",visibility)
    return()=>{observer.disconnect();document.removeEventListener("visibilitychange",visibility);el.pause()}
  },[])
  async function play(){try{await video.current?.play()}catch{setFailed(true)}}
  return <figure className={styles.proofVideo}>
    <div className={styles.videoSurface}>
      <video ref={video} controls={started} playsInline preload="none" poster="/intro/codedex-2023-poster.jpg" aria-label="Michelle’s early Codédex TikTok video" onPlay={()=>{setStarted(true);setFailed(false)}} onError={()=>setFailed(true)}>
        <source src="/intro/codedex-2023.mp4" type="video/mp4"/>
      </video>
      {!started&&!failed&&<button type="button" className={styles.videoPlay} data-sound-ignore onClick={play} aria-label="Play the early Codédex video"><img src="/begin/generated/chalk-play-button.png" alt="" width="64" height="64" aria-hidden="true"/></button>}
    </div>
    <figcaption><strong>Learn to code the fun way</strong><span>Codédex · July 17, 2023</span><a href="https://www.tiktok.com/t/ZPF9v6WJB/" target="_blank" rel="noreferrer">View original TikTok ↗</a></figcaption>
    {failed&&<p role="status" className={styles.videoError}>The preview couldn’t play. You can watch the original on TikTok.</p>}
  </figure>
}
function EarlyProof({slide}:{slide:Slide}) {
  return <div className={styles.proofLayout}>
    <div className={styles.proofStory}>
      <h2 id="title-3">{slide.title}</h2>
      <Lines slide={slide}/>
      <Callout slide={slide}/>
      <div className={styles.proofResults}>
        <dl className={styles.proofMetrics}>
          <div><dt>Organic TikTok views</dt><dd>1.2M</dd></div>
          <div><dt>Saves</dt><dd>100K</dd></div>
          <div><dt>New followers</dt><dd>7.4K</dd></div>
        </dl>
        <p className={styles.proofSource}>This post’s TikTok analytics · updated December 21, 2026</p>
      </div>
    </div>
    <EarlyCodedexVideo/>
  </div>
}
function SlideContent({slide:s}:{slide:Slide}) {
  if(s.n===3)return <EarlyProof slide={s}/>
  const photo=s.n===1
  const split=[4,15,16,17,19,23].includes(s.n)
  const heading=s.n===1?<h1 id="title-1">{s.title}</h1>:<h2 id={`title-${s.n}`}>{s.title}</h2>
  if(photo)return <div className={styles.photoLayout}><div className={styles.photoCopy}>{s.n===1&&<WelcomeLine text={s.text?.[0] || ""}/>}{heading}{s.n===1&&<button type="button" className={styles.primary} aria-disabled="true" data-sound-ignore><svg className={styles.playIcon} width="24" height="32" viewBox="0 0 12 16" aria-hidden="true" shapeRendering="crispEdges"><path d="M2 1H4V3H6V5H8V7H10V9H8V11H6V13H4V15H2Z" fill="currentColor"/></svg><span>Press play</span></button>}{s.n===3&&<><Lines slide={s}/><Callout slide={s}/></>}</div><Portrait priority={s.n===1}/></div>
  return <div className={styles.content}>
    {heading}
    {s.brands&&<div className={styles.brands}>{s.brands.map(b=><strong key={b}>{b}</strong>)}</div>}
    <div className={split?styles.split:undefined}>
      {s.text&&<Lines slide={s}/>}
      {s.n===23?<aside className={styles.usage}><span className={styles.calloutLabel}>{s.callout?.[0]}</span>{s.groups?.map((g,i)=><div key={g[0]}><strong>{g[0]}</strong><div className={styles.track}><span style={{width:`${[0,33.33,100][i]}%`}}/></div></div>)}</aside>:split&&<Callout slide={s}/>}
    </div>
    {s.groups&&s.n!==23&&<Groups slide={s}/>}
    {s.callout&&!split&&<Callout slide={s}/>}
    {s.n===21&&<div className={styles.folders}>{['A','B','C'].map(letter=><a href="#scene-22" key={letter} aria-label={`See package ${letter}`}><ExplorerIcon kind="folder" size={82}/><strong>{letter}</strong></a>)}</div>}
    {s.n===6&&<div className={styles.sideIcon} aria-hidden="true"><ExplorerIcon kind="terminal" size={132}/><span>↗</span></div>}
    {s.n===27&&<svg className={styles.loop} aria-hidden="true" viewBox="0 0 180 180"><path d="M150 65a65 65 0 1 0 0 50M127 58l27 9 8-27" fill="none" stroke="currentColor" strokeWidth="5"/></svg>}
    {s.n===32&&<a className={styles.emailAction} href={mail('Hi team,\n\nPackage: \nNumber of videos: \nBrand and campaign goal: \n\nThank you!')}><ExplorerIcon kind="penpals" size={58}/><span>team@michellescomputer.com ↗</span></a>}
    {s.n===34&&<a className={styles.primary} href={mail('Hi team,\n\nPackage: \nNumber of videos: \nBrand and campaign goal: \n\nThank you!')}>{s.action}</a>}
  </div>
}
const mail = (body:string) => `mailto:team@michellescomputer.com?subject=${encodeURIComponent("Working with Michelle")}&body=${encodeURIComponent(body)}`

export default function Intro() {
  return <ComputerSoundProvider><IntroPage /></ComputerSoundProvider>
}

function IntroPage() {
  const [active,setActive] = useState(1)
  const [ready,setReady] = useState(false)
  const [windowState,setWindowState]=useState<"open"|"minimized"|"closed">("open")
  const [maximized,setMaximized]=useState(false)
  const windowStateRef=useRef(windowState)
  windowStateRef.current=windowState
  const readingPosition=useRef(0)
  const reopen=useRef<HTMLButtonElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLElement>(null)
  const activeRef=useRef(1)
  useEffect(()=>setReady(true),[])
  function go(n:number) {
    const move=()=>{
      const target=document.getElementById(`scene-${n}`),panel=scroller.current
      if(target&&panel)panel.scrollTo({top:panel.scrollTop+target.getBoundingClientRect().top-panel.getBoundingClientRect().top,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})
    }
    if(windowStateRef.current!=="open"){setWindowState("open");requestAnimationFrame(move)}else move()
  }
  function hideWindow(close=false){
    readingPosition.current=close?0:scroller.current?.scrollTop||0
    if(close){setMaximized(false);setActive(1);activeRef.current=1}
    setWindowState(close?"closed":"minimized")
    requestAnimationFrame(()=>reopen.current?.focus())
  }
  function restoreWindow(){
    setWindowState("open")
    requestAnimationFrame(()=>{scroller.current?.scrollTo({top:readingPosition.current,behavior:"instant"});scroller.current?.focus({preventScroll:true})})
  }
  function toggleMaximize(){
    const n=activeRef.current
    setMaximized(v=>!v)
    requestAnimationFrame(()=>go(n))
  }
  useEffect(()=>{
    let frame=0
    const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
      if(windowStateRef.current!=="open")return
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
      if(windowStateRef.current!=="open" || event.altKey || event.metaKey || event.ctrlKey || (event.target instanceof Element && event.target.closest('input,textarea,select,button,a,summary')))return
      if(['ArrowRight','PageDown','ArrowLeft','PageUp'].includes(event.key)){
        event.preventDefault();go(Math.max(1,Math.min(34,activeRef.current+(['ArrowRight','PageDown'].includes(event.key)?1:-1))))
      }
    }
    document.addEventListener('keydown',keys);return()=>document.removeEventListener('keydown',keys)
  },[])
  const currentChapter=chapterFor(active).id
  return <div ref={root} className={styles.site} data-intro-desktop="true" data-maximized={maximized} data-intro-ready={ready} onClick={event=>{
      const link=(event.target as Element).closest<HTMLAnchorElement>('a[href^="#scene-"]')
      if(!link)return
      event.preventDefault();const n=Number(link.hash.replace('#scene-',''));go(n)
      history.replaceState(history.state,'',link.hash)
      if(link.className===styles.skip)scroller.current?.focus({preventScroll:true})
    }}>
    <a href="#scene-1" className={styles.skip}>Skip to introduction</a>
    <div className={styles.headerHost}><HomeHeader /></div>
    <aside className={styles.shortcuts} aria-label="Jump to chapter">
      {chapters.map(ch=><a key={ch.id} href={`#scene-${ch.start}`} aria-current={ch.id===currentChapter?'location':undefined}><ExplorerIcon kind={ch.icon} size={54}/><span>{ch.label}</span></a>)}
    </aside>
    <div className={styles.desktop}>
      {windowState!=="open"&&<button ref={reopen} type="button" className={styles.reopen} onClick={restoreWindow}><ExplorerIcon kind="paper" size={54}/><span>Open introduction</span></button>}
      <div className={styles.window} hidden={windowState!=="open"}>
        <div className={styles.titlebar} role="group" aria-label="Introduction window controls">
          <ExplorerIcon kind="paper" size={22}/><span className={styles.windowName}>working-with-michelle.exe</span>
          <label className={styles.sectionSelect}><span className={styles.srOnly}>Jump to section</span><select value={active} onChange={event=>go(Number(event.target.value))}>{slides.map(slide=><option key={slide.n} value={slide.n}>{String(slide.n).padStart(2,'0')} / 34 — {slide.title}</option>)}</select><span aria-hidden="true">{String(active).padStart(2,'0')} / 34 ⌄</span></label>
          <div className={styles.windowControls}>
            <button type="button" aria-label="Minimize introduction" data-computer-sound="minimize" onClick={()=>hideWindow()}><span aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 12h10"/></svg></span></button>
            <button type="button" aria-label={maximized?"Restore window size":"Maximize introduction"} data-computer-sound="maximize" onClick={toggleMaximize}><span aria-hidden="true"><svg viewBox="0 0 16 16">{maximized?<path d="M5 6V3h8v8h-3M2 6h8v8H2z"/>:<path d="M3 3h10v10H3zM3 5h10"/>}</svg></span></button>
            <button type="button" aria-label="Close introduction" data-computer-sound="close" onClick={()=>hideWindow(true)}><span aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m4 4 8 8m0-8-8 8"/></svg></span></button>
          </div>
        </div>
    <main ref={scroller} className={styles.scenes} tabIndex={0} aria-label="Partnership introduction">
      {slides.map(s=><section className={styles.scene} id={`scene-${s.n}`} key={s.n} data-intro-scene={s.n} aria-labelledby={`title-${s.n}`}><SlideContent slide={s}/></section>)}
    </main>
      </div>
    </div>
    <div className={styles.bottomProgress} role="progressbar" aria-label="Introduction progress" aria-valuemin={1} aria-valuemax={34} aria-valuenow={active} aria-valuetext={`Section ${active} of 34`}>
      {slides.map(slide=><span key={slide.n} data-complete={slide.n<=active}/>) }
    </div>
  </div>
}
