import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { Mouse_Memoirs } from "next/font/google";
import { ChalkTrail } from "../cursor/chalk-trail";
import { ProposalSectionNav } from "../cursor/proposal-section-nav";
import { PlayableReelCard } from "../cursor/playable-reel-card";
import { WhyMichelleStepRail } from "../base44/why-michelle-step-rail";
import { featuredReelSections, type FeaturedReel } from "../cursor/reels";
import { buildPageMetadata } from "@/lib/seo";

const mouseMemoirs = Mouse_Memoirs({
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Computer Science 101 with Replit | Michelle Lawson",
    description:
      "Learn to think like a computer scientist from scratch with Michelle Lawson. Ten Replit projects, from a literal sandwich maker to your first original app.",
    path: "/begin/replit",
    images: ["/begin/replit-cs101.png"],
  }),
  robots: { index: false, follow: false },
};

const sections = [
  { id: "introduction", label: "Introduction" },
  { id: "idea", label: "The idea" },
  { id: "series", label: "Ten lessons" },
  { id: "replit", label: "Why Replit" },
  { id: "why-michelle", label: "Why Michelle?" },
  { id: "lets-talk", label: "Let’s talk" },
];

const episodes = [
  {
    number: "01",
    title: "Computational thinking",
    question: "Can you teach a computer how to make a sandwich?",
    build: "We’ll build a very literal sandwich maker. Tell it to put peanut butter on the bread and it might put the entire jar on top. We’ll break the task into steps until the instructions work.",
  },
  {
    number: "02",
    title: "Variables and logic",
    question: "How does a quiz decide which fictional character you are?",
    build: "We’ll build a personality quiz and keep the scores visible as we play. When two characters tie, viewers get to write the rule that decides who wins.",
  },
  {
    number: "03",
    title: "Loops and recursion",
    question: "How do you draw a whole forest with instructions for one branch?",
    build: "We’ll use a loop to plant a row of trees. Then we’ll make each branch grow two smaller branches and decide when to stop. Change the angle and see what grows.",
  },
  {
    number: "04",
    title: "Algorithms",
    question: "Can two people be a perfect match if they disagree about everything except one thing?",
    build: "We’ll build a dating app with fictional profiles. First we’ll count shared interests. Then we’ll give one answer more weight and see who gets a different match.",
  },
  {
    number: "05",
    title: "Data structures",
    question: "How does a library find a book without checking every shelf?",
    build: "We’ll build a search engine for my bookshelf. We’ll count how many titles it checks, then build an index linking each word to the books that contain it.",
  },
  {
    number: "06",
    title: "Probability and simulation",
    question: "Could the exact same post go viral one day and flop the next?",
    build: "We’ll build a tiny social network and release the same post a hundred times. We’ll keep the sharing odds fixed and watch how much the audience changes by chance.",
  },
  {
    number: "07",
    title: "APIs",
    question: "How does an app know it’s raining in Accra?",
    build: "We’ll build a morning newspaper with weather from Accra and San Francisco. We’ll trace one request from the city we choose to the forecast that appears on the page.",
  },
  {
    number: "08",
    title: "Databases",
    question: "Where does a message go when you close the app?",
    build: "We’ll make a digital time capsule. Save a letter with an opening date, close the tab, then come back and see how the app finds your letter and decides when to reveal it.",
  },
  {
    number: "09",
    title: "Machine learning",
    question: "How many songs do you have to rate before a computer gets your taste?",
    build: "We’ll train a simple music recommender on ratings for a small collection of tracks. We’ll save a few ratings to see how well it predicts them, then investigate its worst guess.",
  },
  {
    number: "10",
    title: "Software engineering",
    question: "How do you know your app is ready for someone else to use?",
    build: "Viewers will take an idea of their own from a sketch to a published Replit app. We’ll define what it should do, test the cases most likely to break it and watch a friend try it without instructions.",
  },
];

const lovableBuildReel: FeaturedReel = {
  title: "Three web apps in three days with Lovable",
  instagramUrl: "https://www.instagram.com/reel/DIbRSBFAjwm/",
  videoSrc: "/begin/reels/three-web-apps-three-days-lovable.mp4",
  posterSrc: "/begin/reels/posters/three-web-apps-three-days-lovable.jpg",
  views: "100K",
  likes: "2K",
  saves: "500",
};

