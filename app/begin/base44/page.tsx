import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { Mouse_Memoirs } from "next/font/google";
import { ChalkTrail } from "../cursor/chalk-trail";
import { ProposalSectionNav } from "../cursor/proposal-section-nav";
import { featuredReelSections } from "../cursor/reels";
import { buildPageMetadata } from "@/lib/seo";

const mouseMemoirs = Mouse_Memoirs({
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "The Ethics of Web Aesthetics | Base44 × Michelle Lawson",
    description:
      "A 10-part series teaching the principles of web aesthetics through example Base44 sites people can learn from and recreate in their own way.",
    path: "/begin/base44",
    imageEyebrow: "BASE44 × MICHELLE LAWSON",
  }),
  robots: { index: false, follow: false },
};

const sections = [
  { id: "introduction", label: "Introduction" },
  { id: "philosophy", label: "The philosophy" },
  { id: "series", label: "10 principles" },
  { id: "base44", label: "Beautiful by default" },
  { id: "lets-talk", label: "Let’s talk" },
];

const episodes = [
  {
    number: "01",
    principle: "Coherence, with room for variety",
    question: "How can a website feel like one whole while each part still has its own character?",
    build: "A neighborhood bookstore where the homepage, staff picks, events, and reading lists feel related without looking repetitive.",
  },
  {
    number: "02",
    principle: "Proportion",
    question: "What makes the size and relationship between elements feel right for this particular site?",
    build: "An artist portfolio that gives the work, its titles, and the supporting story proportions that fit the work itself.",
  },
  {
    number: "03",
    principle: "Balance",
    question: "How can a page feel composed without making both sides identical?",
    build: "A photography exhibition site balancing a single striking image with dates, context, and a clear invitation to visit.",
  },
  {
    number: "04",
    principle: "Clarity",
    question: "How do structure and figure–ground contrast make a site easier to take in?",
    build: "A community festival site where the lineup, schedule, location, and tickets are immediately legible.",
  },
  {
    number: "05",
    principle: "Engaging complexity",
    question: "How much detail can a page hold before the whole becomes difficult to grasp?",
    build: "A culture magazine with layered stories, image captions, and ways to explore that reward attention without overwhelming it.",
  },
  {
    number: "06",
    principle: "Contrast and rhythm",
    question: "How can differences in color, scale, and repetition give a page shape and movement?",
    build: "An independent film club site using a vivid contrasting palette and a repeating visual beat across screenings and trailers.",
  },
  {
    number: "07",
    principle: "Familiarity and surprise",
    question: "How can a site feel easy to enter and still offer something unexpected to discover?",
    build: "A music discovery site with familiar, readable patterns and an unusual way to wander into the next song.",
  },
  {
    number: "08",
    principle: "Meaning and context",
    question: "How do the story behind a thing and the viewer’s own experience change how a site feels?",
    build: "A community garden site where photographs, origin stories, and practical details make the place matter beyond its surface.",
  },
  {
    number: "09",
    principle: "A strong pleasurable response",
    question: "What turns a pleasing detail into a feeling that actually resonates?",
    build: "A small-batch chocolate shop site designed to make browsing, choosing, and imagining a gift feel delightful.",
  },
  {
    number: "10",
    principle: "Beauty comes from us seeing YOU",
    question: "What changes when we can feel the personality, taste, and energy of the person who made the site?",
    build: "A personal site built around one person’s references, favorite colors, curiosities, and the idea they want to bring into the world.",
  },
];

const whyMichelleProof = [
  {
    number: "01",
    title: "I make ambitious ideas feel approachable",
    lead: "A design principle is easier to understand when you can see it at work.",
    body: "I teach technical ideas through practical examples people can follow and try. This series uses that same method for aesthetics: explain one idea, make a site that puts it into practice, then let viewers explore the result for themselves.",
    reel: featuredReelSections[0].reels[0],
  },
  {
    number: "02",
    title: "I make learning something people want to watch",
    lead: "The format pairs a real design question with a satisfying build from beginning to end.",
    body: "My audience responds to ambitious ideas made tangible on camera. A tutorial about contrast becomes a bold film-club site. A lesson about proportion becomes an artist portfolio. Every episode has an idea to learn and a finished experience to explore.",
    reel: featuredReelSections[1].reels[0],
  },
  {
    number: "03",
    title: "I know how to turn a build into a reason to try",
    lead: "The finished Base44 site is part of the lesson, not just the reveal.",
    body: "Viewers can open each example, study the choices behind it, and recreate the principle in their own way. I bring an audience that already comes to me for useful technology education, across Instagram, TikTok, YouTube, and LinkedIn.",
    reel: featuredReelSections[2].reels[1],
  },
];

