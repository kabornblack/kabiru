"use client";

import { useId, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CodeWindow, useReveal } from "./CodeWindow";
import PlainList from "./PlainList";
import ChipTabs, { chipPanelId, chipTabId } from "./ChipTabs";

export type SkillTier = "core" | "additional";

export type SkillItem = {
  name: string;
  tier: SkillTier;
};

export type SkillCategoryKey =
  | "frontend"
  | "backend"
  | "database"
  | "ai"
  | "web3"
  | "tools";

export type SkillCategory = {
  key: SkillCategoryKey;
  /** Short name on the category chip. */
  label: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  items: SkillItem[];
};

/** Points shown under "In practice"; the data keeps the full list. */
const IN_PRACTICE_POINTS = 3;

const namesOf = (category: SkillCategory, tier: SkillTier) =>
  category.items.filter((item) => item.tier === tier).map((item) => item.name);

/** "A, B and C" */
const joinNames = (names: string[]) =>
  names.length <= 2
    ? names.join(" and ")
    : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

export default function SkillStackShowcase({
  categories,
}: {
  categories: SkillCategory[];
}) {
  const [activeCategory, setActiveCategory] =
    useState<SkillCategoryKey>("frontend");
  const tablistId = useId();
  const reveal = useReveal();

  const activeIndex = useMemo(
    () => categories.findIndex((item) => item.key === activeCategory),
    [activeCategory, categories],
  );

  const tabs = (
    <ChipTabs
      label="Skill categories"
      idPrefix={tablistId}
      tabs={categories.map((category) => category.label)}
      activeIndex={activeIndex}
      onSelect={(index) => setActiveCategory(categories[index].key)}
    />
  );

  return (
    <div className="lg:pb-6">
      <motion.div className="code-window-stage relative" {...reveal(0.1)}>
        <CodeWindow
          dots={false}
          title={tabs}
          className="code-window--tilted tilt [--tilt-y:6deg] [--tilt-x:3deg]"
        >
          <div className="code-panes">
            {categories.map((category, index) => {
              const isActive = category.key === activeCategory;
              const extras = namesOf(category, "additional");

              return (
                <div
                  key={category.key}
                  id={chipPanelId(tablistId, index)}
                  role="tabpanel"
                  aria-labelledby={chipTabId(tablistId, index)}
                  data-active={isActive}
                  aria-hidden={!isActive}
                  className="code-pane"
                >
                  <PlainList
                    items={[
                      { label: category.title, text: category.subtitle },
                      {
                        label: "Core strengths",
                        text: `${joinNames(namesOf(category, "core"))}.`,
                      },
                      ...(extras.length > 0
                        ? [
                            {
                              label: "Working knowledge",
                              text: `${joinNames(extras)}.`,
                            },
                          ]
                        : []),
                      {
                        label: "In practice",
                        sub: category.points.slice(0, IN_PRACTICE_POINTS),
                      },
                    ]}
                  />
                </div>
              );
            })}
          </div>
        </CodeWindow>
      </motion.div>
    </div>
  );
}
