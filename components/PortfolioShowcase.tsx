"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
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

/* Explorer geometry (lg), used to point the connector at the active chip:
   title bar ≈ 41px + body padding 20px, then 30px chips with 8px gaps. */
const ROW_OFFSET = 61;
const ROW_HEIGHT = 30;
const ROW_STEP = ROW_HEIGHT + 8;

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

export default function HomePortfolioShowcase() {
  const items = showcaseProjects();
  const [activeIndex, setActiveIndex] = useState(0);
  const [vertical, setVertical] = useState(false);
  const tablistId = useId();
  const reveal = useReveal();
  const active = items[activeIndex];

  // The explorer is a vertical list on desktop and a row of chips below lg.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setVertical(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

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
        <div>
          <motion.div className="max-w-2xl" {...reveal(0)}>
            <p className="display-lede">
              <span className="block text-[var(--gold)]">
                Real product problems,
              </span>
              <span className="block text-[var(--text-primary)]">
                production architecture.
              </span>
            </p>
            <p className="body-copy mt-3 max-w-xl">
              Flagship work across Web3 loyalty systems, prediction markets and
              marketplace products.
            </p>
          </motion.div>

          <StackedConnector />

          {/* lg: list and details in the left panel, preview on the right.
              Below lg the order is list, preview, details. */}
          <div className="grid grid-cols-1 lg:mt-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-[var(--gap)]">
            <motion.div
              className="code-window-stage relative lg:col-start-1 lg:row-start-1"
              {...reveal(0.1)}
            >
              {/* Headline → panel */}
              <Connector
                variant="vertical"
                length={32}
                className="absolute bottom-full left-8"
              />

              {/* Panel → preview, follows the active row. Starts a few px
                  inside the box and overshoots the gap because both tilts pull
                  the facing edges inward. */}
              <Connector
                variant="horizontal"
                length={72}
                stagger={1}
                className="absolute left-[calc(100%-4px)] -translate-y-1/2 transition-[top] duration-150"
                style={{ top: ROW_OFFSET + activeIndex * ROW_STEP + ROW_HEIGHT / 2 }}
              />

              <CodeWindow
                dots={false}
                title="Projects"
                className="code-window--tilted projects-window--explorer"
              >
                <ChipTabs
                  label="Featured projects"
                  idPrefix={tablistId}
                  tabs={items.map((project) => project.title)}
                  activeIndex={activeIndex}
                  onSelect={setActiveIndex}
                  orientation={vertical ? "vertical" : "horizontal"}
                  className="lg:flex-col lg:items-start"
                />

                {/* The selected project, under a hairline. All four share one
                    grid cell, so the panel is as tall as the longest and never
                    jumps between projects. */}
                <div className="mt-3 hidden border-t border-[var(--line)] pt-3 lg:block">
                  <div className="code-panes">
                    {items.map((project, index) => (
                      <div
                        key={project.title}
                        data-active={index === activeIndex}
                        aria-hidden={index !== activeIndex}
                        className="code-pane flex flex-col gap-2"
                      >
                        <Details project={project} />
                      </div>
                    ))}
                  </div>
                </div>
              </CodeWindow>
            </motion.div>

            <StackedConnector stagger={1} />

            <motion.div
              className="code-window-stage relative lg:col-start-2 lg:row-span-2 lg:row-start-1"
              {...reveal(0.2)}
            >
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
                className="code-window--tilted projects-window--main showcase-preview"
              >
                <div className="code-panes">
                  {items.map((project, index) => {
                    const isActive = index === activeIndex;

                    return (
                      <div
                        key={project.title}
                        id={chipPanelId(tablistId, index)}
                        role="tabpanel"
                        aria-labelledby={chipTabId(tablistId, index)}
                        data-active={isActive}
                        aria-hidden={!isActive}
                        className="code-pane"
                      >
                        <div className="relative aspect-[16/10] max-h-[420px] w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--ink-900)]">
                          <Image
                            src={project.image}
                            alt={`${project.title} screenshot`}
                            fill
                            loading={index === 0 ? "eager" : "lazy"}
                            sizes="(min-width: 1280px) 820px, (min-width: 1024px) calc(100vw - 420px), (min-width: 768px) calc(100vw - 120px), calc(100vw - 80px)"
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

                        {/* Below lg the details sit under the preview. */}
                        <div className="mt-3 flex flex-col gap-2 lg:hidden">
                          <Details project={project} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CodeWindow>
            </motion.div>

            <motion.div
              className="mt-6 lg:col-start-1 lg:row-start-2 lg:mt-4 lg:self-start"
              {...reveal(0.3)}
            >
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
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
