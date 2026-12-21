"use client";

import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";

export type Review = { name: string; text: string; rating?: number; source?: string };

/** Reviews on screen at once: 1 on mobile, 2 on tablet (md), 3 on desktop (lg). Mirrors the CSS below. */
const perViewNow = () => (window.matchMedia("(min-width: 1024px)").matches ? 3 : window.matchMedia("(min-width: 768px)").matches ? 2 : 1);

/**
 * Customer reviews: 3 across on desktop, 2 on tablet, 1 on mobile. The row slides one review every
 * `interval` ms (default 5 s) and rewinds at the end. Widths come from CSS (no layout jump on load);
 * JS only steps the position. Every review stays in the HTML. Pauses on hover/focus and does not
 * auto-play for people who prefer reduced motion (they can swipe/scroll or use the dots).
 */
export function ReviewSlider({ items, interval = 5000 }: { items: Review[]; interval?: number }) {
  const n = items.length;
  const [pv, setPv] = useState(1);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const update = () => setPv(perViewNow());
    update();
    setMounted(true);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const max = Math.max(0, n - pv); // last position that still fills the row
  const pos = Math.min(i, max);

  useEffect(() => {
    if (max === 0 || paused || reduced) return;
    const t = setInterval(() => setI((v) => (v >= max ? 0 : v + 1)), interval);
    return () => clearInterval(t);
  }, [max, paused, reduced, interval]);

  return (
    <div
      className="mx-auto mt-10 max-w-6xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden py-2 motion-reduce:overflow-x-auto">
        <ul
          className="mx-auto flex transition-transform duration-700 ease-in-out [--pv:1] md:[--pv:2] lg:[--pv:3]"
          style={{
            width: `calc(${n} * 100% / var(--pv))`,
            transform: reduced ? undefined : `translateX(-${(pos * 100) / n}%)`,
            ["--n" as string]: n,
          }}
        >
          {items.map((t, k) => (
            <li key={`${t.name}-${k}`} className="px-3" style={{ width: `${100 / n}%` }}>
              <figure className="card flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <Quote className="h-7 w-7 text-brand" aria-hidden />
                  {t.rating ? (
                    <span className="flex items-center gap-0.5" role="img" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }, (_, s) => (
                        <Star key={s} className={`h-4 w-4 ${s < t.rating! ? "fill-amber-400 text-amber-400" : "text-line"}`} aria-hidden />
                      ))}
                    </span>
                  ) : null}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink sm:text-lg">{t.text}</blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-muted">
                  — {t.name}
                  {t.source ? <span className="font-medium"> · {t.source}</span> : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      {mounted && max > 0 && (
        <div className="mt-6 flex items-center justify-center gap-2" role="group" aria-label="Choose which reviews to show">
          {Array.from({ length: max + 1 }, (_, k) => (
            <button
              key={k}
              type="button"
              aria-current={k === pos}
              aria-label={`Show reviews starting at ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-2.5 rounded-full transition-all ${k === pos ? "w-7 bg-brand-700" : "w-2.5 bg-line hover:bg-brand-100"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
