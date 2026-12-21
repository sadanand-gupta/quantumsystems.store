/**
 * Laptop accessories shown in the home-page strip (between the hero and the brand strip).
 * Images are original illustrations in public/images/accessories (not product photos): replace
 * them with real shop photos of the same file name when the client sends them.
 * No prices, brands or stock claims here: availability is confirmed on WhatsApp.
 */
export type Accessory = { slug: string; label: string; detail: string; image: string; message: string };

/** Repair/fitting pages that go with the accessories (internal links under the strip). */
export const accessoryServiceLinks = [
  { label: "Battery & charging repair", href: "/services/laptop-battery-charging-repair" },
  { label: "Screen replacement", href: "/services/laptop-screen-replacement" },
  { label: "Keyboard replacement", href: "/services/laptop-keyboard-replacement" },
  { label: "SSD & RAM upgrade", href: "/services/laptop-ssd-ram-upgrade" },
  { label: "Data recovery", href: "/services/data-recovery" },
  { label: "Windows & virus removal", href: "/services/windows-installation-virus-removal" },
] as const;

export const accessories: Accessory[] = [
  { slug: "laptop-batteries", label: "Laptop Batteries", detail: "Replacement batteries", image: "/images/accessories/battery.svg", message: "laptop batteries" },
  { slug: "chargers-adapters", label: "Chargers & Adapters", detail: "For all major brands", image: "/images/accessories/charger.svg", message: "laptop chargers and adapters" },
  { slug: "keyboards-mouse", label: "Keyboards & Mouse", detail: "Laptop and desktop", image: "/images/accessories/keyboard.svg", message: "keyboards and mouse" },
  { slug: "ram-ssd", label: "RAM & SSD", detail: "Speed up an older laptop", image: "/images/accessories/ram.svg", message: "RAM and SSD upgrades" },
  { slug: "laptop-screens", label: "Laptop Screens", detail: "Display replacement", image: "/images/accessories/screen.svg", message: "laptop screens" },
  { slug: "software-licences", label: "Data Recovery Software & Antivirus Licences", detail: "Protect and recover your data", image: "/images/accessories/software.svg", message: "data recovery software and antivirus licences" },
];
