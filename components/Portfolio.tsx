"use client";

import Link from "next/link";
import { useId, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projectCategories, projects } from "./data/projectData";
import Header from "@/components/Header";
import GridBackground from "@/components/GridBackground";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import Container from "@/components/Container";
import Connector, { StackedConnector } from "@/components/Connector";
import SiteFooter from "@/components/SiteFooter";
import { CodeWindow, useReveal } from "./CodeWindow";
import ChipTabs, { chipTabId } from "./ChipTabs";
import ScrambleText from "@/components/ScrambleText";

/* Filters come from the categories the projects actually use, in the order
   the data file defines them; empty categories get no chip. */
const FILTERS = [
  { name: "All Projects", category: null },
  ...projectCategories
    .filter((category) => projects.some((p) => p.category === category))
    .map((category) => ({ name: category, category })),
];

/** The first row of cards at each breakpoint is never hidden (see .card-now). */
const firstRowClass = (index: number) =>
  index === 0 ? "card-now" : index === 1 ? "card-now-md" : index < 4 ? "card-now-lg" : "";

const plural = (n: number) => `${n} ${n === 1 ? "project" : "projects"}`;

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  // The cards fade only when a filter is chosen, never on first load.
  const [filtered, setFiltered] = useState(false);
  const tabsId = useId();
  const panelId = `${tabsId}-results`;
  const reveal = useReveal();
  const reducedMotion = useReducedMotion();

  const { category } = FILTERS[activeIndex];
  const visible = category
    ? projects.filter((project) => project.category === category)
    : projects;

  return (
    <div className="min-h-screen w-full">
      <GridBackground />
      <Header />

      <main className="section section--page">
        <SectionHeading
          text="Portfolio"
          headingId="portfolio-page-heading"
          headingLevel="h1"
        />
        <Container className="section-body">
          {/* Slides up, no fade: this text can be the LCP element. */}
          <div
            className="slide-in max-w-2xl"
            style={{ "--slide-y": "16px", "--slide-ms": "500ms" } as CSSProperties}
          >
            <p className="display-lede">
              <span className="block text-[var(--gold)]">Production products,</span>
              <span className="block text-[var(--text-primary)]">
                designed for real users.
              </span>
            </p>
            <p className="body-copy mt-3 max-w-xl">
              Across Web3, marketplaces and full-stack applications — built with
              React and TypeScript.
            </p>
            <p className="mt-2 font-mono text-[13px] text-[var(--text-muted)] md:text-sm">
              {plural(projects.length)}
            </p>
          </div>

          <StackedConnector />

          {/* Same slide as the headline, so the filter bar is not left behind
              the cards that now appear at once. */}
          <div
            className="slide-in code-window-stage relative lg:mt-8"
            style={
              {
                "--slide-y": "16px",
                "--slide-ms": "500ms",
                animationDelay: "100ms",
              } as CSSProperties
            }
          >
            {/* Headline → filter bar */}
            <Connector
              variant="vertical"
              length={32}
              className="absolute bottom-full left-8"
            />

            <CodeWindow
              dots={false}
              title={
                <ChipTabs
                  label="Filter projects by category"
                  idPrefix={tabsId}
                  tabs={FILTERS.map((filter) => filter.name)}
                  activeIndex={activeIndex}
                  onSelect={(index) => {
                    setFiltered(true);
                    setActiveIndex(index);
                  }}
                  controls={panelId}
                />
              }
            >
              <p aria-live="polite" className="text-[var(--text-muted)]">
                showing {plural(visible.length)}
                {category ? ` in ${category}` : ""}
              </p>
            </CodeWindow>
          </div>

          <motion.div
            key={activeIndex}
            id={panelId}
            role="tabpanel"
            aria-labelledby={chipTabId(tabsId, activeIndex)}
            initial={filtered ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.15 }}
            className="project-grid mt-[var(--gap)] grid auto-rows-fr grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-4"
          >
            {visible.map((project, index) => (
              <motion.div
                key={project.title}
                className={`project-slot h-full ${firstRowClass(index)}`}
                {...reveal(0.05 * (index % 4))}
              >
                <ProjectCard project={project} eager={index === 0} />
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link href="/" className="focus-ring btn-secondary">
              <ScrambleText text="Back to home" />
            </Link>
            <Link href="/#contact" className="focus-ring btn-secondary">
              <ScrambleText text="Contact" />
            </Link>
          </div>
        </Container>
      </main>

      <SiteFooter />
    </div>
  );
}
