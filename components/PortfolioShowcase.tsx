"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { getFeaturedProjects, projects, type Project } from "./data/projectData";
import SectionHeading from "./SectionHeading";
import Container from "./Container";
import Connector, { StackedConnector } from "./Connector";
import { CodeWindow, HostPill, useReveal } from "./CodeWindow";
import ChipTabs, { chipPanelId, chipTabId } from "./ChipTabs";

const SHOWCASE_COUNT = 4;

/** Featured projects in their curated order, topped up from the rest of the data. */
const showcaseProjects = (): Project[] => {
  const featured = getFeaturedProjects();
  const rest = projects.filter((project) => !featured.includes(project));
  return [...featured, ...rest].slice(0, SHOWCASE_COUNT);
};

/** Same type scale and clamp as the /portfolio cards. */
function Details({ project }: { project: Project }) {
  return (
    <>
      <h3 className="font-display text-[clamp(18px,1.3vw,22px)] leading-none text-[var(--text-primary)]">
        {project.title}
      </h3>
      <p className="line-clamp-2 font-sans text-[13px] leading-[1.45] text-[var(--text-muted)]">
        {project.description}
      </p>
      <ul aria-label="Tech stack" className="flex flex-wrap gap-[5px]">
        {project.tags.map((tag) => (
          <li key={tag} className="project-chip">
            {tag}
          </li>
        ))}
      </ul>
    </>
  );
}

/** Teaser link to the full grid. */
function ViewAll() {
  return (
    <Link
      href="/portfolio"
      className="focus-ring hit-target inline-flex items-center gap-1.5 font-mono text-[13px] text-[var(--cream-70)] transition-colors duration-200 hover:text-[var(--gold-400)]"
    >
      View all {projects.length} projects
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        width="11"
        height="11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 8.5l5-5M4 3.5h4.5V8" />
      </svg>
    </Link>
  );
}

/*
 * Laid out like AI Engineering: heading and paragraph on the left, a primary
 * window on the right with the chip tabs in its title bar, and a second window
 * that overlaps it (elbow connector). Below lg the order is the same as there:
 * heading, primary window, second window.
 */
export default function HomePortfolioShowcase() {
  const items = showcaseProjects();
  const [activeIndex, setActiveIndex] = useState(0);
  const [tickX, setTickX] = useState<number | null>(null);
  const tablistId = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const reveal = useReveal();
  const active = items[activeIndex];

  // The vertical connector above the primary window follows the active chip.
  useEffect(() => {
    const place = () => {
      const stage = stageRef.current;
      const chip = document.getElementById(chipTabId(tablistId, activeIndex));
      if (!stage || !chip) return;
      // Measured on screen, so the window's tilt is included.
      const c = chip.getBoundingClientRect();
      const s = stage.getBoundingClientRect();
      setTickX(c.left + c.width / 2 - s.left - 4);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeIndex, tablistId]);

  return (
    <section
      id="projects"
      aria-labelledby="portfolio-heading"
      className="section section--alt"
    >
      <SectionHeading
        text="Portfolio"
        headingId="portfolio-heading"
      />
      <Container className="section-body">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-x-[var(--gap)]">
          {/* Top-aligned, a little below the panel's top edge. */}
          <motion.div {...reveal(0)}>
            <p className="display-lede">
              <span className="block text-[var(--gold)]">
                Real product problems,
              </span>
              <span className="relative block text-[var(--text-primary)]">
                production architecture.
                {/* Headline → primary window, centred on the white line's first
                    row; ends ~14px inside the box because the tilt pulls the
                    window's visible left edge inward. */}
                <Connector
                  variant="horizontal"
                  length={40}
                  className="absolute top-[var(--lede-row-center)] left-full -translate-y-1/2"
                />
              </span>
            </p>
            <p className="body-copy mt-3 max-w-md">
              Flagship work across Web3 loyalty systems, prediction markets and
              marketplace products.
            </p>
          </motion.div>

          <StackedConnector />

          <div className="lg:pb-6">
            <motion.div
              ref={stageRef}
              className="code-window-stage relative"
              {...reveal(0.1)}
            >
              {/* Follows the active chip. */}
              {tickX !== null && (
                <Connector
                  variant="vertical"
                  length={32}
                  className="absolute bottom-full transition-[left] duration-150"
                  style={{ left: tickX }}
                />
              )}

              <CodeWindow
                dots={false}
                title={
                  <ChipTabs
                    label="Featured projects"
                    idPrefix={tablistId}
                    tabs={items.map((project) => project.title)}
                    activeIndex={activeIndex}
                    onSelect={setActiveIndex}
                  />
                }
                className="code-window--tilted ai-window--primary"
              >
                <div className="space-y-3">
                  {/* Panes share one grid cell, so the body is always as tall
                      as the longest project and never resizes between tabs. */}
                  <div className="code-panes">
                    {items.map((project, index) => (
                      <div
                        key={project.title}
                        id={chipPanelId(tablistId, index)}
                        role="tabpanel"
                        aria-labelledby={chipTabId(tablistId, index)}
                        data-active={index === activeIndex}
                        aria-hidden={index !== activeIndex}
                        className="code-pane flex flex-col gap-2"
                      >
                        <Details project={project} />
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[var(--line)] pt-3">
                    <ViewAll />
                  </div>
                </div>
              </CodeWindow>
            </motion.div>

            <StackedConnector stagger={1} />

            <motion.div
              className="code-window-stage relative lg:-mt-3 lg:-ml-8 lg:w-[86%]"
              {...reveal(0.2)}
            >
              {/* Primary window → preview window (elbow off the right edge) */}
              <Connector
                variant="elbow-right"
                stagger={1}
                className="absolute top-3 left-full"
              />

              <CodeWindow
                title={
                  <>
                    {/* The card link: the address is the real link and its
                        ::after covers the whole window (.project-link). */}
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link flex min-w-0"
                    >
                      <HostPill url={active.liveUrl} />
                      <span className="sr-only">
                        {" "}
                        {active.title} live site (opens in a new tab)
                      </span>
                    </a>
                    {active.githubUrl && (
                      <a
                        href={active.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${active.title} source on GitHub (opens in a new tab)`}
                        className="project-source focus-ring hit-target"
                      >
                        <FaGithub className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </>
                }
                className="code-window--tilted ai-window--secondary showcase-preview"
              >
                <div className="code-panes">
                  {items.map((project, index) => (
                    <div
                      key={project.title}
                      data-active={index === activeIndex}
                      aria-hidden={index !== activeIndex}
                      className="code-pane"
                    >
                      <div className="relative aspect-[16/10] max-h-[420px] w-full overflow-hidden bg-[var(--ink-900)]">
                        <Image
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          fill
                          loading={index === 0 ? "eager" : "lazy"}
                          sizes="(min-width: 1280px) 575px, (min-width: 1024px) 50vw, (min-width: 768px) calc(100vw - 120px), calc(100vw - 80px)"
                          className="object-cover object-top"
                        />
                        <span aria-hidden="true" className="project-arrow">
                          <svg
                            viewBox="0 0 12 12"
                            width="12"
                            height="12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M3.5 8.5l5-5M4 3.5h4.5V8" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CodeWindow>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
