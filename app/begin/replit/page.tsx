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
    title: "Can I build you an app? | Replit × Michelle Lawson",
    description:
      "Michelle Lawson builds apps in Replit for people in her community, then hands each app to the person who inspired it.",
    path: "/begin/replit",
    images: ["/begin/replit-share.png"],
  }),
  robots: { index: false, follow: false },
};

const sections = [
  { id: "introduction", label: "Introduction" },
  { id: "idea", label: "The idea" },
  { id: "series", label: "Five episodes" },
  { id: "replit", label: "Why Replit" },
  { id: "why-michelle", label: "Why Michelle?" },
  { id: "lets-talk", label: "Let’s talk" },
];

const episodes = [
  {
    number: "01",
    title: "The group chat that never makes plans",
    question: "How many times have you said “we should hang out” and actually picked a date?",
    build: "I’ll start with my own friends. Everyone taps the evenings they’re free and sets a budget. The app picks the night that works for the most people. We’ll see if we actually get to jazz.",
  },
  {
    number: "02",
    title: "The baker with orders in five different DMs",
    question: "Can you tell me how many cupcakes you need to bake this Saturday without opening Instagram?",
    build: "I’ll build a tiny order page for a home baker. One view adds up every flavor by the dozen. Another shows which boxes need to be ready for each pickup. The baker gets to decide what’s missing before the weekend rush.",
  },
  {
    number: "03",
    title: "The student with 83 saved tutorials",
    question: "If you had 20 minutes right now, which one would you start?",
    build: "We’ll turn a student’s saved links into a course around one project they want to finish. They’ll choose how much time they have and get one lesson plus a small thing to make with it.",
  },
  {
    number: "04",
    title: "The closet full of nothing to wear",
    question: "What would you wear if you had to style the one thing you never take off the hanger?",
    build: "A viewer picks the piece. We’ll build a dressing room where they can mix photos of their own clothes, save three outfits and send a vote to their friends. They’ll wear the winner.",
  },
  {
    number: "05",
    title: "The family recipe nobody wrote down",
    question: "How much ginger is “you’ll know when it smells right”?",
    build: "We’ll turn a family cooking lesson into a recipe you can follow by sight and sound. Tap a step to hear the cook explain it or see what the pot should look like. Then someone else in the family tries to make dinner with the app.",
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
  "Replit × Michelle — Can I build you an app?",
)}&body=${encodeURIComponent(
  "Hi team, Michelle, and Mona,\n\nI’d love to talk about the five-part series, Can I build you an app?\n\nWhat would be the best next step?\n\nBest,",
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
              Can I build you an app?
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-7 text-white/76 sm:mt-7 sm:text-2xl sm:leading-9">
              Tell me one thing you wish you had an app for. I’ll build it in Replit, hand it to you, and film what happens when you try it.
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
            <ChalkHeading>What’s the last thing you made a spreadsheet for?</ChalkHeading>
            <div className="max-w-4xl space-y-6 text-xl leading-8 text-white/75 sm:text-2xl sm:leading-9">
              <p>That’s the question I’d ask my audience. I want to see the color-coded tabs, the notes app lists, the group chats with six pinned messages. People have already figured out what they need their software to do.</p>
              <p>In each episode, we’ll take one of those workarounds and turn it into an app together. I’ll show viewers what I ask Replit Agent to build, where the first version falls short, and what we change after someone uses it.</p>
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
            <ChalkHeading>Five apps for five people.</ChalkHeading>
            <p className="max-w-3xl text-xl leading-8 text-white/75 sm:text-2xl sm:leading-9">
              I’ll kick things off with my own group chat and invite viewers to pitch the next four projects in the comments.
            </p>
            <p className="max-w-3xl text-lg leading-7 text-white/75">
              These are examples of where the series could go. The final lineup will depend on what people send in.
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
        <ChalkHeading>What would you change?</ChalkHeading>
        <div className="max-w-3xl space-y-6 text-xl leading-8 text-white/75 sm:text-2xl sm:leading-9">
          <p>Imagine the baker opens the app and sees 48 cupcakes due Saturday. She needs to know how many to frost by 9 a.m. That’s the part I want people to see. We’ll put her request into Replit Agent and watch her try the new pickup schedule.</p>
          <p>Each of the five short videos will link to a working app and a public Replit project with sample data. Viewers can remix it, change one thing for themselves, and share their version. I’ll open the next episode with a favorite remix.</p>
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
                I make new concepts useful to my audience by connecting them to
                ideas they are already familiar with.
              </p>
              <p>
                I&apos;ve been tutoring for years, long before I started
                teaching online. That experience taught me how to break down
                complex ideas and find the explanation that makes them click. I
                bring the same approach to every video, using fun analogies and
                practical use cases to make computer science and AI accessible
                to anyone.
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
                    I want people to feel that same freedom to make software as personal as they like.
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
            Let’s build the first one.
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
