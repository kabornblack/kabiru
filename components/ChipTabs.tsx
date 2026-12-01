"use client";

import { useRef } from "react";

/** Ids that pair a tab with its role="tabpanel". */
export const chipTabId = (idPrefix: string, index: number) =>
  `${idPrefix}-tab-${index}`;
export const chipPanelId = (idPrefix: string, index: number) =>
  `${idPrefix}-panel-${index}`;

/**
 * The site's one tab control: a wrapping row of chips (styles: .chip-tab in
 * globals.css). Left/Right move (and wrap), Home/End jump; focus follows the
 * selection.
 */
export default function ChipTabs({
  label,
  tabs,
  activeIndex,
  onSelect,
  idPrefix,
  controls,
  orientation,
  className = "",
}: {
  /** Accessible name of the tab list. */
  label: string;
  /** Visible chip labels. */
  tabs: string[];
  activeIndex: number;
  onSelect: (index: number) => void;
  idPrefix: string;
  /** Id of one shared panel (filter tabs); defaults to one panel per tab. */
  controls?: string;
  /** Set for lists that can stack vertically; Up/Down then move as well. */
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = tabs.length - 1;
    const { key } = event;
    const forward = key === "ArrowRight" || (orientation && key === "ArrowDown");
    const back = key === "ArrowLeft" || (orientation && key === "ArrowUp");
    let next: number;

    if (forward) next = activeIndex === last ? 0 : activeIndex + 1;
    else if (back) next = activeIndex === 0 ? last : activeIndex - 1;
    else if (key === "Home") next = 0;
    else if (key === "End") next = last;
    else return;

    event.preventDefault();
    onSelect(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation={orientation}
      className={`chip-tabs ${className}`.trim()}
    >
      {tabs.map((tab, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={tab}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            id={chipTabId(idPrefix, index)}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={controls ?? chipPanelId(idPrefix, index)}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(index)}
            onKeyDown={onKeyDown}
            className="chip-tab focus-ring hit-target font-mono"
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
