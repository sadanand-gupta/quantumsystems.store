"use client";

import { track } from "@/lib/track";

type Kind = "call" | "whatsapp" | "directions";
const EVENT = { call: "click_call", whatsapp: "click_whatsapp", directions: "click_directions" } as const;

/**
 * Anchor for call / WhatsApp / directions that records a conversion event.
 * Kept tiny so pages stay server-rendered.
 */
export function ContactLink({
  kind,
  href,
  label,
  className,
  tabIndex,
  children,
}: {
  kind: Kind;
  href: string;
  label?: string;
  className?: string;
  tabIndex?: number;
  children: React.ReactNode;
}) {
  const external = kind !== "call";
  return (
    <a
      href={href}
      className={className}
      tabIndex={tabIndex}
      // `label` is the analytics tag only. The link text is the accessible name
      // (an aria-label that differs from the visible text fails WCAG 2.5.3).
      data-track={label}
      onClick={() => track(EVENT[kind], { location: label })}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
