"use client";

import React from "react";
import Link from "next/link";
import { FaChevronDown, FaDownload } from "react-icons/fa";
import { scrollToHash } from "@/lib/scroll";
import useReducedMotionAfterHydration from "@/lib/useReducedMotionAfterHydration";
import { CV_FILENAME, CV_URL } from "@/lib/contact";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiDocker,
  SiGit,
  SiPython,
  SiPostgresql,
  SiRedux,
  SiGraphql,
} from "react-icons/si";
import ScrambleText from "./ScrambleText";
import Container from "./Container";
import HeroDrum from "@/components/HeroDrum";

const techStack = [
  { icon: SiReact, name: "React" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiJavascript, name: "JavaScript" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiExpress, name: "Express" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: SiPostgresql, name: "PostgreSQL" },
  { icon: SiTailwindcss, name: "Tailwind CSS" },
  { icon: SiDocker, name: "Docker" },
  { icon: SiGit, name: "Git" },
  { icon: SiPython, name: "Python" },
  { icon: SiRedux, name: "Redux" },
  { icon: SiGraphql, name: "GraphQL" },
];

// Same location as contact.json in the Contact section.
const LOCATION = "Tallinn, Estonia";

/** One copy of the marquee row; the loop's second copy is hidden from assistive tech. */
const TechList = ({ duplicate = false }: { duplicate?: boolean }) => (
  <ul
    aria-hidden={duplicate || undefined}
    className="flex shrink-0 gap-8 py-1 pr-8"
  >
    {techStack.map((tech) => (
      <li
        key={tech.name}
        className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--gold)]"
      >
        <tech.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="text-sm font-medium">{tech.name}</span>
      </li>
    ))}
  </ul>
);