const proofReels = [
  {
    title: "How to vibe code properly",
    instagramUrl: "https://www.instagram.com/reel/DSm0pFcFXkc/",
    posterSrc: "/begin/reels/posters/how-to-vibe-code-properly.jpg",
    views: "484K views",
    likes: "26K likes",
    saves: "30.6K saves",
  },
  {
    title: "Build a predictive model for the NFL",
    instagramUrl: "https://www.instagram.com/reel/DRc05k3Epk3/",
    posterSrc: "/begin/reels/posters/nfl-predictive-model.jpg",
    views: "415K views",
    likes: "25K likes",
    saves: "10.4K saves",
  },
  {
    title: "How to add sign in to apps",
    instagramUrl: "https://www.instagram.com/reel/DZbAJwuB5_I/",
    posterSrc: "/begin/reels/posters/clerk-sign-in.jpg",
    views: "36.8K views",
    likes: "2.2K likes",
    saves: "1.5K saves",
  },
];

const contactHref = `mailto:team@michellescomputer.com,michelle@michellescomputer.com,mona@michellescomputer.com?subject=${encodeURIComponent(
  "Base44 × Michelle — The Ethics of Web Aesthetics",
)}&body=${encodeURIComponent(
  "Hi team, Michelle, and Mona,\n\nI’d love to talk about a 10-part series teaching the principles of web aesthetics through example Base44 sites people can learn from and recreate in their own way.\n\nWhat would be the best next step?\n\nBest,",
)}`;

function ChalkHeading({ children }: { children: ReactNode }) {
  return (
    <h2
      className={`${mouseMemoirs.className} text-6xl leading-[0.95] text-white sm:text-7xl lg:text-8xl`}
    >
      {children}
    </h2>
  );
}

