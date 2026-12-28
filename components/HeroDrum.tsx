'use client';

import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export type DrumImage = {
  src: string;
  alt: string;
  /** Optional line shown under the drum while this face is in front. */
  caption?: string;
};

export type HeroDrumProps = {
  images: DrumImage[];
  /** Largest edge length of each face in px. The rendered edge is
   *  clamp(140, 0.48 * the width of the nearest size container, size), so it shrinks
   *  on narrow screens. Put the drum in an element with `container-type: inline-size`
   *  (the hero slot does); with none, cqw falls back to the viewport width. */
  size?: number;
  /** Degrees between faces while the drum is still an arc. */
  spread?: number;
  /** Requested radius in px. Floored automatically so faces can never intersect. */
  radius?: number;
  perspective?: number;
  /** Blur in px applied one step off-centre. */
  blur?: number;
  /** Dim 0..1 applied one step off-centre. */
  dim?: number;
  /** Cursor sensitivity. 1 = full sweep reaches the end faces. */
  gain?: number;
  /** Spring stiffness for the settle. Higher = snappier. */
  stiffness?: number;
  /** Settle onto the nearest face when the cursor stops moving. */
  snap?: boolean;
  showDots?: boolean;
  showCaption?: boolean;
  /** On touch devices, play one slow rotation when scrolled into view. */
  autoPreview?: boolean;
  className?: string;
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function HeroDrum({
  images,
  size = 214,
  spread = 52,
  radius = 260,
  perspective = 1150,
  blur = 2.4,
  dim = 0.45,
  gain = 0.85,
  stiffness = 170,
  snap = true,
  showDots = true,
  showCaption = true,
  autoPreview = true,
  className = '',
}: HeroDrumProps) {
  const n = images.length;
  const home = Math.floor(n / 2);

  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useRef(false);
  const touchClose = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Rendered edge length. CSS sizes the faces (so the first paint is already right
  // and nothing jumps after hydration); this mirrors it for the geometry maths.
  const [px, setPx] = useState(size);
  const [active, setActive] = useState(home);
  const [open, setOpen] = useState(false);

  // Animation state lives in a ref so frames never trigger React renders.
  const A = useRef({ o: 0, oT: 0, x: 0, v: 0, xT: 0, last: 0, t: 0, raf: 0, hover: false });

  // ---- geometry ----------------------------------------------------------
  const isWrap = n * spread >= 350;
  const step = isWrap ? 360 / n : spread;
  const minRadius = px / 2 / Math.tan((step * Math.PI) / 360);
  // Scale the requested radius with the rendered face so the fan keeps its proportions on
  // narrow screens. Within 1px of the size prop (sub-pixel layout) the radius prop is used
  // verbatim, so full-size layouts never drift off it.
  const R =
    Math.abs(px - size) <= 1
      ? Math.max(radius, minRadius * 1.02)
      : Math.max((radius * px) / size, minRadius * 1.02);

  const wrapD = useCallback(
    (d: number) => {
      while (d > n / 2) d -= n;
      while (d < -n / 2) d += n;
      return d;
    },
    [n],
  );

  const limit = useCallback(
    (v: number) => (isWrap ? v : clamp(v, -home * step, (n - 1 - home) * step)),
    [isWrap, home, step, n],
  );

  // ---- draw --------------------------------------------------------------
  const draw = useCallback(() => {
    const a = A.current;
    const o = a.o;
    const ste = step * o;
    const Re = R * o;
    const pos = home + a.x / step;
    const base = home * ste + a.x * o;

    if (ringRef.current) {
      ringRef.current.style.transform = `translateZ(${-Re}px) rotateY(${-base}deg)`;
    }

    const maxd = Math.max(1, n - 1 - home, home);
    cardRefs.current.forEach((c, i) => {
      if (!c) return;
      let d = i - pos;
      if (isWrap) d = wrapD(d);
      const ad = Math.abs(d);
      const rest = Math.abs(i - home) / maxd;
      const oi = clamp(o * 1.5 - rest * 0.5, 0, 1);
      const hidden = ad > 2.8 || Math.abs(d * step) > 104;

      c.style.transform = `rotateY(${i * ste}deg) translateZ(${Re}px)`;
      c.style.opacity = hidden
        ? '0'
        : String((i === home ? 1 : oi) * (1 - Math.min(0.5, ad * 0.14)));
      c.style.filter = hidden
        ? 'none'
        : `blur(${ad * blur * o}px) saturate(${1 - Math.min(0.55, ad * dim)})`;
      const veil = c.querySelector<HTMLElement>('[data-veil]');
      if (veil) veil.style.opacity = String(Math.min(0.9, ad * dim) * o);
      c.dataset.lead = ad < 0.4 && o > 0.6 ? 'true' : 'false';
    });

    const next = ((Math.round(pos) % n) + n) % n;
    setActive((prev) => (prev === next ? prev : next));
  }, [step, R, home, n, isWrap, wrapD, blur, dim]);

  // ---- frame loop --------------------------------------------------------
  const tick = useCallback(
    (now: number) => {
      const a = A.current;
      const dt = Math.min(0.032, (now - (a.t || now)) / 1000);
      a.t = now;

      if (reduced.current) {
        a.o = a.oT;
        a.x = a.xT;
        a.v = 0;
      } else {
        a.o += (a.oT - a.o) * 0.16;
        if (snap && a.hover && now - a.last > 130) {
          a.xT = limit(Math.round(a.xT / step) * step);
        }
        const k = stiffness;
        const c = 2 * Math.sqrt(k) * 0.88;
        a.v += (-k * (a.x - a.xT) - c * a.v) * dt;
        a.x += a.v * dt;
      }

      draw();

      const still =
        Math.abs(a.x - a.xT) < 0.02 && Math.abs(a.v) < 0.6 && Math.abs(a.o - a.oT) < 0.002;
      if (still && a.oT === 0) {
        a.o = 0;
        a.x = a.xT;
        a.v = 0;
        draw();
        a.raf = 0;
        return;
      }
      a.raf = requestAnimationFrame(tick);
    },
    [draw, snap, limit, step, stiffness],
  );

  const run = useCallback(() => {
    const a = A.current;
    if (!a.raf) {
      a.t = 0;
      a.raf = requestAnimationFrame(tick);
    }
  }, [tick]);

  // ---- interaction -------------------------------------------------------
  const openUp = useCallback(() => {
    const a = A.current;
    a.hover = true;
    a.oT = 1;
    setOpen(true);
    cardRefs.current.forEach((c) => {
      if (c) c.style.willChange = 'transform, opacity, filter';
    });
    run();
  }, [run]);

  const closeDown = useCallback(() => {
    const a = A.current;
    a.hover = false;
    a.oT = 0;
    a.xT = 0;
    setOpen(false);
    run();
    window.setTimeout(() => {
      if (!A.current.hover) {
        cardRefs.current.forEach((c) => {
          if (c) c.style.willChange = 'auto';
        });
      }
    }, 700);
  }, [run]);

  const scrubTo = useCallback(
    (clientX: number) => {
      const el = stageRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const xn = clamp((clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
      const span = isWrap ? (n * step) / 2 : ((n - 1) * step) / 2;
      A.current.xT = limit(xn * gain * span);
      A.current.last = performance.now();
      run();
    },
    [isWrap, n, step, gain, limit, run],
  );

  // Read the CSS-driven face size back before paint and whenever the stage resizes.
  useLayoutEffect(() => {
    const card = cardRefs.current[home];
    if (!card) return;
    const read = () => {
      const w = card.offsetWidth;
      if (w > 0) setPx((prev) => (prev === w ? prev : w));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(card);
    return () => ro.disconnect();
  }, [home]);

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    draw();
    return () => {
      // A is a plain object in a ref (never a DOM node), so reading it at cleanup time is intended.
      // eslint-disable-next-line react-hooks/exhaustive-deps
      if (A.current.raf) cancelAnimationFrame(A.current.raf);
      if (touchClose.current) clearTimeout(touchClose.current);
    };
  }, [draw]);

  // One-shot preview on touch devices, so the effect isn't invisible on mobile.
  useEffect(() => {
    if (!autoPreview) return;
    const el = stageRef.current;
    if (!el || window.matchMedia('(hover: hover)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        openUp();
        window.setTimeout(() => {
          A.current.xT = limit(-step);
          A.current.last = performance.now();
          run();
        }, 650);
        window.setTimeout(() => {
          A.current.xT = 0;
          A.current.last = performance.now();
          run();
        }, 1700);
        window.setTimeout(closeDown, 2600);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoPreview, openUp, closeDown, limit, step, run]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (!A.current.hover) return;
    scrubTo(e.clientX);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    if (touchClose.current) clearTimeout(touchClose.current);
    if (!A.current.hover) openUp();
    scrubTo(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    touchClose.current = setTimeout(closeDown, 2500);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    if (!A.current.hover) openUp();
    A.current.xT = limit(A.current.xT + (e.key === 'ArrowRight' ? 1 : -1) * step);
    A.current.last = performance.now() - 400;
    run();
  };

  const caption = images[active]?.caption;
  const hasCaption = showCaption && images.some((im) => !!im.caption);
  const hasRow = showDots || hasCaption;

  // CSS-driven face size: no JS needed for the first paint.
  const faceCss = `clamp(140px, 48cqw, ${size}px)`;
  // Room below the scene only for what is rendered: mt-7 (28) + dots (5) + gap-3 (12) + caption line (14).
  const rowReserve = hasRow ? 28 + (showDots ? 5 : 0) + (showDots && hasCaption ? 12 : 0) + (hasCaption ? 14 : 0) : 0;

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      role="group"
      aria-roledescription="carousel"
      aria-label="Portrait gallery"
      className={`relative flex select-none flex-col items-center outline-none ${className}`}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') openUp();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') closeDown();
      }}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onFocus={openUp}
      onBlur={closeDown}
      onKeyDown={onKeyDown}
      style={{ minHeight: `calc(${faceCss} + 6px + ${rowReserve}px)` }}
    >
      <div
        ref={sceneRef}
        className="relative [transform-style:preserve-3d]"
        style={{ perspective: `${perspective}px`, width: `calc(${faceCss} + 6px)`, height: `calc(${faceCss} + 6px)` }}
      >
        <div ref={ringRef} className="absolute inset-0 [transform-style:preserve-3d]">
          {images.map((img, i) => (
            <div
              key={`${img.src}-${i}`}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              data-lead="false"
              className="group absolute left-1/2 top-1/2 overflow-hidden rounded-[4px] border border-[rgba(217,182,92,0.18)] bg-[#0e130c] shadow-[0_20px_55px_rgba(0,0,0,0.6)] [backface-visibility:hidden] data-[lead=true]:border-[rgba(217,182,92,0.6)]"
              style={{
                width: faceCss,
                height: faceCss,
                marginTop: `calc(${faceCss} / -2)`,
                marginLeft: `calc(${faceCss} / -2)`,
                // Server markup shows only the home face; draw() takes over from here.
                opacity: i === home ? 1 : 0,
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={`${size}px`}
                priority={i === home}
                draggable={false}
                className="object-cover"
              />
              <span
                data-veil
                className="pointer-events-none absolute inset-0 bg-[#0b0f09] opacity-0"
              />
              <i className="pointer-events-none absolute left-2 top-2 z-10 h-3.5 w-3.5 border-l border-t border-[rgba(217,182,92,0.75)] opacity-0 transition-opacity duration-300 group-data-[lead=true]:opacity-100" />
              <i className="pointer-events-none absolute bottom-2 right-2 z-10 h-3.5 w-3.5 border-b border-r border-[rgba(217,182,92,0.75)] opacity-0 transition-opacity duration-300 group-data-[lead=true]:opacity-100" />
            </div>
          ))}
        </div>
      </div>

      {hasRow && (
        <div
          className={`pointer-events-none mt-7 flex flex-col items-center gap-3 transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {showDots && (
            <div className="flex gap-[7px]">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`h-[5px] w-[5px] rounded-full transition-all duration-300 ${
                    i === active ? 'scale-150 bg-[#d9b65c]' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
          )}
          {showCaption && caption && (
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9ba592]">
              {caption}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
