"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import ExitIntentForm from "./ExitIntentForm";
import { PUBLIC_EMAIL, PUBLIC_EMAIL_MAILTO } from "@/lib/contact";

/**
 * The exit-intent dialog itself. It is loaded on demand by ExitIntentPopup,
 * which owns the trigger, so none of this (or the email library behind the
 * form) is part of the initial page load.
 */
export default function ExitIntentDialog({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [sent, setSent] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    // Remember where focus was so closing the dialog can put it back.
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      // Keep Tab / Shift+Tab cycling inside the dialog.
      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((el) => el.tabIndex >= 0 && !el.closest('[aria-hidden="true"]'));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const inside = dialogRef.current.contains(active);

      if (event.shiftKey && (active === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !inside)) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    // Pause the page's own scroll container while the modal is up.
    const scrollContainer = document.getElementById("page-scroll-container");
    const previousOverflow = scrollContainer?.style.overflow ?? "";
    if (scrollContainer) scrollContainer.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (scrollContainer) scrollContainer.style.overflow = previousOverflow;
      if (previouslyFocused?.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[color-mix(in_srgb,var(--ink-900)_80%,transparent)] px-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-intent-heading"
            className="surface-card relative w-full max-w-md p-5 text-left sm:p-7"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="focus-ring absolute top-2 right-2 flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--ink-600)] hover:text-[var(--gold)]"
            >
              <FaTimes className="h-4 w-4" aria-hidden="true" />
            </button>

            {sent ? (
              <div className="py-6 text-center">
                {/* Same id as the form state's heading, so the dialog keeps its name. */}
                <h2
                  id="exit-intent-heading"
                  className="font-display text-lg tracking-[0.04em] text-[var(--gold)] uppercase"
                >
                  Message sent
                </h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <>
                <p className="pr-8 text-[10px] tracking-[0.18em] text-[var(--gold)] uppercase">
                  Before you go
                </p>
                <h2
                  id="exit-intent-heading"
                  className="font-display mt-2 pr-8 text-lg tracking-[0.04em] text-[var(--text-primary)] uppercase sm:text-xl"
                >
                  Looking for a developer?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  Let&apos;s connect — drop a quick note and I&apos;ll get
                  back to you.
                </p>

                <div className="mt-5">
                  <ExitIntentForm onSuccess={() => setSent(true)} />
                </div>

                <p className="mt-4 text-center text-xs text-[var(--text-muted)]">
                  Or email me directly at{" "}
                  <a
                    href={PUBLIC_EMAIL_MAILTO}
                    className="focus-ring text-[var(--gold)] hover:text-[var(--gold-hover)]"
                  >
                    {PUBLIC_EMAIL}
                  </a>
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
