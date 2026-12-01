"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/**
 * Reduced-motion preference that is safe to branch markup on. It reads false on
 * the server and during hydration, so both render the same HTML, then updates.
 * (framer-motion's useReducedMotion already reads true during hydration.)
 */
export default function useReducedMotionAfterHydration() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
