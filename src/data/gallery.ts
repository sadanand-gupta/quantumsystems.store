/**
 * Image gallery (home page marquee + slider sets). Uses every optimised image in
 * public/images/services so nothing in the asset folder sits unused.
 *
 * These are illustrative images from the client's old website (see docs/ASSET-MANIFEST.md),
 * NOT photos of our shops: alt text describes what is shown, never "our workshop".
 * Each item links to the page that covers that search intent, with a descriptive label.
 */
import type { Slide } from "@/components/ui/ImageSlider";

export type GalleryItem = { src: string; alt: string; label: string; href: string; fit?: "cover" | "contain" };

export const gallery: GalleryItem[] = [
  { src: "/images/services/laptop-repair.webp", alt: "Opened laptop with internal components exposed for repair", label: "Laptop repair & service", href: "/services/laptop-repair" },
  { src: "/images/services/chip-level-repair.webp", alt: "Soldering a component on a laptop motherboard", label: "Chip-level motherboard repair", href: "/services/chip-level-motherboard-repair" },
  { src: "/images/services/refurbished-laptops.webp", alt: "Refurbished laptops lined up for sale", label: "Second-hand & refurbished laptops", href: "/refurbished-laptops" },
  { src: "/images/services/desktop-repair.webp", alt: "Desktop computer motherboard being repaired", label: "Desktop & PC repair", href: "/services/desktop-repair" },
  { src: "/images/services/mac-repair.webp", alt: "MacBook opened for repair", label: "MacBook repair", href: "/services/mac-repair" },
  { src: "/images/services/laptop-rental.webp", alt: "Laptop available on rent", label: "Laptop on rent", href: "/rentals" },
  { src: "/images/services/operating-systems.webp", alt: "Windows, Linux and macOS logos", label: "Windows installation", href: "/services/windows-installation-virus-removal", fit: "contain" },
  { src: "/images/services/antivirus.webp", alt: "Antivirus software boxes", label: "Antivirus & virus removal", href: "/services/windows-installation-virus-removal", fit: "contain" },
  { src: "/images/services/printer-repair.webp", alt: "Printer being serviced", label: "Printer repair", href: "/services/printer-repair" },
  { src: "/images/services/nas-server.webp", alt: "Storage drives and server equipment", label: "Data recovery & NAS", href: "/services/data-recovery" },
  { src: "/images/services/new-laptops.webp", alt: "New laptops on display", label: "New laptops & desktops", href: "/refurbished-laptops" },
  { src: "/images/services/ms-office.webp", alt: "Microsoft Office app icons", label: "MS Office installation", href: "/services/software-it-support", fit: "contain" },
  { src: "/images/services/adobe.webp", alt: "Adobe Creative Cloud app icons", label: "Adobe software setup", href: "/services/software-it-support" },
  { src: "/images/services/projector-rental.webp", alt: "HD projectors available on rent", label: "Projector rental", href: "/rentals" },
  { src: "/images/services/desktop-rental.webp", alt: "Desktop computer available on rent", label: "Desktop rental", href: "/rentals" },
  { src: "/images/services/mac-rental.webp", alt: "MacBook Pro laptops available on rent", label: "MacBook & iMac rental", href: "/rentals" },
  { src: "/images/services/network-rental.webp", alt: "Network switch with cables", label: "Network switch & server rental", href: "/rentals" },
  { src: "/images/services/cctv-camera.webp", alt: "CCTV camera mounted on an outside wall", label: "CCTV installation & service", href: "/services/cctv-installation-service" },
  { src: "/images/services/interactive-panel.webp", alt: "Illustration of an interactive panel on a stand showing a graph and charts", label: "Interactive panels", href: "/services/interactive-panel-service" },
  { src: "/images/services/cctv-dome.webp", alt: "Dome CCTV camera close up", label: "CCTV cameras", href: "/services/cctv-installation-service" },
];

const pick = (...srcs: string[]): Slide[] =>
  srcs.map((s) => {
    const g = gallery.find((x) => x.src === `/images/services/${s}.webp`)!;
    return { src: g.src, alt: g.alt, caption: g.label, href: g.href, fit: g.fit };
  });

/** Home hero slider. Slide 1 is the LCP image (same as the old static hero). */
export const heroSlides: Slide[] = [
  { src: "/images/business/laptops-hero.webp", alt: "Laptops serviced and sold at Quantum Systems", caption: "Laptop sales & service, all brands", href: "/services" },
  ...pick("chip-level-repair", "refurbished-laptops", "mac-repair", "laptop-rental", "cctv-camera", "interactive-panel"),
];

/** Per-service image sets (service page sidebar). Services not listed show their single image. */
export const serviceGalleries: Record<string, Slide[]> = {
  "software-it-support": pick("operating-systems", "antivirus", "ms-office", "adobe", "nas-server"),
  "windows-installation-virus-removal": pick("operating-systems", "antivirus", "ms-office"),
  "cctv-installation-service": pick("cctv-camera", "cctv-dome"),
  "data-recovery": pick("nas-server", "desktop-repair", "laptop-repair"),
};

export const salesSlides: Slide[] = pick("refurbished-laptops", "new-laptops");
export const rentalSlides: Slide[] = pick("laptop-rental", "mac-rental", "projector-rental", "desktop-rental", "network-rental");
