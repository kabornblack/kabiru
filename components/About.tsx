"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Container from "./Container";
import Connector, { StackedConnector } from "./Connector";
import { CodeWindow, useReveal } from "./CodeWindow";
import PlainList, { type PlainItem } from "./PlainList";

const PROFILE: PlainItem[] = [
  { label: "Name", text: "Kabiru Shaibu" },
  { label: "Role", text: "Full-stack product engineer" },
  {
    label: "Focus",
    text: "Reliable, user-friendly software that solves real business problems and stays easy to maintain as products grow.",
  },
  {
    label: "Builds",
    text: "Customer-facing software products and internal operational tools.",
  },
  {
    label: "Main tools",
    text: "React, TypeScript, Node.js, PostgreSQL and modern cloud technologies.",
  },
  {
    label: "Recent work",
    text: "Customer loyalty systems, prediction platforms, secure dashboards and workflow automation.",
  },
];

const PHILOSOPHY: PlainItem[] = [
  {
    label: "The balance",
    text: "I balance delivery speed with security, ease of use and long-term upkeep.",
  },
  {
    label: "Using AI",
    text: "I use AI-assisted development to improve planning, building, debugging and documentation, without replacing careful engineering judgement.",
  },
];

const DETAILS = [
  {
    title: "How I Work",
    body: "I take ownership from product discovery and architecture through implementation, testing, deployment, and continuous improvement. I collaborate closely with stakeholders and engineering teams to turn business requirements into practical, scalable solutions.",
  },
  {
    title: "What I Value",
    body: "Clarity, ownership, and honest trade-offs. I prefer simple systems that teams can reason about, feedback that improves the product, and collaboration that keeps users and business outcomes at the center of every decision.",
  },
  {
    title: "Where I Thrive",
    body: "I do my best work where product thinking meets engineering craft — cross-functional teams, real users, and systems that need to stay reliable as they grow. I enjoy turning ambiguity into shipped, well-structured software.",
  },
];

export default function About() {
  const reveal = useReveal();

  return (
    <section id="about" aria-labelledby="about-heading" className="section section--alt">
      <SectionHeading
        text="About"
        headingId="about-heading"
      />
      <Container className="section-body">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-x-[var(--gap)]">
          {/* Top-aligned, a little below the panel's top edge. */}
          <motion.div className="lg:self-start" {...reveal(0)}>
            <p className="display-lede">
              <span className="block text-[var(--gold)]">Product thinking</span>
              <span className="relative block text-[var(--text-primary)]">
                meets engineering craft.
                {/* Headline → profile panel, centred on the white line's first
                    row; ends ~14px inside the box because the tilt pulls the
                    panel's visible left edge inward. */}
                <Connector
                  variant="horizontal"
                  length={40}
                  className="lede-connector lede-connector--card-last absolute top-[var(--lede-row-center)] left-full -translate-y-1/2"
                />
              </span>
            </p>
            <p className="body-copy mt-3 max-w-md">
              Building reliable, user-friendly software that solves real business
              problems.
            </p>
          </motion.div>

          <StackedConnector />

          <div className="tilt-group lg:pb-6">
            <motion.div className="code-window-stage relative" {...reveal(0.1)}>
              <CodeWindow
                title="Profile"
                className="code-window--tilted tilt [--tilt-y:-6deg] [--tilt-x:3deg]"
              >
                <PlainList
                  variant="rows"
                  labelWidth="7.5rem"
                  className="plain-list--stack-sm"
                  items={PROFILE}
                />
              </CodeWindow>
            </motion.div>

            <StackedConnector stagger={1} />

            <motion.div
              className="code-window-stage relative lg:-mt-6 lg:-ml-8 lg:w-[86%]"
              {...reveal(0.2)}
            >
              {/* Profile panel → philosophy panel (elbow off the right edge) */}
              <Connector
                variant="elbow-right"
                stagger={1}
                className="absolute top-6 left-full"
              />

              <CodeWindow
                title="How I Work"
                className="code-window--tilted tilt [--tilt-y:-5deg] [--tilt-x:3deg] [--float-duration:11s] [--float-delay:-4s]"
              >
                <PlainList items={PHILOSOPHY} />
              </CodeWindow>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[var(--gap)] pt-[var(--intro-gap)] md:grid-cols-3">
          {DETAILS.map((detail, index) => (
            <motion.div key={detail.title} className="card" {...reveal(0.05 * index)}>
              <h3 className="title-sm">
                {detail.title}
              </h3>
              <p className="body-copy mt-2">
                {detail.body}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
