"use client";

import { useEffect, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * 3D pin hover, adapted from Aceternity UI's `3d-pin` (copy-paste component,
 * MIT). Differences from the original, all deliberate:
 *  - purely presentational: no anchor, everything it adds is aria-hidden;
 *  - the card stays in normal flow (the grid sizes it), only a transform tips it;
 *  - re-skinned to the site palette in globals.css (.pin-* and .project-tilt);
 *  - never mounts for coarse pointers or reduced motion.
 *
 * The cell is the pointer target and never transforms, so the hover area does
 * not move while the card tips inside it.
 */
const PIN_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const RING_DELAYS = [0, 2, 4];

export default function Pin3D({
  label,
  className = "",
  children,
}: {
  /** Shown on the floating label, e.g. "stayloyal.xyz". */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(PIN_QUERY);
    const sync = () => {
      setEnabled(query.matches);
      if (!query.matches) setActive(false);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const enter = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    setActive(true);
  };
  const leave = () => setActive(false);

  return (
    <div
      className={`project-cell ${className}`}
      data-pin={enabled && active ? "" : undefined}
      onPointerEnter={enter}
      onPointerLeave={leave}
    >
      {enabled && (
        // Before the card in the DOM, so the rings paint underneath it.
        <AnimatePresence>
          {active && (
            <motion.div
              aria-hidden="true"
              className="pin-floor"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="pin-floor-plane">
                {RING_DELAYS.map((delay) => (
                  <motion.div
                    key={delay}
                    className="pin-ring"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0.5, 0], scale: 1 }}
                    transition={{ duration: 6, repeat: Infinity, delay }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {children}

      {enabled && (
        <div aria-hidden="true" className="pin-top">
          <span className="pin-label font-sans">{label}</span>
          <span className="pin-line" />
        </div>
      )}
    </div>
  );
}