const TechMarquee = ({ reducedMotion }: { reducedMotion: boolean }) => {
  if (reducedMotion) {
    return (
      <div className="hero-marquee-wrap">
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {techStack.map((tech) => (
            <li
              key={tech.name}
              className="flex items-center gap-2 text-[var(--text-muted)]"
            >
              <tech.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="text-sm font-medium">{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="hero-marquee-wrap">
      <div>
        {/* Focusable so keyboard users can pause it (hover pauses it too).
            The fade mask sits on an inner element so the focus ring isn't
            masked away. */}
        <div
          tabIndex={0}
          role="group"
          aria-label="Tech stack"
          className="hero-marquee focus-ring rounded-[var(--radius-sm)]"
        >
          <div className="marquee-fade relative overflow-hidden">
            <div className="hero-marquee-track flex w-max">
              <TechList />
              <TechList duplicate />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export function Hero() {
  const reducedMotion = useReducedMotionAfterHydration();

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="section section--flush hero"
    >
      <Container className="hero-shell relative">
        <div className="hero-main">
          {/* Soft dark wash behind the text so grid lines don't cut through it. */}
          <div
            aria-hidden="true"
            className="hero-dim pointer-events-none absolute -inset-x-16 -inset-y-12 -z-10"
          />

          {/* A status, not a control. */}
          <div className="hero-enter mb-6 flex justify-center">
            <span className="cta-chip inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-mono text-[13px] text-[var(--text-primary)]">
              <span
                className="relative flex h-2 w-2 shrink-0"
                aria-hidden="true"
              >
                <span className="cta-dot-pulse" />
                <span className="relative h-2 w-2 rounded-full bg-[var(--gold)]" />
              </span>
              Open to opportunities
              <span aria-hidden="true" className="text-[var(--text-muted)]">
                ·
              </span>
              <span className="sr-only">, </span>
              <span className="text-[var(--text-muted)]">{LOCATION}</span>
            </span>
          </div>

          {/* The visible name is gone, so the h1 stays for the outline and
              assistive tech; the portrait drum sits right after it. */}
          <h1 id="home-heading" className="sr-only">
            Kabiru Shaibu
          </h1>

          {/* The slot keeps the old photo stack's footprint (see .hero-drum-slot),
              and is the zone the grid spotlight stays out of, as the stack was.
              The drum's dots/caption row is off and its min-height released so
              it adds nothing beyond the portrait square. */}
          <div
            className="hero-drum-slot hero-enter"
            style={{ animationDelay: "70ms" }}
            data-no-spotlight=""
          >
            <HeroDrum
              className="min-h-0!"
              showDots={false}
              showCaption={false}
              images={[
                {
                  src: "/kabiru1.jpg",
                  alt: "Kabiru Shaibu in a white cap and navy bomber jacket, smiling with a hand at his chin, seated at an outdoor table with a glass of red wine and a phone in front of a polished steel wall",
                },
                {
                  src: "/kabiru2.jpg",
                  alt: "Close-up of Kabiru Shaibu in black-framed glasses and a white shirt with a small blue pattern, in front of a colorful abstract painting",
                },
                {
                  src: "/kabiru1.jpg",
                  alt: "Kabiru Shaibu in a white cap and navy bomber jacket, smiling with a hand at his chin, seated at an outdoor table with a glass of red wine and a phone in front of a polished steel wall",
                },
                {
                  src: "/kabiru.webp",
                  alt: "Front-facing portrait of Kabiru Shaibu, bearded, wearing a black cap with a gold crown and skull emblem and a black hoodie, against a dark blue backdrop",
                },
                {
                  src: "/kabiru2.jpg",
                  alt: "Close-up of Kabiru Shaibu in black-framed glasses and a white shirt with a small blue pattern, in front of a colorful abstract painting",
                },
                {
                  src: "/kabiru.webp",
                  alt: "Front-facing portrait of Kabiru Shaibu, bearded, wearing a black cap with a gold crown and skull emblem and a black hoodie, against a dark blue backdrop",
                },
              ]}
              size={214}
              spread={60}
              radius={260}
              perspective={1150}
              blur={2.4}
              dim={0.45}
              gain={0.85}
              stiffness={170}
            />
          </div>

          <p
            className="slide-in mx-auto max-w-2xl text-base leading-snug font-medium text-[var(--text-primary)] md:text-xl md:leading-snug"
            style={{ animationDelay: "140ms" }}
          >
            Frontend-focused Full-Stack Product Engineer. I design and ship
            accessible SaaS and Web3 products with production quality and scale
            in mind.
          </p>

          <p
            className="slide-in mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] md:text-[0.95rem]"
            style={{ animationDelay: "210ms" }}
          >
            Specializing in TypeScript, React, Next.js, Node.js, Python,
            Supabase and Solana — owning the path from product idea to reliable
            release.
          </p>

          <div
            className="hero-enter mt-7 flex flex-wrap items-center justify-center gap-3 md:mt-8 md:gap-4"
            style={{ animationDelay: "280ms" }}
          >
            <Link href="/portfolio" className="focus-ring btn-secondary">
              <ScrambleText text="View Projects" />
            </Link>
            <a
              href={CV_URL}
              download={CV_FILENAME}
              aria-label="Download Kabiru Shaibu CV PDF"
              className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] px-3 text-xs font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase underline-offset-4 transition-colors hover:text-[var(--gold)] hover:underline"
            >
              <FaDownload className="h-3.5 w-3.5" aria-hidden="true" />
              <ScrambleText text="Download CV" />
            </a>
          </div>
        </div>

        <TechMarquee reducedMotion={reducedMotion} />

        <button
          type="button"
          data-scroll-cue
          onClick={() => scrollToHash("about")}
          aria-label="Scroll to the About section"
          className="hero-cue focus-ring absolute left-1/2 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:text-[var(--gold)] "
        >
          <FaChevronDown className="hero-cue-icon h-4 w-4" aria-hidden="true" />
        </button>
      </Container>
    </section>
  );
}
