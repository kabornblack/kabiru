import type { CSSProperties, ReactNode } from "react";

export type PlainItem = {
  /** Short gold label above the sentence. */
  label: string;
  /** The plain sentence (or a node, e.g. a link). */
  text?: ReactNode;
  /** Optional unlabelled sub-points under the sentence. */
  sub?: string[];
  /** A colour swatch shown before the text (palette rows). */
  swatch?: string;
};

/**
 * Plain, readable list for the content of the floating windows: a small gold
 * square, a label in the site's label style, then a sentence in the body
 * font. The `rows` variant puts label and value on one line (for short
 * values such as colours); it is used only where the value is a single token.
 */
export default function PlainList({
  items,
  variant = "stack",
  live = false,
  labelWidth,
  className = "",
}: {
  items: PlainItem[];
  variant?: "stack" | "rows";
  /** Announce changes (used where the values depend on a switcher). */
  live?: boolean;
  /** Width of the label column in the rows variant, e.g. "7.5rem". */
  labelWidth?: string;
  className?: string;
}) {
  return (
    <ul
      className={`plain-list ${variant === "rows" ? "plain-list--rows" : ""} ${className}`}
      aria-live={live ? "polite" : undefined}
      style={labelWidth ? ({ "--plain-label-w": labelWidth } as CSSProperties) : undefined}
    >
      {items.map((item) => (
        <li key={item.label} className="plain-item">
          <span className="eyebrow plain-label">{item.label}</span>
          {(item.text !== undefined || item.swatch) && (
            <div className="plain-text">
              {item.swatch && (
                <span
                  aria-hidden="true"
                  className="plain-swatch"
                  style={{ background: item.swatch }}
                />
              )}
              {item.text}
            </div>
          )}
          {item.sub && (
            <ul className="plain-sub">
              {item.sub.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