const properVibeCodingReel: FeaturedReel = {
  title: "The proper way to vibe code",
  instagramUrl: "https://www.instagram.com/reel/DTr_XbnDNYR/",
  videoSrc: "/begin/reels/proper-way-to-vibe-code.mp4",
  posterSrc: "/begin/reels/posters/proper-way-to-vibe-code.jpg",
  views: "250K",
  likes: "17.5K",
  saves: "8.9K",
};

const cursorBuildProofReels = [
  lovableBuildReel,
  featuredReelSections[2].reels[0],
  properVibeCodingReel,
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

const contactHref = `mailto:team@michellescomputer.com?cc=michelle@michellescomputer.com&bcc=mona@michellescomputer.com&subject=${encodeURIComponent(
  "Computer Science 101 with Replit × Michelle Lawson",
)}&body=${encodeURIComponent(
  "Hi team, Michelle, and Mona,\n\nI’d love to talk about the ten-part series Computer Science 101 with Replit.\n\nWhat would be the best next step?\n\nBest,",
)}`;

function ReelProofRow({ reels }: { reels: FeaturedReel[] }) {
  return (
    <div className="begin-mobile-carousel grid gap-5 pt-3 sm:grid-cols-3" role="region" aria-label="Featured videos" tabIndex={0}>
      {reels.map((reel) => (
        <div key={reel.title} className="begin-mobile-carousel-card group relative aspect-[9/16] w-full overflow-hidden rounded-[1.35rem] bg-zinc-950">
          <PlayableReelCard reel={reel} />
        </div>
      ))}
    </div>
  );
}

const chalkNumerals: Record<number, string> = {
  5: "M39 20 Q31 19 25 21 L23 31 Q30 27 36 31 C46 39 32 51 23 43",
  6: "M38 19 Q25 24 24 37 C23 52 42 46 39 36 Q37 28 25 34",
  7: "M22 22 Q30 20 41 21 Q34 32 29 46",
  8: "M31 32 C16 24 28 16 36 21 Q44 26 31 32 C13 41 30 52 38 43 Q44 37 31 32",
  9: "M39 30 C37 17 23 19 24 29 Q27 40 38 30 Q37 40 28 47",
  10: "M17 27 L23 21 L22 44 M39 21 C28 20 26 45 36 45 C47 45 50 21 39 21",
};

function EpisodeNumber({ number }: { number: number }) {
  const label = `Episode ${number}`;
  const size = "h-14 w-14 shrink-0 sm:h-16 sm:w-16";
  if (number <= 4) {
    return <Image src={`/begin/chalk-numbers/chalk-circled-${number}.png`} alt={label} width={64} height={64} className={size} />;
  }
  const texture = `chalk-grain-${number}`;
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={label} className={size}>
      <defs>
        <filter id={texture} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2" result="stroke" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3 0 0 0 -1" />
          <feComposite in="stroke" operator="in" />
        </filter>
      </defs>
      <g fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${texture})`}>
        <path d="M35 5 C18 3 5 16 5 33 C4 50 18 60 34 59 C50 58 59 46 59 30 C58 16 49 6 33 5" />
        <path d={chalkNumerals[number]} />
      </g>
    </svg>
  );
}

function ChalkHeading({ children }: { children: ReactNode }) {
  return (
    <h2
      className={`${mouseMemoirs.className} text-6xl leading-[0.95] text-white sm:text-7xl lg:text-8xl`}
    >
      {children}
    </h2>
  );
}

export default function ReplitProposalPage() {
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
          .begin-why-michelle-sticky .begin-codex-pet-lane {
            width: 100%;
            min-width: 0;
            flex: none;
          }

          @keyframes begin-why-michelle-story-focus {
            0%, 100% {
              opacity: 0.12;
              filter: blur(7px);
              transform: translateY(3rem) scale(0.975);
            }
            28%, 72% {
              opacity: 1;
              filter: blur(0);
              transform: translateY(0) scale(1);
            }
          }

          @keyframes begin-codex-travel {
            0% {
              left: 0;
              opacity: 0;
            }
            3%, 55% {
              opacity: 1;
            }
            58%, 90% {
              left: calc(100% - var(--mia-w));
              opacity: 1;
            }
            96% {
              left: calc(100% - var(--mia-w));
              opacity: 0;
            }
            100% {
              left: 0;
              opacity: 0;
            }
          }

          @keyframes begin-mia-loop {
            0%, 7% {
              background-position: 0 calc(var(--mia-h) * -1);
              transform: translateY(0);
            }
            8%, 14% {
              background-position: calc(var(--mia-w) * -1) calc(var(--mia-h) * -1);
            }
            15%, 21% {
              background-position: calc(var(--mia-w) * -2) calc(var(--mia-h) * -1);
            }
            22%, 28% {
              background-position: calc(var(--mia-w) * -3) calc(var(--mia-h) * -1);
            }
            29%, 35% {
              background-position: calc(var(--mia-w) * -4) calc(var(--mia-h) * -1);
            }
            36%, 42% {
              background-position: calc(var(--mia-w) * -5) calc(var(--mia-h) * -1);
            }
            43%, 49% {
              background-position: calc(var(--mia-w) * -6) calc(var(--mia-h) * -1);
            }
            50%, 57% {
              background-position: calc(var(--mia-w) * -7) calc(var(--mia-h) * -1);
            }
            58%, 63% {
              background-position: 0 calc(var(--mia-h) * -3);
            }
            64%, 69% {
              background-position: calc(var(--mia-w) * -1) calc(var(--mia-h) * -3);
            }
            70%, 75% {
              background-position: calc(var(--mia-w) * -2) calc(var(--mia-h) * -3);
            }
            76%, 80% {
              background-position: calc(var(--mia-w) * -3) calc(var(--mia-h) * -3);
            }
            81%, 84% {
              background-position: 0 calc(var(--mia-h) * -4);
              transform: translateY(0);
            }
            85%, 87% {
              background-position: calc(var(--mia-w) * -1) calc(var(--mia-h) * -4);
              transform: translateY(-0.45rem);
            }
            88%, 90% {
              background-position: calc(var(--mia-w) * -2) calc(var(--mia-h) * -4);
              transform: translateY(-0.8rem);
            }
            91%, 93% {
              background-position: calc(var(--mia-w) * -3) calc(var(--mia-h) * -4);
              transform: translateY(-0.35rem);
            }
            94%, 100% {
              background-position: calc(var(--mia-w) * -6) 0;
              transform: translateY(0);
            }
          }

          @keyframes begin-codex-hover-emote {
            0%, 100% {
              background-position: 0 calc(var(--mia-h) * -3);
              transform: translateY(0);
            }
            20% {
              background-position: calc(var(--mia-w) * -1) calc(var(--mia-h) * -3);
            }
            40% {
              background-position: calc(var(--mia-w) * -2) calc(var(--mia-h) * -3);
              transform: translateY(-0.15rem);
            }
            60% {
              background-position: calc(var(--mia-w) * -3) calc(var(--mia-h) * -3);
            }
            80% {
              background-position: calc(var(--mia-w) * -4) calc(var(--mia-h) * -3);
              transform: translateY(0);
            }
          }

          .begin-codex-pet-lane {
            --mia-w: clamp(5rem, 8vw, 6.75rem);
            --mia-h: calc(var(--mia-w) * 1.083333);
            position: relative;
            min-width: 12rem;
            height: calc(var(--mia-h) + 0.8rem);
            flex: 1 1 16rem;
            overflow: hidden;
          }

          .begin-codex-pet-traveler {
            position: absolute;
            bottom: 0;
            left: 0;
            width: var(--mia-w);
            height: var(--mia-h);
            animation: begin-codex-travel 9s linear infinite;
          }

          .begin-mia-sprite {
            width: var(--mia-w);
            height: var(--mia-h);
            background-image: url('/begin/codex-default-spritesheet.webp');
            background-repeat: no-repeat;
            background-size: calc(var(--mia-w) * 8) calc(var(--mia-h) * 11);
            background-position: calc(var(--mia-w) * -6) 0;
            image-rendering: auto;
            filter: drop-shadow(0 0 18px rgba(255,255,255,0.16));
            animation: begin-mia-loop 9s steps(1, end) infinite;
          }

          .begin-mia-sprite-michelle {
            background-image: url('/begin/mia-spritesheet.webp');
          }

          .begin-codex-pet-lane:hover .begin-codex-pet-traveler {
            animation-play-state: paused;
          }

          .begin-codex-pet-lane:hover .begin-mia-sprite {
            animation: begin-codex-hover-emote 1.25s steps(1, end) infinite;
          }

          @media (min-width: 1024px) and (prefers-reduced-motion: no-preference) {
            @supports (animation-timeline: view()) {
            .begin-why-michelle-story {
              animation: begin-why-michelle-story-focus linear both;
              animation-timeline: view();
              animation-range: entry 0% exit 100%;
            }
            }
          }
          @media (max-width: 639px) {
            .begin-mobile-carousel,
            .begin-mobile-comment-carousel {
              display: flex;
              width: auto;
              margin-right: -1.5rem;
              padding-right: 1.5rem;
              overflow-x: auto;
              overflow-y: hidden;
              overscroll-behavior-inline: contain;
              scroll-snap-type: x mandatory;
              scrollbar-width: none;
              -webkit-overflow-scrolling: touch;
            }

            .begin-mobile-carousel::-webkit-scrollbar,
            .begin-mobile-comment-carousel::-webkit-scrollbar {
              display: none;
            }

            .begin-mobile-carousel-card {
              width: min(76vw, 18rem) !important;
              min-width: min(76vw, 18rem);
              flex: 0 0 min(76vw, 18rem);
              scroll-snap-align: start;
            }

            .begin-mobile-swipe-cue {
              display: block;
              margin-top: 0.75rem;
            }

            .begin-mobile-comment-carousel > * {
              width: min(80vw, 20rem) !important;
              min-width: min(80vw, 20rem);
              flex: 0 0 min(80vw, 20rem);
              scroll-snap-align: start;
              align-self: flex-start;
            }

          }
          @media (prefers-reduced-motion: reduce) {
            .begin-mia-sprite,
            .begin-codex-pet-traveler {
              animation: none;
            }

            .begin-codex-pet-traveler {
              left: 0;
              opacity: 1;
            }

          }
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
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-white sm:text-sm">
              REPLIT × MICHELLE LAWSON
            </p>
            <h1
              className={`${mouseMemoirs.className} relative max-w-6xl text-[clamp(3.5rem,8vw,7.5rem)] font-normal leading-[0.92]`}
            >
              Computer Science 101 <span className="block">with Replit</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-7 text-white/76 sm:mt-7 sm:text-2xl sm:leading-9">
              Replit can write the code for you. That makes this the perfect time to learn how to think like a computer scientist.
            </p>
            <a
              href="#series"
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-2.5 text-base font-semibold text-white transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:mt-8 sm:min-h-14 sm:text-lg"
            >
              Explore the lessons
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

            <div className="grid gap-8 py-7 sm:grid-cols-3 sm:gap-5">
              <div>
                <Image
                  src="/begin/about-stats/300k.png"
                  alt="300K+"
                  width={363}
                  height={92}
                  className="h-14 w-auto max-w-full object-contain object-left sm:h-16 lg:h-20"
                />
                <p className="mt-1 text-base text-white/62">
                  followers across platforms
                </p>
              </div>
              <div>
                <Image
                  src="/begin/about-stats/millions.png"
                  alt="Millions"
                  width={1682}
                  height={430}
                  className="h-14 w-auto max-w-full object-contain object-left sm:h-16 lg:h-20"
                />
                <p className="mt-1 text-base text-white/62">of video views</p>
              </div>
              <div>
                <Image
                  src="/begin/about-stats/11-percent.png"
                  alt="11%"
                  width={1202}
                  height={673}
                  className="h-14 w-auto max-w-full object-contain object-left sm:h-16 lg:h-20"
                />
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
        id="idea"
        className="scroll-mt-20 bg-black px-6 py-24 sm:px-10 lg:px-16 lg:py-36"
      >
        <div className="mx-auto max-w-4xl">
          <div className="space-y-8">
            <ChalkHeading>If AI can write the code, what’s left to learn?</ChalkHeading>
            <div className="max-w-4xl space-y-6 text-xl leading-8 text-white/75 sm:text-2xl sm:leading-9">
              <p>Imagine you’ve just vibe coded your first app. It works, you’re excited, and then someone asks you how it works. Could you explain it?</p>
              <p>That’s a real worry for a lot of young people studying computer science or hoping to become engineers. They want to keep up with AI. They also want the confidence that comes from sitting with a problem long enough to figure it out for themselves.</p>
              <p>I used Replit in middle school and high school because I could open a browser and start coding without downloading anything. Now Replit can even write the code for me.</p>
              <p>That’s why I want to teach this series on Replit. When you spend less time trying to get the syntax right, you can spend more time thinking through the problem. And when the code runs, you can ask yourself, “Why did that work? What would happen if I changed this?” Then you can try it right there.</p>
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
            <ChalkHeading>Computer science from scratch.</ChalkHeading>
            <p className="max-w-3xl text-xl leading-8 text-white/75 sm:text-2xl sm:leading-9">
              Each of the ten short videos starts with a question. We’ll make a prediction, build a project in Replit and see where our thinking holds up.
            </p>
            <p className="max-w-3xl text-lg leading-7 text-white/75">
              Every lesson comes with a working Replit project and a challenge. Viewers can open their own copy, change a rule and see what happens. No coding experience required.
            </p>
          </div>

          <div className="mt-16">
            {episodes.map((episode) => (
              <article
                key={episode.number}
                className="grid gap-6 py-9 sm:py-11 lg:grid-cols-[5rem_minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10 lg:py-12"
              >
                <EpisodeNumber number={Number(episode.number)} />
                <div className="space-y-4">
                  <h3 className={`${mouseMemoirs.className} text-4xl leading-[0.98] text-white sm:text-5xl`}>
                    {episode.title}
                  </h3>
                  <p className="max-w-xl text-lg leading-7 text-white/78 sm:text-xl sm:leading-8">
                    {episode.question}
                  </p>
                </div>
                <div className="lg:self-center">
                  <p className="max-w-2xl text-lg leading-7 text-white/68 sm:text-xl sm:leading-8">
                    {episode.build}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      <section id="replit" className="mx-auto max-w-5xl scroll-mt-20 space-y-8 px-6 py-20 sm:px-10 lg:py-28">
        <ChalkHeading>What happens when you change one line?</ChalkHeading>
        <div className="max-w-3xl space-y-6 text-xl leading-8 text-white/75 sm:text-2xl sm:leading-9">
          <p>In the recursion lesson, I’ll ask Replit Agent to draw a tree where every branch splits into two. Then we’ll open the code in Replit and find the line that tells the branches when to stop.</p>
          <p>Before we change it, I’ll ask viewers to guess how many more branch tips we’ll get if we let the tree grow one level deeper. They can open the project, change that number and run it themselves. When they can explain why the number of tips doubled, they’ve learned something they can use the next time they build.</p>
        </div>
      </section>

          <div
            id="why-michelle"
            className="mx-auto w-[min(72rem,calc(100vw-3rem))] scroll-mt-20 py-16"
          >
            <div className="mb-14 flex flex-wrap items-end gap-5 sm:flex-nowrap sm:gap-7 lg:hidden">
              <h2
                className={`${mouseMemoirs.className} text-6xl font-normal leading-none tracking-tight text-white sm:text-8xl`}
              >
                Why Michelle?
              </h2>
              <div
                className="begin-codex-pet-lane"
                role="img"
                aria-label="Animated Michelle pet walking beside the Why Michelle heading"
              >
                <div className="begin-codex-pet-traveler" aria-hidden="true">
                  <div className="begin-mia-sprite begin-mia-sprite-michelle" />
                </div>
              </div>
            </div>

            <div className="grid items-start lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
              <aside className="begin-why-michelle-sticky sticky top-20 hidden h-[calc(100vh-5rem)] flex-col justify-center lg:flex">
                <h2
                  className={`${mouseMemoirs.className} text-7xl font-normal leading-none tracking-tight text-white`}
                >
                  Why Michelle?
                </h2>
                <div
                  className="begin-codex-pet-lane mt-5"
                  role="img"
                  aria-label="Animated Michelle pet walking beside the Why Michelle heading"
                >
                  <div className="begin-codex-pet-traveler" aria-hidden="true">
                    <div className="begin-mia-sprite begin-mia-sprite-michelle" />
                  </div>
                </div>
                <WhyMichelleStepRail />
              </aside>

              <div className="min-w-0 max-w-4xl space-y-14 text-xl leading-9 text-white/72 sm:space-y-20 lg:space-y-0">
            <div
              id="why-michelle-point-1"
              className="begin-why-michelle-story scroll-mt-24 space-y-7 lg:min-h-screen lg:py-20 lg:pr-4"
            >
              <div className="flex items-start gap-4 sm:items-center">
                <Image
                  src="/begin/chalk-numbers/chalk-circled-1.png"
                  alt="1"
                  width={512}
                  height={512}
                  className="mt-1 h-12 w-12 shrink-0 object-contain sm:mt-0 sm:h-14 sm:w-14 lg:hidden"
                />
                <h3
                  className={`${mouseMemoirs.className} text-[2rem] leading-none text-white sm:text-5xl`}
                >
                  I make complicated concepts simple
                </h3>
              </div>
              <p className="text-xl leading-8 text-white sm:text-2xl sm:leading-9">
                My audience knows how much I love computer science. Explaining linked lists, stacks and other data structures is how I started making content in the first place.
              </p>
              <p>
                I was tutoring long before I started teaching online. To explain a stack, I’d ask what happens when you hit undo three times. People already know which change disappears first. Now they have a name for the idea behind it.
              </p>
              <ReelProofRow reels={featuredReelSections[0].reels} />
              <div
                className="begin-mobile-comment-carousel grid items-start gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-3"
                role="region"
                aria-label="Audience comments. Swipe horizontally on mobile to see more."
                tabIndex={0}
              >
                {[
                  {
                    src: "/begin/comments/agentic-ai-understanding.png",
                    alt: "Audience comment praising the explanation of AI and agentic models",
                    width: 562,
                    height: 168,
                  },
                  {
                    src: "/begin/comments/best-video-on-topic.png",
                    alt: "Audience comment calling it one of the best videos on the topic",
                    width: 574,
                    height: 172,
                  },
                  {
                    src: "/begin/comments/vibe-code-explanation.png",
                    alt: "Audience comment praising the vibe coding explanation",
                    width: 558,
                    height: 164,
                  },
                  {
                    src: "/begin/comments/enlightening-video.png",
                    alt: "Audience comment describing the video as enlightening",
                    width: 568,
                    height: 128,
                  },
                  {
                    src: "/begin/comments/beginner-coding-request.png",
                    alt: "Audience comment asking for more beginner coding education",
                    width: 794,
                    height: 182,
                  },
                ].map((comment) => (
                  <Image
                    key={comment.src}
                    src={comment.src}
                    alt={comment.alt}
                    width={comment.width}
                    height={comment.height}
                    className="h-auto w-full"
                    sizes="(min-width: 1024px) 250px, (min-width: 768px) 390px, calc(100vw - 48px)"
                  />
                ))}
              </div>
            </div>

            <div
              id="why-michelle-point-2"
              className="begin-why-michelle-story scroll-mt-24 space-y-7 lg:min-h-screen lg:py-20 lg:pr-4"
            >
              <div className="flex items-start gap-4 sm:items-center">
                <Image
                  src="/begin/chalk-numbers/chalk-circled-2.png"
                  alt="2"
                  width={512}
                  height={512}
                  className="mt-1 h-12 w-12 shrink-0 object-contain sm:mt-0 sm:h-14 sm:w-14 lg:hidden"
                />
                <h3
                  className={`${mouseMemoirs.className} text-[2rem] leading-none text-white sm:text-5xl`}
                >
                  I keep it engaging for Gen Z
                </h3>
              </div>
              <p className="text-xl leading-8 text-white sm:text-2xl sm:leading-9">
                300K+ followers across platforms. Millions of video views. An
                11% Instagram engagement rate by reach.
              </p>
              <p className="text-xl leading-8 text-white sm:text-2xl sm:leading-9">
                The numbers speak for themselves. The idea that led me
                here is simple:
                <em>
                  people learn so much more when ideas are presented in a fun
                  and engaging way.
                </em>
              </p>
              <p>
                My audience loves the variety in my content, whether it&apos;s
                my challenge videos, inspiring stories, or tech news. Because I
                speak fluent Gen Z, I keep them captivated with memes, jokes,
                and nostalgic references. Basically, we&apos;re always having
                fun while we learn.
              </p>
              <ReelProofRow reels={featuredReelSections[1].reels} />
              <div
                className="begin-mobile-comment-carousel grid items-start gap-3 pt-2 sm:grid-cols-2"
                role="region"
                aria-label="Audience comments. Swipe horizontally on mobile to see more."
                tabIndex={0}
              >
                {[
                  {
                    src: "/begin/comments/positive-growth-impact.png",
                    alt: "Audience comment describing the positive impact of Michelle's content",
                    width: 812,
                    height: 128,
                  },
                  {
                    src: "/begin/comments/audience-trust-following.png",
                    alt: "Audience comment expressing trust and love for Michelle's content",
                    width: 872,
                    height: 148,
                  },
                ].map((comment) => (
                  <Image
                    key={comment.src}
                    src={comment.src}
                    alt={comment.alt}
                    width={comment.width}
                    height={comment.height}
                    className="h-auto w-full"
                    sizes="(min-width: 768px) 390px, calc(100vw - 48px)"
                  />
                ))}
              </div>
            </div>

            <div
              id="why-michelle-point-3"
              className="begin-why-michelle-story scroll-mt-24 space-y-7 lg:min-h-screen lg:py-20 lg:pr-4"
            >
              <div className="flex items-start gap-4 sm:items-center">
                <Image
                  src="/begin/chalk-numbers/chalk-circled-3.png"
                  alt="3"
                  width={512}
                  height={512}
                  className="mt-1 h-12 w-12 shrink-0 object-contain sm:mt-0 sm:h-14 sm:w-14 lg:hidden"
                />
                <h3
                  className={`${mouseMemoirs.className} text-[2rem] leading-none text-white sm:text-5xl`}
                >
                  I already teach people how to build with AI
                </h3>
              </div>
              <p>
                In my Lovable series, I built three web apps in three days. Each day gave viewers a new project to follow along with.
              </p>
              <p className="text-xl leading-8 text-white sm:text-2xl sm:leading-9">
                The Lovable reel reached 100K views and earned 500 saves. My tutorial on the proper way to vibe code earned 8.9K saves.
              </p>
              <ReelProofRow reels={cursorBuildProofReels} />
              
            </div>

                <aside id="why-michelle-point-4" className="space-y-6 scroll-mt-24 py-12" aria-labelledby="website-bonus">
                  <h3 id="website-bonus" className={`${mouseMemoirs.className} text-4xl leading-none text-white sm:text-5xl`}>
                    I already make websites my audience loves
                  </h3>
                  <p className="max-w-2xl text-xl leading-9 text-white/75 sm:text-2xl">
                    People in my audience often tell me how beautiful they think{" "}
                    <a href="https://michellescomputer.com" className="underline decoration-white/40 underline-offset-4">my website</a> is.
                    I built a desktop you can explore, right down to a working Paint app and Minesweeper.
                    Even a game of Minesweeper is a computer science lesson. How does clicking one square uncover a whole patch of empty space?
                  </p>
                <a href="https://michellescomputer.com" className="block overflow-hidden rounded-2xl focus-visible:ring-2 focus-visible:ring-white" aria-label="Explore Michelle’s Computer">
                    <img
                      src="/begin/michelles-computer-home.webp"
                      alt="Michelle’s Computer homepage with a denim desktop, welcome window, and illustrated envelope"
                      width={1200}
                      height={677}
                      loading="lazy"
                      className="h-auto w-full"
                    />
                  </a>
                </aside>

              </div>
            </div>
          </div>

      <section
        id="lets-talk"
        className="scroll-mt-20 bg-black px-6 pb-20 pt-12 sm:px-10 lg:px-16 lg:pb-28"
      >
        <div className="mx-auto max-w-6xl pt-12 text-center sm:pt-16">
          <p
            className={`${mouseMemoirs.className} text-6xl leading-none text-white sm:text-8xl`}
          >
            Let’s teach the next generation of computer scientists.
          </p>
          <div className="pt-8">
            <a
              href={contactHref}
              className="inline-flex min-h-20 w-full max-w-sm items-center justify-center rounded-full border border-white/65 px-10 py-5 text-2xl font-semibold text-white transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Email the Michelle’s Computer team about the Replit series"
            >
              Let’s talk about it
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
