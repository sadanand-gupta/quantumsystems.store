"use client";

import { useState } from "react";

/**
 * FAQ accordion that shows the first `initial` questions and a "See more" button for the rest.
 * Every question stays in the HTML (extras use the `hidden` attribute), so crawlers and the
 * FAQ JSON-LD still match the page content.
 */
export function FaqAccordion({ faqs, initial = 3 }: { faqs: { q: string; a: string }[]; initial?: number }) {
  const [all, setAll] = useState(false);
  const extra = faqs.length - initial;
  return (
    <div>
      <div className="divide-y divide-line rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
        {faqs.map((f, i) => (
          <details key={f.q} hidden={!all && i >= initial} className="group px-5 py-5 sm:px-7 [&[open]]:bg-brand-50/40">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-semibold">{f.q}</h3>
              <span aria-hidden className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-brand-700 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      {extra > 0 && (
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 shadow-[var(--shadow-card)] transition-colors hover:border-brand-100 hover:bg-brand-50"
          >
            <span aria-hidden>{all ? "−" : "+"}</span>
            {all ? "See less" : `See more (${extra})`}
          </button>
        </div>
      )}
    </div>
  );
}
