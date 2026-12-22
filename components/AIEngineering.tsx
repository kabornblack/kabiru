"use client";

import { ReactNode, useId, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Container from "./Container";
import Connector, { StackedConnector } from "./Connector";
import { CodeWindow, useReveal } from "./CodeWindow";
import PlainList, { type PlainItem } from "./PlainList";
import ChipTabs, { chipPanelId, chipTabId } from "./ChipTabs";

/*
 * Copy provenance: sentences marked `// NEW` were written for this redesign;
 * everything else is reused from the previous AI Engineering cards or the
 * About section's "Engineering Philosophy".
 */

type AdrBlock = { label: string; items: PlainItem[] };

const ADR: AdrBlock[] = [
  {
    label: "Why",
    items: [
      {
        label: "The risk",
        text: "AI can speed up delivery, but it can produce answers that look right and are wrong, unsafe or hard to maintain.",
      },
      {
        label: "The rule",
        text: "Anything an AI model produces, or is given, is treated as unchecked until it has been proven right.",
      },
    ],
  },
  {
    label: "What I decided",
    items: [
      {
        label: "Where I use it",
        text: "I use AI to help with planning, building, debugging and documentation, never in place of careful engineering judgement.",
      },
      {
        label: "Who is accountable",
        text: "AI suggests; I stay responsible for what ships.",
      },
      {
        label: "Agents or pipelines",
        text: "Fixed, repeatable steps run as ordinary automated pipelines. AI agents are kept for genuinely open-ended tasks.",
      },
    ],
  },
  {
    label: "What it costs",
    items: [
      {
        label: "The price",
        text: "Some speed goes on review and testing: generated code earns trust through tests, not through how confident it sounds.",
      },
      {
        label: "How fast I decide",
        text: "Easy-to-undo choices are made quickly. Hard-to-undo ones (data, security, how the system is built) are made slowly.",
      },
      {
        label: "Every choice",
        text: "A bigger model or a faster one, more context or lower cost: every choice gives something up.",
      },
    ],
  },
  {
    label: "What follows",
    items: [
      {
        label: "The result",
        text: "Code the team can understand, change and run later.",
      },
      {
        label: "The balance",
        text: "I weigh delivery speed against security, ease of use and long-term upkeep.",
      },
      {
        label: "How I deliver",
        text: "I ship small changes that can be reviewed and reverted, not one giant AI-generated change.",
      },
    ],
  },
];

const BOUNDARIES: PlainItem[] = [
  {
    label: "Trusted with",
    text: "Drafting, exploring options, writing tests and docs, and reviewing changes.",
  },
  {
    label: "Checked by",
    text: "Type checks, automated tests, linting and a code review before anything ships.",
  },
  {
    label: "Human decides",
    text: "Anything involving security, data, system design, or choices that are hard to undo.",
  },
  {
    label: "Model access",
    text: "The right files and a small set of well-defined actions, nothing open-ended.",
  },
];

const VALUES: { label: string; body: ReactNode }[] = [
  {
    label: "Problem first",
    // NEW
    body: "Define the problem before the solution: who it is for, what done looks like, and what must not break.",
  },
  {
    label: "Built for change",
    // First sentence reused from About; second NEW
    body: "I prefer simple systems that teams can reason about. The next change matters more than a clever first version.",
  },
  {
    label: "Explicit trade-offs",
    // First sentence reused; second NEW
    body: "Every choice trades something off. I name the trade-off and write it down, so the next person knows why, not just what.",
  },
  {
    label: "Designed for failure",
    body: "Timeouts, retries, fallbacks — an LLM call is a network call that can fail. Output quality is measured against real examples, not vibes.",
  },
];

export default function AIEngineering() {
  const reveal = useReveal();
  const [activeAdr, setActiveAdr] = useState(0);
  const adrId = useId();

  return (
    <section
      id="ai-engineering"
      aria-labelledby="ai-engineering-heading"
      className="section section--alt"
    >
      <SectionHeading
        text="AI Engineering"
        headingId="ai-engineering-heading"
      />
      <Container className="section-body">
        {/* Heading + lede with the boundaries window under them on the left,
            the ADR window alone on the right. DOM order (and so tab order and
            the stacked order below lg) is lede, ADR window, boundaries. */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-[var(--gap)]">
          {/* Top-aligned, a little below the panel's top edge. */}
          <motion.div className="lg:col-start-1 lg:row-start-1" {...reveal(0)}>
            <p className="display-lede">
              {/* NEW (headline) */}
              <span className="block text-[var(--gold)]">AI-assisted,</span>
              <span className="relative block text-[var(--text-primary)]">
                engineer-owned.
                {/* Headline → ADR panel, centred on the white line's first row;
                    ends ~14px inside the box because the tilt pulls the panel's
                    visible left edge inward. */}
                <Connector
                  variant="horizontal"
                  length={40}
                  className="absolute top-[var(--lede-row-center)] left-full -translate-y-1/2"
                />
              </span>
            </p>
            <p className="body-copy mt-3 max-w-md">
              How I use AI to design, build and operate real systems, not just
              prompt a chatbot.
            </p>
          </motion.div>

          <StackedConnector />

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pb-6">
            <motion.div className="code-window-stage relative" {...reveal(0.1)}>
              <CodeWindow
                dots={false}
                title={
                  <ChipTabs
                    label="How I use AI: why, what I decided, what it costs, what follows"
                    idPrefix={adrId}
                    tabs={ADR.map((block) => block.label)}
                    activeIndex={activeAdr}
                    onSelect={setActiveAdr}
                  />
                }
                className="code-window--tilted ai-window--primary"
              >
                {/* Panes share one grid cell, so the body is always as tall
                    as the longest section and never resizes between tabs. */}
                <div className="code-panes">
                  {ADR.map((block, index) => (
                    <div
                      key={block.label}
                      id={chipPanelId(adrId, index)}
                      role="tabpanel"
                      aria-labelledby={chipTabId(adrId, index)}
                      data-active={index === activeAdr}
                      aria-hidden={index !== activeAdr}
                      className="code-pane"
                    >
                      <PlainList items={block.items} />
                    </div>
                  ))}
                </div>
              </CodeWindow>
            </motion.div>
          </div>

          <StackedConnector stagger={1} />

          <motion.div
            className="code-window-stage relative lg:col-start-1 lg:row-start-2 lg:mt-10"
            {...reveal(0.2)}
          >
            {/* Lede → boundaries window */}
            <Connector
              variant="vertical"
              length={32}
              stagger={1}
              className="absolute bottom-full left-8"
            />

            <CodeWindow
              title="AI Boundaries"
              className="code-window--tilted ai-window--boundaries"
            >
              <PlainList items={BOUNDARIES} />
            </CodeWindow>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-[var(--gap)] pt-[var(--intro-gap)] md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, index) => (
            <motion.div key={value.label} className="card" {...reveal(0.05 * index)}>
              <h3 className="title-sm">
                {value.label}
              </h3>
              <p className="body-copy mt-2">
                {value.body}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
