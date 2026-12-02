import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { Mouse_Memoirs } from "next/font/google";
import { ChalkTrail } from "../cursor/chalk-trail";
import { ProposalSectionNav } from "../cursor/proposal-section-nav";
import { buildPageMetadata } from "@/lib/seo";

const mouseMemoirs = Mouse_Memoirs({
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "What Makes a Website Beautiful? | Base44 × Michelle Lawson",
    description:
      "A 10-post creator series exploring what makes websites beautiful. Each episode pairs one design principle with a website built in Base44.",
    path: "/begin/base44",
    imageEyebrow: "BASE44 × MICHELLE LAWSON",
  }),
  robots: { index: false, follow: false },
};

const sections = [
  { id: "introduction", label: "The idea" },
  { id: "series", label: "10 beautiful sites" },
  { id: "why-michelle", label: "Why Michelle?" },
  { id: "lets-talk", label: "Let’s talk" },
];

const episodes = [
  {
    number: "01",
    principle: "A first impression with a point of view",
    question: "What should someone feel in the first five seconds?",
    build: "A homepage for an independent bookshop, with one clear promise and a reason to stay.",
  },
  {
    number: "02",
    principle: "Visual hierarchy that guides the eye",
    question: "What should people notice first, next, and last?",
    build: "A live event page that leads from the big idea to the date, details, and RSVP.",
  },
  {
    number: "03",
    principle: "Color that creates a world",
    question: "How can a palette make a brand feel unmistakable?",
    build: "A neighborhood plant shop with a palette that feels fresh, warm, and easy to recognize.",
  },
  {
    number: "04",
    principle: "Typography with a voice",
    question: "How much personality can type give a website?",
    build: "A culture magazine where the headlines, reading experience, and details all sound like the same publication.",
  },
  {
    number: "05",
    principle: "Spacing that lets things breathe",
    question: "When does empty space make a page feel more intentional?",
    build: "A calm wellness studio site that gives each service, image, and booking choice room to matter.",
  },
  {
    number: "06",
    principle: "Layouts with rhythm",
    question: "How do you keep a long page from feeling like a stack of boxes?",
    build: "A digital zine that moves between short stories, full-bleed features, and small surprises.",
  },
  {
    number: "07",
    principle: "Images that tell the story",
    question: "What makes imagery feel like part of the design instead of decoration?",
    build: "A travel guide for a tiny coastal town, using photography to make the place feel worth discovering.",
  },
  {
    number: "08",
    principle: "Navigation that feels effortless",
    question: "Can a visitor find what they came for without thinking about the menu?",
    build: "A small online exhibition that makes it easy to explore artists, works, and the story behind them.",
  },
  {
    number: "09",
    principle: "Interactions that reward curiosity",
    question: "What makes a website feel alive without distracting from its purpose?",
    build: "A choose-your-own-weekend guide with interactions that help visitors find the plan that fits them.",
  },
  {
    number: "10",
    principle: "A beautiful experience on every screen",
    question: "What changes when the design has to work on a phone, too?",
    build: "A pop-up market site with a clear mobile layout, readable contrast, and tap-friendly details.",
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
  "Base44 × Michelle — What Makes a Website Beautiful?",
)}&body=${encodeURIComponent(
  "Hi team, Michelle, and Mona,\n\nI’d love to talk about a 10-post Base44 series exploring what makes a website beautiful, with a new site built for each design principle.\n\nWhat would be the best next step?\n\nBest,",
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

      <section className="relative min-h-[calc(100vh-4rem)] bg-black px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-6xl flex-col justify-start">
          <div className="relative mx-auto flex max-w-5xl flex-1 flex-col items-center justify-start pb-28 pt-16 text-center sm:pt-20 lg:pt-24">
            <Image
              src="/begin/chalk-heart.png"
              alt=""
              width={220}
              height={220}
              aria-hidden="true"
              className="absolute right-2 top-20 h-16 w-16 rotate-12 opacity-55 sm:-right-8 sm:top-14 sm:h-24 sm:w-24 lg:-right-12 lg:h-28 lg:w-28"
            />
            <p className="mb-7 text-sm font-bold uppercase tracking-[0.2em] text-white/55">
              A creator education series · Base44 × Michelle Lawson
            </p>
            <h1
              className={`${mouseMemoirs.className} relative max-w-5xl text-6xl font-normal leading-[0.95] sm:text-8xl lg:text-9xl`}
            >
              What makes a website beautiful?
            </h1>
            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/76 sm:text-2xl sm:leading-9">
              I want to find out by making ten of them. Each post explores one
              design choice, then builds a real website in Base44 that makes
              the idea visible.
            </p>
            <p
              className={`${mouseMemoirs.className} mt-8 max-w-4xl text-3xl leading-tight text-white sm:text-5xl`}
            >
              Ten posts. Ten sites. A new way to see the web.
            </p>
            <a
              href="#series"
              className="mt-12 inline-flex min-h-14 items-center justify-center rounded-full border border-white/40 px-7 py-3 text-lg font-semibold text-white transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
          className="absolute bottom-4 left-1/2 h-28 w-28 -translate-x-1/2 animate-[begin-arrow-bounce_1.7s_ease-in-out_infinite] opacity-85 sm:bottom-6 sm:h-40 sm:w-40"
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
                I teach people how to make technology feel approachable and
                useful. This series brings that same energy to design: instead
                of only talking about what makes a website beautiful, we make
                one and let people explore it.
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
              , and{" "}
              <a
                href="https://www.youtube.com/@michellescomputer"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                YouTube Shorts
              </a>
              .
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
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {episodes.map((episode) => (
              <article
                key={episode.number}
                className="relative flex min-h-[21rem] flex-col border border-white/25 p-6 sm:p-7"
              >
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/48">
                  Post {episode.number} · The design choice
                </p>
                <h3
                  className={`${mouseMemoirs.className} mt-5 text-4xl leading-[0.98] text-white sm:text-5xl`}
                >
                  {episode.principle}
                </h3>
                <p className="mt-4 text-base font-semibold leading-7 text-white/84">
                  “{episode.question}”
                </p>
                <div className="mt-auto border-t border-white/20 pt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/48">
                    The Base44 build
                  </p>
                  <p className="mt-2 text-base leading-7 text-white/68">
                    {episode.build}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p
            className={`${mouseMemoirs.className} mt-14 max-w-5xl text-4xl leading-tight text-white sm:text-6xl`}
          >
            A design lesson people can see, click, and remember.
          </p>
        </div>
      </section>

      <section className="bg-black px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 border-y border-white/25 py-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:py-16">
          <div className="space-y-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/52">
              Why this works for Base44
            </p>
            <ChalkHeading>Make the builder part of the story.</ChalkHeading>
          </div>
          <div className="space-y-8 text-xl leading-8 text-white/72 sm:text-2xl sm:leading-9">
            <p>
              A beautiful website is a result people can experience. In every
              post, viewers see a design principle, watch me put it into
              practice with Base44, then get a finished site to explore.
            </p>
            <p>
              That gives Base44 ten useful demonstrations inside a series
              people would watch for the ideas alone. Each build shows a
              different creative direction and gives viewers a starting point
              for making their own.
            </p>
            <ul className="space-y-4 border-l-2 border-white/50 pl-6 text-lg leading-8 text-white/78 sm:text-xl">
              <li>10 short-form educational posts</li>
              <li>10 original websites built with Base44</li>
              <li>A distinct design principle and hook for every episode</li>
              <li>One connected series across Instagram, TikTok, and YouTube Shorts</li>
            </ul>
          </div>
        </div>
      </section>

      <section
        id="why-michelle"
        className="scroll-mt-20 bg-black px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="space-y-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/52">
              Why me
            </p>
            <ChalkHeading>I make tech feel possible.</ChalkHeading>
          </div>
          <div className="space-y-7 text-xl leading-8 text-white/72 sm:text-2xl sm:leading-9">
            <p>
              My audience follows me to learn how technology works and what
              they can make with it. I know how to turn a big idea into a
              practical, entertaining lesson—and this series gives them a
              reason to try Base44 themselves.
            </p>
            <p>
              The goal isn’t to declare one style beautiful. It’s to show how
              different choices create different feelings, and help people
              trust their own taste enough to build something.
            </p>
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
