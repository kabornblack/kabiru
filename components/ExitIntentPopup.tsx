"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";

const SESSION_KEY = "exit_intent_shown";
const ARM_DELAY_MS = 4000;

/* The dialog, its form and the email library are fetched once the trigger is
   armed (a few seconds in, never on touch devices), not with the first page
   load. By the time the pointer leaves the page the code is normally ready. */
const ExitIntentDialog = dynamic(() => import("./ExitIntentDialog"), {
  ssr: false,
});

/**
 * Desktop-only exit-intent modal: arms after a short delay, then watches for
 * the mouse leaving through the top of the viewport (the classic "about to
 * close the tab / switch away" signal). Fires at most once per tab session.
 */
export default function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [armed, setArmed] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Mouse-based exit-intent only makes sense with a precise pointer.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      // sessionStorage unavailable (private/locked-down browser) — skip
      // rather than risk showing on every mouse movement.
      alreadyShown = true;
    }
    if (alreadyShown) return;

    let isArmed = false;
    const armTimer = window.setTimeout(() => {
      isArmed = true;
      setArmed(true);
    }, ARM_DELAY_MS);

    const handleMouseOut = (event: MouseEvent) => {
      if (!isArmed) return;
      // relatedTarget is null only when the pointer leaves the document
      // entirely (toward the tab strip, address bar, etc.), not when it
      // moves between elements inside the page.
      if (event.relatedTarget === null && event.clientY <= 0) {
        setIsOpen(true);
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // ignore — worst case it can show again this session
        }
        document.removeEventListener("mouseout", handleMouseOut);
      }
    };

    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.clearTimeout(armTimer);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return armed ? <ExitIntentDialog isOpen={isOpen} onClose={close} /> : null;
}
