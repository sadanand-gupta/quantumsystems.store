import Image from "next/image";
import type { ClientLogo } from "@/data/clients";

/**
 * Auto-scrolling client logo strip (pure CSS). The first list is the
 * real content; the repeat only makes the loop seamless and is hidden from assistive tech.
 * With reduced motion it stops and becomes a normal horizontal scroller.
 */
export function ClientLogos({ items }: { items: ClientLogo[] }) {
  const logo = (c: ClientLogo, key: string, copy: boolean) => (
    <li key={key} className="grid h-24 w-44 shrink-0 place-items-center rounded-2xl border border-line bg-white px-5 shadow-[var(--shadow-card)] sm:w-52">
      <Image
        src={c.src}
        alt={copy ? "" : `${c.name} logo`}
        width={c.w}
        height={c.h}
        sizes="180px"
        className="max-h-[4.25rem] w-auto max-w-full object-contain transition-transform duration-300 hover:scale-105"
      />
    </li>
  );
  const list = (copy: boolean) => [...items, ...items].map((c, i) => logo(c, `${copy ? "b" : "a"}-${i}`, copy));
  return (
    <div className="marquee relative overflow-hidden motion-reduce:overflow-x-auto">
      <div className="marquee-track flex w-max py-2" style={{ animationDuration: "40s" }}>
        <ul className="flex gap-5 pr-5">{list(false)}</ul>
        <ul className="flex gap-5 pr-5 motion-reduce:hidden" aria-hidden>{list(true)}</ul>
      </div>
    </div>
  );
}
