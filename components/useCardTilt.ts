"use client";

import { useEffect, useRef } from "react";

/** Largest rotation on either axis, reached at the card's edges. */
const MAX_TILT_DEG = 6;
/** Matches the CSS enter/leave transition on .project-tilt. */
const ENTER_MS = 220;
const TILT_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Tilts a card toward the mouse and slides the light across its screenshot.
 *
 * Pointer events are read from the cell, which never transforms, so the hover
 * area stays put while the tilt layer inside it moves. The cell is measured
 * once on enter, in page coordinates so scrolling does not invalidate it.
 * Writes are batched to one per frame. The lift itself is plain CSS.
 */
export default function useCardTilt() {
  const cellRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cell = cellRef.current;
    const tilt = tiltRef.current;
    if (!cell || !tilt) return;

    const media = tilt.querySelector<HTMLElement>(".project-card-media");
    const light = tilt.querySelector<HTMLElement>(".project-light");
    let box: {
      left: number;
      top: number;
      width: number;
      height: number;
      mediaInset: number;
      mediaWidth: number;
    } | null = null;
    let frame = 0;
    let timer = 0;
    let pointerX = 0;
    let pointerY = 0;

    const clamp = (value: number, max: number) =>
      Math.min(max, Math.max(0, value));

    const render = () => {
      frame = 0;
      if (!box) return;
      const x = clamp(pointerX - box.left, box.width);
      const y = clamp(pointerY - box.top, box.height);
      // The card's face turns toward the pointer.
      const rotateY = (x / box.width - 0.5) * 2 * MAX_TILT_DEG;
      const rotateX = (0.5 - y / box.height) * 2 * MAX_TILT_DEG;
      tilt.style.setProperty("--card-rx", `${rotateX.toFixed(2)}deg`);
      tilt.style.setProperty("--card-ry", `${rotateY.toFixed(2)}deg`);
      if (light) {
        // The screenshot is centred in the cell.
        const lightX = clamp(x - box.mediaInset, box.mediaWidth - 1);
        light.style.transform = `translateX(${lightX.toFixed(1)}px)`;
      }
    };

    const track = (event: PointerEvent) => {
      if (!box) return;
      pointerX = event.pageX;
      pointerY = event.pageY;
      if (!frame) frame = requestAnimationFrame(render);
    };

    const enter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (!window.matchMedia(TILT_QUERY).matches) return;
      const rect = cell.getBoundingClientRect();
      const mediaWidth = media?.offsetWidth ?? rect.width;
      box = {
        left: rect.left + window.scrollX,
        top: rect.top + window.scrollY,
        width: rect.width,
        height: rect.height,
        mediaInset: (rect.width - mediaWidth) / 2,
        mediaWidth,
      };
      tilt.style.willChange = "transform";
      // Ease in first, then drop the transition so the tilt tracks instantly.
      timer = window.setTimeout(() => {
        tilt.dataset.tracking = "";
      }, ENTER_MS);
      track(event);
    };

    const leave = () => {
      box = null;
      cancelAnimationFrame(frame);
      frame = 0;
      window.clearTimeout(timer);
      delete tilt.dataset.tracking;
      tilt.style.removeProperty("--card-rx");
      tilt.style.removeProperty("--card-ry");
      tilt.style.willChange = "";
    };

    cell.addEventListener("pointerenter", enter);
    cell.addEventListener("pointermove", track, { passive: true });
    cell.addEventListener("pointerleave", leave);
    return () => {
      leave();
      cell.removeEventListener("pointerenter", enter);
      cell.removeEventListener("pointermove", track);
      cell.removeEventListener("pointerleave", leave);
    };
  }, []);

  return { cellRef, tiltRef };
}
