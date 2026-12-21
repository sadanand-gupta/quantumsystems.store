import Image from "next/image";
import type { Accessory } from "@/data/accessories";
import { ContactLink } from "./ContactLink";
import { productMessage, whatsappLink } from "@/lib/whatsapp";

/**
 * Auto-scrolling accessories strip (pure CSS). Each card opens a WhatsApp enquiry for that item.
 * The list is repeated so one half is always wider than the screen; the second half only makes the
 * loop seamless and is hidden from screen readers and the keyboard. Pauses on hover/focus; with
 * reduced motion it becomes a normal horizontal scroller.
 */
export function AccessoriesMarquee({ items }: { items: Accessory[] }) {
  const half = [...items, ...items];
  const card = (a: Accessory, i: number, copy: boolean) => (
    <li key={`${copy ? "b" : "a"}-${i}`} className="w-56 shrink-0 sm:w-64">
      <ContactLink
        kind="whatsapp"
        href={whatsappLink(productMessage(a.message))}
        label={`Accessories: ${a.label}`}
        tabIndex={copy ? -1 : undefined}
        className="group block overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-lift)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-soft">
          <Image src={a.image} alt={copy ? "" : `${a.label} illustration`} fill unoptimized sizes="256px" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
        </div>
        <span className="block px-4 py-3">
          <span className="block text-sm font-bold leading-snug text-ink group-hover:text-brand-700">{a.label}</span>
          <span className="block text-xs text-muted">{a.detail}</span>
        </span>
      </ContactLink>
    </li>
  );

  return (
    <div className="marquee relative overflow-hidden motion-reduce:overflow-x-auto">
      <div className="marquee-track flex w-max py-2" style={{ animationDuration: "45s" }}>
        <ul className="flex gap-5 pr-5">{half.map((a, i) => card(a, i, false))}</ul>
        <ul className="flex gap-5 pr-5 motion-reduce:hidden" aria-hidden>{half.map((a, i) => card(a, i, true))}</ul>
      </div>
    </div>
  );
}
