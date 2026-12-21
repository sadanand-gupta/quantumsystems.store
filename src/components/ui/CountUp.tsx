"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Number that counts up when it scrolls into view. The server renders the final value and it stays
 * that value unless the count-up actually starts, so crawlers, no-JS visitors, reduced-motion users
 * and any script failure all show the real number, never 0. Digits use tabular figures so
 * the text doesn't jiggle while counting.
 */
export function CountUp({ to, from = 0, prefix = "", suffix = "", duration = 1800 }: { to: number; from?: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let raf = 0;
    let safety: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setValue(from); // only now, while the number is on screen: until then the real value stays
        // If animation frames never run (throttled tab, script trouble) the real number still appears.
        safety = setTimeout(() => setValue(to), duration + 600);
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 3); // ease-out
          setValue(Math.round(from + (to - from) * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
          else clearTimeout(safety);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(safety); };
  }, [to, from, duration]);

  return <span ref={ref} className="tabular-nums">{prefix}{value}{suffix}</span>;
}
