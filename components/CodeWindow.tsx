"use client";

import { ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { hostOf } from "@/lib/url";

/** Shared pieces for the "floating code window" sections (About, Skills). */

export const CodeString = ({ children }: { children: string }) => (
  <span className="text-[var(--text-primary)]">&quot;{children}&quot;</span>
);

export const CodePunct = ({ children }: { children: ReactNode }) => (
  <span className="text-[var(--text-muted)]">{children}</span>
);

/** Inline array of strings, e.g. ["React", "TypeScript"]. */
export const CodeArray = ({ items }: { items: string[] }) => (
  <>
    <CodePunct>[</CodePunct>
    {items.map((item, index) => (
      <span key={item}>
        <CodeString>{item}</CodeString>
        {index < items.length - 1 && <CodePunct>, </CodePunct>}
      </span>
    ))}
    <CodePunct>]</CodePunct>
  </>
);

/**
 * Dark glass window with a title bar. `title` is either a filename (rendered
 * as a muted label) or custom title-bar content such as chip tabs. Windows
 * that hold chips pass `dots={false}`.
 */
export const CodeWindow = ({
  title,
  className = "",
  bodyClassName = "",
  dots = true,
  children,
}: {
  title: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** The three window dots at the start of the title bar. */
  dots?: boolean;
  children: ReactNode;
}) => (
  <div className={`code-window ${className}`}>
    <div
      className={`code-window-bar flex items-center gap-2 py-[10px] ${
        // Without dots the bar's content lines up with the body text.
        dots ? "px-4" : "px-[var(--card-pad)]"
      }`}
    >
      {dots && (
        <>
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--gold)]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[color-mix(in_srgb,var(--gold)_60%,transparent)]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[color-mix(in_srgb,var(--gold)_30%,transparent)]" />
        </>
      )}
      {typeof title === "string" ? (
        <span
          className={`font-mono text-[13px] text-[var(--text-muted)] ${dots ? "ml-2" : ""}`}
        >
          {title}
        </span>
      ) : (
        title
      )}
    </div>
    <div
      className={`code-window-body p-[var(--card-pad)] font-mono text-[13px] leading-[1.55] break-words ${bodyClassName}`}
    >
      {children}
    </div>
  </div>
);

/** Browser-style address pill for a CodeWindow title bar, e.g. "stayloyal.xyz". */
export const HostPill = ({ url }: { url: string }) => (
  <span className="host-pill ml-2 min-w-0 truncate rounded-full bg-[var(--ink-600)] px-3 py-0.5 font-mono text-[13px] text-[var(--text-muted)]">
    {hostOf(url)}
  </span>
);

/** Fade/slide-in on scroll; instant under prefers-reduced-motion. */
export function useReveal() {
  const reducedMotion = useReducedMotion();

  return (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    transition: {
      duration: reducedMotion ? 0 : 0.5,
      delay: reducedMotion ? 0 : delay,
    },
    viewport: { once: true, margin: "-60px" },
  });
}
