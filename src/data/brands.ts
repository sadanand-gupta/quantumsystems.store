/**
 * Brand repair pages for searches like "Dell laptop service center Pattabiram" or "HP laptop repair Avadi".
 * Quantum Systems is INDEPENDENT. Every page says so and points warranty repairs to the brand.
 * Brands are the ones the old site lists as sold and serviced. Model-line names are public facts.
 */
export type Brand = {
  slug: string;
  name: string;
  /** The company behind the brand, when it differs from `name` (warranty and trademark wording). */
  maker?: string;
  lines: string[];
  common: string[];
  note: string;
  /** Optional detailed repair list, shown as its own section (keyword pass 24-Dec-2026). */
  repairs?: { title: string; items: string[] };
  /** Brand-specific FAQs added after the shared ones. No prices or turnaround promises. */
  faqs?: { q: string; a: string }[];
};

export const brands: Brand[] = [
  {
    slug: "dell-laptop-repair",
    name: "Dell",
    lines: ["Inspiron", "Vostro", "Latitude", "XPS", "G-series"],
    common: ["Not charging or battery not detected", "Hinge and palm-rest cracks", "Display lines or no display", "Keyboard failures", "Slow performance (SSD upgrade)"],
    note: "Dell Inspiron and Vostro laptops are very common in homes and small offices, and Latitude in businesses. We service all of them.",
  },
  {
    slug: "hp-laptop-repair",
    name: "HP",
    lines: ["Pavilion", "HP 14/15 series", "Victus", "OMEN", "EliteBook", "ProBook"],
    common: ["Hinge breaking the casing", "Overheating and fan noise", "Charging-port and adapter faults", "Screen replacement", "Windows and boot problems"],
    note: "Hinge damage on many consumer HP models can crack the casing if left alone. Bring it in early.",
  },
  {
    slug: "lenovo-laptop-repair",
    name: "Lenovo",
    lines: ["IdeaPad", "ThinkPad", "ThinkBook", "Legion", "Yoga"],
    common: ["Keyboard replacement", "Battery and charging problems", "Display and hinge faults", "Motherboard / no-power faults", "SSD and RAM upgrades"],
    note: "ThinkPads are popular as refurbished business laptops. Ask us about availability as well as repairs.",
  },
  {
    slug: "acer-laptop-repair",
    name: "Acer",
    lines: ["Aspire", "Nitro", "Swift", "Extensa", "TravelMate"],
    common: ["No power / no display", "Overheating on gaming models", "Screen and hinge repair", "Keyboard replacement", "Windows reinstallation"],
    note: "Acer Aspire and Extensa are common budget laptops, and Nitro gaming laptops often come in for overheating.",
  },
  {
    slug: "asus-laptop-repair",
    name: "ASUS",
    lines: ["VivoBook", "ZenBook", "TUF Gaming", "ROG", "ExpertBook"],
    common: ["Motherboard / dead-laptop faults", "Overheating on TUF and ROG models", "Screen replacement", "Battery and charging faults", "Keyboard replacement"],
    note: "Dead ASUS laptops can often be revived with chip-level motherboard repair instead of a full board replacement.",
  },
  {
    slug: "macbook-repair",
    name: "Apple MacBook",
    maker: "Apple",
    lines: ["MacBook Air", "MacBook Pro", "MacBook Neo", "iMac"],
    common: ["Battery and charging problems", "Display problems", "Keyboard and trackpad faults", "Logic-board diagnosis", "macOS installation and data issues"],
    note: "Independent MacBook service. We are not an Apple Authorised Service Provider. For AppleCare or warranty repairs, contact Apple.",
    // Keywords from the client's MacBook_Keyword_Rankings.xlsx (24-Dec-2026).
    repairs: {
      title: "MacBook repairs we do",
      items: [
        "MacBook Pro repair and MacBook Air service", "MacBook Neo repair",
        "MacBook screen replacement for broken screens", "Cracked MacBook screen repair", "MacBook Retina display replacement",
        "MacBook Pro display replacement",
        "MacBook Air broken screen repair",
        "MacBook screen flickering fix",
        "Original MacBook display replacement (availability depends on the model)",
        "MacBook battery replacement",
        "MacBook battery not charging, or charger not working",
        "MacBook charging port repair",
        "MacBook keyboard replacement and MacBook keyboard repair",
        "MacBook trackpad not working repair",
        "MacBook motherboard repair (logic board) and MacBook chip level service",
        "MacBook liquid damage repair and water damage fix",
        "MacBook not switching on",
        "MacBook overheating issues fix",
        "MacBook SSD upgrade / RAM upgrade (models with upgradeable parts)",
        "MacBook data recovery service",
      ],
    },
    faqs: [
      { q: "Where can I get MacBook repair near me?", a: "At our Pattabiram and Ashok Nagar shops in Chennai. Both are independent MacBook repair centers that also handle other Apple laptop repairs, from screens and batteries to logic boards." },
      { q: "How much does MacBook screen replacement cost?", a: "It depends on the exact model (MacBook Air, MacBook Pro, screen size and year) and whether you choose an original display. We don't publish fixed prices: send the model number on WhatsApp and we'll give you an estimate." },
      { q: "What is the MacBook Air battery price?", a: "The price depends on the MacBook Air model and year. Share the model (Apple menu → About This Mac) on WhatsApp and we'll confirm the battery and the estimate." },
      { q: "Do you offer affordable, low price MacBook repair?", a: "We keep MacBook repair affordable by finding the exact fault first and, where possible, repairing the logic board at chip level instead of replacing it. You get a transparent estimate before any work starts." },
      { q: "Can you do same day MacBook repair?", a: "Tell us when you contact us that you need it quickly. After diagnosis we'll tell you whether it can be done the same day; that depends on the fault and whether the part is in stock." },
      { q: "Do you use original MacBook displays and parts?", a: "We use genuine spare parts. Tell us if you want an original MacBook display and we'll check availability for your model before quoting." },
      { q: "Is there a MacBook Air service center near me?", a: "Our Pattabiram and Ashok Nagar shops service MacBook Air and MacBook Pro models as an independent repair center (not an Apple Authorised Service Provider). Send your model and the problem on WhatsApp before you visit." },
      { q: "My MacBook is not switching on. Can you repair it?", a: "Often, yes. A MacBook that won't switch on can have a charger, battery or logic-board fault. We diagnose it and, where possible, repair the board at chip level." },
      { q: "My MacBook battery is not charging. Is it the charger?", a: "It can be the charger, the cable, the charging port, the battery or the logic board's charging circuit. We test each part, so you replace only what has failed." },
      { q: "Can you do MacBook chip level service and water damage repair?", a: "Yes. After a liquid spill, switch the MacBook off and bring it in quickly. We clean the logic board and repair corroded components at chip level, and recover your data if needed." },
      { q: "Can you upgrade the SSD or RAM in my MacBook?", a: "Only on models with upgradeable parts. In most recent MacBooks the SSD and RAM are built into the logic board. Send us your model and we'll tell you what's possible." },
      { q: "Do you have experienced MacBook technicians?", a: "Yes. Our technicians do chip-level repair with BGA rework stations and oscilloscopes, and our team has 20 years of experience in computer troubleshooting. We explain every repair before starting." },
      { q: "Why choose Quantum Systems as your MacBook repair center?", a: "For quality service: diagnosis before any work, a clear estimate, genuine spare parts, chip-level logic-board repair and technicians with 20 years of experience. Both our Pattabiram and Ashok Nagar shops are MacBook service centers for out-of-warranty repairs." },
    ],
  },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