export default function Base44ProposalPage() {
  return (
    <main
      className="begin-cursor-page bg-black pt-16 text-white"
      style={{ cursor: "url('/begin/chalk-cursor.png') 12 12, auto" }}
    >
      <ChalkTrail />
      <ProposalSectionNav
        fontClassName={mouseMemoirs.className}
        sections={sections}
      />
      <style>
        {`
          @keyframes begin-arrow-bounce {
            0%, 100% { transform: translateX(-50%) translateY(0); }
            50% { transform: translateX(-50%) translateY(12px); }
          }
        `}
      </style>

      <section className="relative grid min-h-[calc(100svh-4rem)] place-items-center overflow-hidden bg-black px-6 pb-16 pt-8 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-6xl">
          <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
            <Image
              src="/begin/chalk-heart.png"
              alt=""
              width={220}
              height={220}
              aria-hidden="true"
              className="absolute right-0 top-0 h-12 w-12 rotate-12 opacity-55 sm:right-3 sm:top-2 sm:h-16 sm:w-16 lg:right-8"
            />
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-white/55 sm:text-sm">
              THE ETHICS OF WEB AESTHETICS · BASE44 × MICHELLE LAWSON
            </p>
            <h1
              className={`${mouseMemoirs.className} relative max-w-6xl text-[clamp(3.5rem,8vw,7.5rem)] font-normal leading-[0.92]`}
            >
              What makes a website beautiful?
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-7 text-white/76 sm:mt-7 sm:text-2xl sm:leading-9">
              A 10-part inquiry into the principles of web aesthetics. Each
              episode builds an example Base44 site people can learn from and
              recreate in their own way.
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-white/55 sm:mt-7 sm:text-sm">
              BEAUTIFUL BY DEFAULT · YOURS BY DESIGN
            </p>
            <a
              href="#series"
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-2.5 text-base font-semibold text-white transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:mt-8 sm:min-h-14 sm:text-lg"
            >
              See the series
            </a>
          </div>
        </div>
        <Image
          src="/begin/chalk-down-arrow.png"
          alt=""
          width={160}
          height={160}
          aria-hidden="true"
          className="absolute bottom-1 left-1/2 h-12 w-12 -translate-x-1/2 animate-[begin-arrow-bounce_1.7s_ease-in-out_infinite] opacity-60 sm:bottom-2 sm:h-14 sm:w-14"
        />
      </section>

      <section
        id="introduction"
        className="scroll-mt-20 bg-black px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="aspect-[4/5] overflow-hidden"
              style={{
                WebkitMaskImage: "url('/begin/michelle-blob-mask.svg')",
                maskImage: "url('/begin/michelle-blob-mask.svg')",
                WebkitMaskPosition: "center",
                maskPosition: "center",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
              }}
            >
              <Image
                src="/begin/michelle-portrait.jpeg"
                alt="Michelle Lawson"
                width={768}
                height={1024}
                className="h-full w-full object-cover"
                sizes="(min-width: 1024px) 430px, (min-width: 640px) 448px, calc(100vw - 48px)"
              />
            </div>
          </div>

          <div className="space-y-9">
            <div className="space-y-5">
              <ChalkHeading>Hi, I’m Michelle.</ChalkHeading>
              <p className="max-w-2xl text-xl leading-9 text-white/75 sm:text-2xl">
                I help people pursue the projects, careers, and subjects they’ve always been curious about. I make learning fun and give them the knowledge and resources to bring their biggest ideas to life.
              </p>
            </div>

            <div className="grid gap-8 border-y border-white/20 py-7 sm:grid-cols-3 sm:gap-5">
              <div>
                <p className={`${mouseMemoirs.className} text-5xl sm:text-6xl`}>
                  250K+
                </p>
                <p className="mt-1 text-base text-white/62">
                  followers across platforms
                </p>
              </div>
              <div>
                <p className={`${mouseMemoirs.className} text-5xl sm:text-6xl`}>
                  Millions
                </p>
                <p className="mt-1 text-base text-white/62">of video views</p>
              </div>
              <div>
                <p className={`${mouseMemoirs.className} text-5xl sm:text-6xl`}>
                  11%
                </p>
                <p className="mt-1 text-base text-white/62">
                  Instagram engagement by reach
                </p>
              </div>
            </div>

            <p className="text-xl leading-8 text-white/75">
              I’ll publish the series across{" "}
              <a
                href="https://www.instagram.com/michellescomputer/"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                Instagram
              </a>
              ,{" "}
              <a
                href="https://www.tiktok.com/@michellexcomputer"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                TikTok
              </a>
              ,{" "}
              <a
                href="https://www.youtube.com/@michellescomputer"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                YouTube Shorts
              </a>, and{" "}
              <a href="https://www.linkedin.com/in/michelle-o-lawson/" className="underline decoration-white/40 underline-offset-4" target="_blank" rel="noreferrer">LinkedIn</a>.
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              {proofReels.map((reel) => (
                <a
                  key={reel.title}
                  href={reel.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Watch ${reel.title} on Instagram`}
                  className="group relative block aspect-[9/16] overflow-hidden rounded-2xl bg-zinc-950 outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Image
                    src={reel.posterSrc}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 640px) 25vw, calc(100vw - 48px)"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 pt-16">
                    <span className={`${mouseMemoirs.className} block text-2xl leading-none`}>
                      {reel.title}
                    </span>
                    <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.08em] text-white/68">
                      {reel.views} · {reel.likes}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="philosophy"
        className="scroll-mt-20 bg-black px-6 py-24 sm:px-10 lg:px-16 lg:py-36"
      >
        <div className="mx-auto grid max-w-6xl gap-10 border-y border-white/25 py-10 sm:py-14 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/52">
            The question
          </p>
          <div className="space-y-8">
            <ChalkHeading>What makes beauty feel like beauty?</ChalkHeading>
            <div className="max-w-4xl space-y-6 text-xl leading-8 text-white/75 sm:text-2xl sm:leading-9">
              <p>
                Aesthetics is more than a checklist of pleasing details. It is
                how parts relate, how a whole comes together, and how that
                experience resonates with the person looking at it.
              </p>
              <p>
                This series takes ten philosophical principles of beauty and
                puts each one on the web. We make a Base44 site that brings the
                principle to life, then invite people to explore it, learn from
                it, and recreate the idea in their own way.
              </p>
            </div>
            <p className={`${mouseMemoirs.className} max-w-4xl text-4xl leading-tight text-white sm:text-6xl`}>
              Ten ways to see beauty. Ten websites to make it visible.
            </p>
          </div>
        </div>
      </section>

      <section
        id="series"
        className="scroll-mt-20 bg-black px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl space-y-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/52">
              The proposal
            </p>
            <ChalkHeading>10 posts. 10 sites.</ChalkHeading>
            <p className="max-w-3xl text-xl leading-8 text-white/72 sm:text-2xl sm:leading-9">
              Every episode starts with a question about design, then answers
              it by building a website in Base44. The site is the example, the
              tutorial, and something viewers can open for themselves.
            </p>
            <p className="max-w-3xl text-base leading-7 text-white/70">
              These are rough ideas for how each post could pair one principle of
              beauty with a Base44 site that shows it in practice. As I research
              these principles, I may change which examples I build.
            </p>
          </div>

          <div className="mt-16 border-t border-white/28">
            {episodes.map((episode) => (
              <article
                key={episode.number}
                className="grid gap-6 border-b border-white/28 py-9 sm:py-11 lg:grid-cols-[5rem_minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10 lg:py-12"
              >
                <p className={`${mouseMemoirs.className} text-5xl leading-none text-white/48 sm:text-6xl`}>
                  {episode.number}
                </p>
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/48">
                    The principle
                  </p>
                  <h3 className={`${mouseMemoirs.className} text-4xl leading-[0.98] text-white sm:text-5xl`}>
                    {episode.principle}
                  </h3>
                  <p className="max-w-xl text-lg leading-7 text-white/78 sm:text-xl sm:leading-8">
                    {episode.question}
                  </p>
                </div>
                <div className="space-y-3 lg:pt-8">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/48">
                    The Base44 example
                  </p>
                  <p className="max-w-2xl text-lg leading-7 text-white/68 sm:text-xl sm:leading-8">
                    {episode.build}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p
            className={`${mouseMemoirs.className} mt-14 max-w-5xl text-4xl leading-tight text-white sm:mt-20 sm:text-6xl`}
          >
            Each episode ends with a website people can learn from and recreate in their own way.
          </p>
        </div>
      </section>

      <section id="base44" className="scroll-mt-20 bg-black px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 border-y border-white/25 py-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:py-16">
          <div className="space-y-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/52">
              Why this works for Base44
            </p>
            <ChalkHeading>Beautiful by default. Yours by design.</ChalkHeading>
          </div>
          <div className="space-y-8 text-xl leading-8 text-white/72 sm:text-2xl sm:leading-9">
            <p>
              Base44 begins with beauty. This series makes that promise
              teachable: every post reveals a principle behind an aesthetic
              choice, then builds a beautiful site around it.
            </p>
            <p>
              The examples make “yours by design” tangible. Viewers can
              explore ten distinct sites, understand the choices that shape
              each one, and use those ideas as a starting point for a site
              that feels like them.
            </p>
            <ul className="space-y-4 border-l-2 border-white/50 pl-6 text-lg leading-8 text-white/78 sm:text-xl">
              <li>10 short-form educational posts</li>
              <li>10 original websites built with Base44</li>
              <li>A distinct design principle and hook for every episode</li>
              <li>One connected series across Instagram, TikTok, YouTube Shorts, and LinkedIn</li>
            </ul>
            <p className="text-lg leading-8 text-white/68 sm:text-xl">
              I’ll publish the series across{" "}
              <a href="https://www.instagram.com/michellescomputer/" target="_blank" rel="noreferrer" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">Instagram</a>,{" "}
              <a href="https://www.tiktok.com/@michellexcomputer" target="_blank" rel="noreferrer" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">TikTok</a>,{" "}
              <a href="https://www.youtube.com/@michellescomputer" target="_blank" rel="noreferrer" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">YouTube Shorts</a>, and{" "}
              <a href="https://www.linkedin.com/in/michelle-o-lawson/" target="_blank" rel="noreferrer" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">LinkedIn</a>.
            </p>
          </div>
        </div>
      </section>

      <section
        id="why-michelle"
        className="scroll-mt-20 bg-black px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-24">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-white/52">
              Why Michelle?
            </p>
            <h2 className={`${mouseMemoirs.className} text-6xl leading-[0.95] text-white sm:text-7xl`}>
              I make learning feel possible.
            </h2>
            <p className="mt-5 text-lg leading-7 text-white/65">
              Teaching, storytelling, and making ideas real.
            </p>
            <ol className="mt-9 hidden space-y-4 border-l border-white/24 pl-5 lg:block">
              {whyMichelleProof.map((point) => (
                <li key={point.number}>
                  <a
                    href={`#why-michelle-point-${point.number}`}
                    className="text-sm leading-6 text-white/65 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span className="mr-3 text-white/38">{point.number}</span>
                    {point.title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="min-w-0 border-t border-white/25">
            {whyMichelleProof.map((point) => (
              <article
                id={`why-michelle-point-${point.number}`}
                key={point.number}
                className="scroll-mt-24 border-b border-white/25 py-10 sm:py-14 lg:min-h-[78vh] lg:py-16"
              >
                <div className="grid items-start gap-8 sm:grid-cols-[minmax(0,1fr)_15rem] sm:gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12">
                  <div className="space-y-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/48">
                      Why Michelle · {point.number}
                    </p>
                    <h3 className={`${mouseMemoirs.className} max-w-3xl text-5xl leading-[0.98] text-white sm:text-6xl lg:text-7xl`}>
                      {point.title}
                    </h3>
                    <p className="max-w-2xl text-xl leading-8 text-white sm:text-2xl sm:leading-9">
                      {point.lead}
                    </p>
                    <p className="max-w-2xl text-lg leading-8 text-white/68 sm:text-xl sm:leading-9">
                      {point.body}
                    </p>
                  </div>

                  <a
                    href={point.reel.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Watch ${point.reel.title} on Instagram`}
                    className="group relative block aspect-[4/5] overflow-hidden border border-white/22 bg-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {point.reel.posterSrc ? (
                      <Image
                        src={point.reel.posterSrc}
                        alt=""
                        fill
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                        sizes="(min-width: 1024px) 272px, (min-width: 640px) 240px, calc(100vw - 48px)"
                      />
                    ) : null}
                    <span className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-5">
                      <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/65">
                        Teaching example
                      </span>
                      <span className={`${mouseMemoirs.className} mt-2 block text-3xl leading-none text-white sm:text-4xl`}>
                        {point.reel.title}
                      </span>
                      <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.12em] text-white/72">
                        {[
                          point.reel.views && `${point.reel.views} views`,
                          point.reel.likes && `${point.reel.likes} likes`,
                          point.reel.saves && `${point.reel.saves} saves`,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="lets-talk"
        className="scroll-mt-20 bg-black px-6 pb-20 pt-12 sm:px-10 lg:px-16 lg:pb-28"
      >
        <div className="mx-auto max-w-6xl border-t border-white/25 pt-12 sm:pt-16">
          <p
            className={`${mouseMemoirs.className} text-6xl leading-none text-white sm:text-8xl`}
          >
            Let’s make the internet more beautiful.
          </p>
          <p className="mt-5 max-w-2xl text-xl leading-8 text-white/72 sm:text-2xl">
            Ten design questions. Ten Base44 builds. Let’s make a series people
            can learn from and explore.
          </p>
          <div className="pt-8">
            <a
              href={contactHref}
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/45 px-7 py-3 text-lg font-semibold text-white transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Email the Michelle’s Computer team about the Base44 series"
            >
              Let’s talk about it
            </a>
          </div>
          <footer className="pt-20 text-center text-base text-white/48">
            Let’s show people what makes a website beautiful.
          </footer>
        </div>
      </section>
    </main>
  );
}
