"use client";

import { CSSProperties, useId, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Container from "./Container";
import Connector, { StackedConnector } from "./Connector";
import { CodeWindow, useReveal } from "./CodeWindow";
import PlainList from "./PlainList";
import ChipTabs, { chipPanelId, chipTabId } from "./ChipTabs";

type Palette = {
  name: string;
  /** Plain-English description of how the colors relate. */
  scheme: string;
  primary: string;
  secondary: string;
  accent: string;
  surface: string;
  text: string;
};

/* Demo palettes for the switcher. Buttons use --surface as their text color,
   so every primary is light enough for dark text to pass AA on it. */
const PALETTES: Palette[] = [
  {
    name: "Aurora",
    scheme: "Neighboring colors on the color wheel: teal, sky blue and green.",
    primary: "#2DD4BF",
    secondary: "#38BDF8",
    accent: "#4ADE80",
    surface: "#0B1324",
    text: "#E6FFFA",
  },
  {
    name: "Sunset",
    scheme: "Neighboring colors on the color wheel: rose, orange and yellow.",
    primary: "#FB7185",
    secondary: "#FB923C",
    accent: "#FACC15",
    surface: "#1A0F14",
    text: "#FFF1F2",
  },
  {
    name: "Ocean",
    scheme: "Opposites on the color wheel: blue and orange.",
    primary: "#60A5FA",
    secondary: "#A5B4FC",
    accent: "#FDBA74",
    surface: "#071526",
    text: "#E0F2FE",
  },
  {
    name: "Ember",
    scheme: "Three colors spaced evenly around the wheel: orange, green and violet.",
    primary: "#F97316",
    secondary: "#22C55E",
    accent: "#A855F7",
    surface: "#170E0A",
    text: "#FFF7ED",
  },
  {
    name: "Mint",
    scheme: "One color paired with the two either side of its opposite: mint, pink and coral.",
    primary: "#34D399",
    secondary: "#F472B6",
    accent: "#FCA5A5",
    surface: "#06140F",
    text: "#ECFDF5",
  },
];

const TOKENS = ["primary", "secondary", "accent", "surface", "text"] as const;

const TOKEN_LABELS: Record<(typeof TOKENS)[number], string> = {
  primary: "Main color",
  secondary: "Second color",
  accent: "Accent",
  surface: "Background",
  text: "Text",
};

/* WCAG 2.x relative luminance and contrast ratio. */
const channel = (value: number) => {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (
    0.2126 * channel((n >> 16) & 255) +
    0.7152 * channel((n >> 8) & 255) +
    0.0722 * channel(n & 255)
  );
};

const contrastRatio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const passSentence = (ratio: number) =>
  ratio >= 7
    ? "passes the highest accessibility level (AAA)."
    : ratio >= 4.5
      ? "passes the standard accessibility level (AA)."
      : "falls below the accessibility minimum.";

const contrastText = (fg: string, bg: string) => {
  const ratio = contrastRatio(fg, bg);
  return `${ratio.toFixed(1)} to 1, which ${passSentence(ratio)}`;
};

const PRINCIPLES = [
  {
    title: "Color",
    description:
      "One disciplined accent against deep neutral surfaces. Every screen — hero, cards, buttons, focus states — pulls from the same seven tokens, so mood and contrast stay predictable at every depth.",
  },
  {
    title: "Typography",
    description:
      "A display face for identity, a body face for reading. Size, weight and letter-spacing carry meaning — eyebrows stay quiet, headings carry the weight, body copy stays calm.",
  },
  {
    title: "Layout",
    description:
      "Two container widths run the whole site — a wider band for the hero and nav, a narrower one for reading content — so the eye always knows where a page “ends.”",
  },
  {
    title: "Spacing",
    description:
      "A predictable scale — 4px steps compounding into 8/12/16/24/32/48/64 — instead of arbitrary pixel values, so padding and gaps never fight each other.",
  },
  {
    title: "Visual Hierarchy",
    description:
      "Every block reads top-down: label, then headline, then supporting copy, then a single action — never more than one loud element competing for attention.",
  },
  {
    title: "Visual Consistency",
    description:
      "The same button, card and focus-ring primitives are reused from the hero to the footer — a new section adopts the existing system instead of inventing its own.",
  },
];

const DELIVERABLES = [
  {
    title: "Landing Page",
    description:
      "Hero, proof, feature breakdown, pricing and one clear call to action — built to convert, not just to look good.",
  },
  {
    title: "Logo",
    description:
      "Type-driven and mark-based systems, built to hold up at favicon size and on a hero banner alike.",
  },
  {
    title: "Pitch Deck",
    description:
      "A clear narrative arc, one idea per slide, one consistent grid and type system across every page.",
  },
  {
    title: "Social Graphic",
    description:
      "On-brand graphics sized for the platform they live on, sharing color and type with the product they promote.",
  },
  {
    title: "Marketing",
    description:
      "Landing sections, email headers and ad creative that read as one brand with the product behind them.",
  },
];

const BAR_HEIGHTS = [45, 72, 58, 90, 66] as const;
const BAR_TOKENS = ["primary", "secondary", "accent", "primary", "secondary"] as const;

export default function Design() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tablistId = useId();
  const reveal = useReveal();
  const active = PALETTES[activeIndex];

  const paletteVars = {
    "--palette-primary": active.primary,
    "--palette-secondary": active.secondary,
    "--palette-accent": active.accent,
    "--palette-surface": active.surface,
    "--palette-text": active.text,
  } as CSSProperties;

  const tabs = (
    <ChipTabs
      label="Color palettes"
      idPrefix={tablistId}
      tabs={PALETTES.map((palette) => palette.name)}
      activeIndex={activeIndex}
      onSelect={setActiveIndex}
    />
  );

  return (
    <section
      id="design"
      aria-labelledby="design-heading"
      className="design-section section"
      style={paletteVars}
    >
      <SectionHeading text="Design" headingId="design-heading" />
      <Container className="section-body">

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-x-[var(--gap)]">
          {/* Top-aligned, a little below the panel's top edge. */}
          <motion.div
            className="lg:col-start-2 lg:row-start-1 lg:self-start"
            {...reveal(0)}
          >
            <p className="display-lede">
              <span className="block text-[var(--gold)]">Color, type</span>
              <span className="relative block text-[var(--text-primary)]">
                &amp; visual systems.
                {/* Palette panel → headline, centred on the white line's first
                    row; starts inside the box because the tilt pulls the
                    panel's visible right edge inward. */}
                <Connector
                  variant="horizontal"
                  length={40}
                  ghostFrom="end"
                  className="lede-connector lede-connector--card-first absolute top-[var(--lede-row-center)] right-full -translate-y-1/2"
                />
              </span>
            </p>
            <p className="body-copy mt-3 max-w-md">
              The visual system behind every screen in this portfolio — decided
              once, then reused everywhere instead of re-invented per page.
            </p>
          </motion.div>

          <StackedConnector />

          <div className="tilt-group lg:col-start-1 lg:row-start-1">
            <motion.div className="code-window-stage relative" {...reveal(0.1)}>
              <CodeWindow
                dots={false}
                title={tabs}
                className="code-window--tilted tilt [--tilt-y:6deg] [--tilt-x:3deg]"
              >
                <div className="code-panes">
                  {PALETTES.map((palette, index) => (
                    <div
                      key={palette.name}
                      id={chipPanelId(tablistId, index)}
                      role="tabpanel"
                      aria-labelledby={chipTabId(tablistId, index)}
                      data-active={index === activeIndex}
                      aria-hidden={index !== activeIndex}
                      className="code-pane"
                    >
                      <PlainList
                        items={[{ label: "Color scheme", text: palette.scheme }]}
                      />
                      <PlainList
                        variant="rows"
                        className="mt-3"
                        items={TOKENS.map((token) => ({
                          label: TOKEN_LABELS[token],
                          swatch: palette[token],
                          text: (
                            <span className="font-mono text-[13px]">
                              {palette[token]}
                            </span>
                          ),
                        }))}
                      />
                      <div
                        aria-hidden="true"
                        className="mt-3 h-3 rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${palette.primary}, ${palette.secondary}, ${palette.accent})`,
                        }}
                      />
                    </div>
                  ))}
                </div>
              </CodeWindow>
            </motion.div>

            <StackedConnector stagger={1} />

            <motion.div
              className="code-window-stage relative lg:-mt-3 lg:-mr-8 lg:ml-auto lg:w-[86%]"
              {...reveal(0.2)}
            >
              {/* Palette panel → preview panel (elbow off the left edge) */}
              <Connector
                variant="elbow-left"
                stagger={1}
                className="absolute top-3 right-full"
              />

              <CodeWindow
                title="Live Preview"
                className="code-window--tilted tilt [--tilt-y:5deg] [--tilt-x:3deg] [--float-duration:12s] [--float-delay:-5s]"
              >
                <div className="design-preview space-y-3">
                  <div aria-hidden="true" className="space-y-3">
                    <div className="design-preview-card rounded-[var(--radius-sm)] p-3 font-sans">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">
                          Visual Hierarchy
                        </span>
                        <span className="design-preview-badge rounded-full px-2 py-0.5 text-[11px] font-semibold">
                          accent
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] opacity-85">
                        Label, headline, supporting copy, single action.
                      </p>
                      <div className="mt-2.5 flex h-10 items-end gap-1.5">
                        {BAR_HEIGHTS.map((height, index) => (
                          <span
                            key={index}
                            className="design-preview-bar w-full rounded-t-sm"
                            style={{
                              height: `${height}%`,
                              background: `var(--palette-${BAR_TOKENS[index]})`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 font-sans">
                      <span className="design-preview-primary rounded-[var(--radius-sm)] px-3 py-1.5 text-[13px] font-semibold">
                        Primary
                      </span>
                      <span className="design-preview-secondary rounded-[var(--radius-sm)] px-3 py-1.5 text-[13px] font-semibold">
                        Secondary
                      </span>
                    </div>
                  </div>

                  <PlainList
                    live
                    items={[
                      {
                        label: "Text on background",
                        text: contrastText(active.text, active.surface),
                      },
                      {
                        label: "Button text",
                        text: contrastText(active.surface, active.primary),
                      },
                    ]}
                  />
                </div>
              </CodeWindow>
            </motion.div>
          </div>
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-[var(--card-gap,var(--gap))] pt-[var(--intro-gap)] md:grid-cols-3">
          {PRINCIPLES.map((principle, index) => (
            <motion.div key={principle.title} className="card flex h-full flex-col" {...reveal(0.05 * (index % 3))}>
              <h3 className="title-sm">
                {principle.title}
              </h3>
              <p className="body-copy mt-2">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="pt-[var(--intro-gap)]">
          <motion.div {...reveal(0)}>
            <h3 className="title-sm">
              What I Design
            </h3>
            <p className="body-copy mt-3 max-w-2xl">
              The same six principles, applied to the assets a brand or launch
              actually needs.
            </p>
          </motion.div>

          <div className="mt-5 grid auto-rows-fr grid-cols-1 gap-[var(--card-gap,var(--gap))] sm:grid-cols-2 xl:grid-cols-5">
            {DELIVERABLES.map((deliverable, index) => (
              <motion.div key={deliverable.title} className="card flex h-full flex-col" {...reveal(0.05 * index)}>
                <h4 className="title-sm text-base">
                  {deliverable.title}
                </h4>
                <p className="body-copy mt-2">
                  {deliverable.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
