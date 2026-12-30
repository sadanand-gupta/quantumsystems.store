/**
 * Services confirmed by quantumsystems.tech ("What We Do" tabs) and the service agreement
 * (data recovery, display replacement, SSD/RAM upgrades, broken laptop repair, keypad
 * replacement, accessories). No prices, turnaround times, warranties or certifications are
 * stated anywhere; keep it that way until the client confirms them in writing. Exception: same day laptop
 * repair, Wi-Fi, sound and adapter repair are offered (owner's keyword list, confirmed 29-Dec-2026).
 */
import { repairCostFactors, repairOrReplace, type Guide } from "./content";

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  /** "setup" = CCTV and interactive panels: not a laptop repair, so left out of the laptop brand pages. Name no brands. */
  category: "repair" | "software" | "setup";
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string[];
  includes: string[];
  signs?: { title: string; items: string[] };
  faqs: { q: string; a: string }[];
  related: string[];
  /** Longer guidance sections shown after "How it works" (see repairOrReplace in content.ts). */
  guides?: Guide[];
  /** Replaces "your device model and the problem" where that wording doesn't fit. */
  shareText?: string;
};

export const services: Service[] = [
  {
    slug: "laptop-repair",
    name: "Laptop Repair & Servicing",
    navLabel: "Laptop Repair",
    category: "repair",
    image: "/images/services/laptop-repair.webp",
    imageAlt: "Technician repairing an open laptop",
    metaTitle: "Laptop Repair & Service in Chennai",
    metaDescription:
      "Laptop repair and servicing in Chennai for HP, Dell, Lenovo, Acer, ASUS and Apple: screens, keyboards, charging and motherboards. Ashok Nagar & Pattabiram.",
    summary: "Screen, keyboard, charging, overheating and software problems diagnosed and fixed.",
    intro: [
      "A laptop that won't boot, won't charge, overheats or has a broken screen holds up your work and studies. Quantum Systems repairs laptops of all major brands (HP, Dell, Lenovo, Acer, ASUS and Apple) at our Ashok Nagar and Pattabiram shops in Chennai.",
      "Every repair starts with a diagnosis. We find the actual cause, explain it to you in plain language, and give you an estimate before any work begins.",
      "Looking for a laptop repair shop, a laptop repair specialist or a laptop technician near you? Both our shops are full laptop service centers with experienced technicians, so you get laptop service, parts and upgrades in one place.",
    ],
    includes: [
      "Laptop not powering on or not booting",
      "Screen and display replacement",
      "Keyboard (keypad) and touchpad replacement",
      "Battery and charging-port problems",
      "Hinge and body damage",
      "Overheating, fan noise and cleaning",
      "SSD and RAM upgrades",
      "Laptop software repair: Windows faults, installation and virus removal",
      "Laptop Wi-Fi repair (Wi-Fi not working or dropping)",
      "Laptop sound and speaker repair",
      "Same day laptop repair for many common faults",
      "Data recovery from failed or damaged drives",
      "Laptop hardware repair, up to chip-level motherboard repair",
    ],
    signs: {
      title: "Bring your laptop in if you notice",
      items: [
        "It shuts down suddenly or gets very hot",
        "The charger light is on but the battery doesn't charge",
        "Lines, flicker or a black screen",
        "Keys not responding, or liquid spilled on the keyboard",
        "Very slow start-up or frequent freezing",
      ],
    },
    faqs: [
      { q: "Which laptop brands do you repair?", a: "We work on all major brands, including HP, Dell, Lenovo, Acer, ASUS and Apple MacBooks. If you have a less common brand, share the model and we'll confirm." },
      { q: "How much does a laptop repair cost?", a: "The laptop repair price depends on the fault and the parts needed, so we don't publish fixed prices. After diagnosis we'll give you an estimate and start work only after you approve it." },
      { q: "Will my data be safe?", a: "We don't need to access your personal files for most repairs. If a repair involves the drive or reinstalling Windows, we'll tell you beforehand. Back up important files if you can, or ask us about data backup and recovery." },
      { q: "Can I get an urgent or same day laptop repair?", a: "Yes, we do urgent and same day laptop repair. Call or WhatsApp us with the model and the problem, and come in early in the day if you can. Motherboard faults, or a part that has to be ordered, can take longer; we'll tell you after diagnosis." },
      { q: "My laptop is not working. What should I do?", a: "Note what it does: no lights, lights but no display, a beep, or an error message. Try the charger in another socket, then stop if nothing changes. Bring the laptop and its charger to our Pattabiram or Ashok Nagar shop, and we'll find out which part or which software has failed." },
      { q: "Do you do both laptop hardware repair and laptop software repair?", a: "Yes. Our laptop troubleshooting service starts by finding out which one it is, because the same symptom can come from a failed part or from Windows. We then repair the hardware, fix the software, or both, after you approve the estimate." },
      { q: "Laptop Wi-Fi not working: can you fix it?", a: "Yes, we repair laptop Wi-Fi problems. If other devices connect to the same network, the cause is usually in the laptop: a setting, a driver, or the Wi-Fi card or its antenna. We fix the settings or driver, or replace the faulty part, after you approve the estimate." },
      { q: "Can you fix a laptop sound problem?", a: "Yes, we repair laptop sound and speaker problems. No sound, crackling or very low sound can come from Windows sound settings, the audio driver, the speakers or the headphone jack. Try headphones first: if they work, the speakers are the likely cause. We find the cause, then fix the driver or replace the faulty part." },
      { q: "How do you keep laptop repair affordable?", a: "We offer affordable laptop repair by testing before replacing anything and repairing the faulty part where we can, instead of changing the whole board. If you're looking for low price laptop repair, ask us for the options for your model. You see the estimate first and decide." },
      { q: "What should I bring with the laptop?", a: "The laptop, its charger, and details of the problem (when it started, any error messages). For software work, have your login password ready." },
      { q: "Is it worth repairing an old laptop?", a: "Often, yes. A single failed part such as the screen, battery or keyboard can be replaced, and an SSD and RAM upgrade can make an older laptop faster. Replacing makes more sense when the estimate is close to the price of a comparable laptop or parts for your model aren't available. We give you the estimate first, so you can decide." },
    ],
    related: ["chip-level-motherboard-repair", "laptop-screen-replacement", "laptop-battery-charging-repair", "laptop-overheating-service"],
    guides: [repairOrReplace, repairCostFactors],
  },
  {
    slug: "chip-level-motherboard-repair",
    name: "Chip-Level & Motherboard Repair",
    navLabel: "Chip-Level Repair",
    category: "repair",
    image: "/images/services/chip-level-repair.webp",
    imageAlt: "Soldering a component on a laptop motherboard",
    metaTitle: "Chip-Level Motherboard Repair, Chennai",
    metaDescription:
      "Chip-level laptop motherboard repair in Chennai: faulty ICs, power circuits and GPU faults diagnosed at component level. Ashok Nagar & Pattabiram.",
    summary: "Component-level motherboard diagnosis and repair, often an alternative to replacing the whole board.",
    intro: [
      "When a laptop is dead, won't power on, or has display or GPU faults, the problem is often a single failed component on the motherboard. Chip-level repair finds and replaces that component instead of replacing the whole board.",
      "Quantum Systems does board-level diagnostics on faulty ICs, broken power-supply circuits and GPU-related problems, using BGA rework stations, oscilloscopes and diagnostic tools. Where the board can be repaired, this often costs much less than a new motherboard.",
    ],
    includes: [
      "Dead laptop repair: no power, no display",
      "Laptop not turning on repair",
      "Laptop power issue fix: power-supply circuit and charging-section faults",
      "Faulty ICs and components",
      "GPU and display-circuit problems",
      "Liquid-damage assessment and board cleaning",
      "Desktop motherboard servicing",
    ],
    faqs: [
      { q: "What is chip-level repair?", a: "It means repairing the motherboard at component level, finding and replacing the specific failed chip or circuit, instead of swapping the entire board." },
      { q: "My laptop is not turning on. Can you repair it?", a: "Usually, yes. A laptop that won't turn on can have a faulty adapter, battery, power button, or a failed component in the motherboard's power circuit. We test each part, and if the motherboard is the cause, we repair it at chip level." },
      { q: "Where can I get laptop motherboard repair near me?", a: "At either Quantum Systems shop, in Pattabiram or Ashok Nagar. Both do chip-level laptop motherboard repair for all major brands, including dead laptops and power issues." },
      { q: "Can every motherboard be repaired?", a: "Not always. Some damage (for example severe liquid corrosion or a cracked board) can't be repaired reliably. We'll tell you after diagnosis whether a repair is practical." },
      { q: "Do you repair MacBook logic boards?", a: "Share your MacBook model and the fault with us and we'll tell you what we can do after inspection." },
    ],
    related: ["laptop-repair", "mac-repair", "data-recovery"],
  },
  {
    slug: "laptop-screen-replacement",
    name: "Laptop Screen & Display Replacement",
    navLabel: "Screen Replacement",
    category: "repair",
    image: "/images/services/laptop-repair.webp",
    imageAlt: "Laptop with display being serviced",
    metaTitle: "Laptop Screen Replacement in Chennai",
    metaDescription:
      "Cracked, flickering or black laptop screen? Quantum Systems replaces laptop displays for major brands in Chennai. WhatsApp your model to check availability.",
    summary: "Cracked, flickering, lined or blank laptop screens replaced.",
    intro: [
      "A cracked panel, vertical lines, flickering or a black screen with a working backlight are common laptop display faults. Many are fixed by a laptop panel replacement; some are caused by the display cable or the motherboard.",
      "We check which it is before replacing anything, then source a compatible panel for your exact model.",
    ],
    includes: [
      "Cracked laptop screen repair and broken screen replacement",
      "Display replacement for all major laptop brands",
      "Laptop LCD replacement and LED screen repair",
      "Lines, flicker and dead-pixel diagnosis",
      "Display cable and hinge-related faults",
      "Backlight / no-display diagnosis",
    ],
    faqs: [
      { q: "How do I check if my screen is available?", a: "Send us your laptop's brand and exact model number (usually on the sticker underneath) on WhatsApp. We'll check panel availability and give you an estimate." },
      { q: "How much does laptop display repair cost?", a: "It depends on your laptop model and the type of panel (size, resolution, touch or non-touch), so we don't publish fixed prices. Send the exact model on WhatsApp and we'll give you an estimate before any work." },
      { q: "Where can I get a laptop display replacement near me?", a: "At our Pattabiram and Ashok Nagar shops. We check whether the fault is the panel, the cable or the motherboard first, then replace the display with a compatible panel for your model." },
      { q: "My screen is black but the laptop seems on. Is it the screen?", a: "Not necessarily. A laptop black screen problem can come from the panel, the cable, the RAM or a motherboard fault. We diagnose it before recommending a replacement." },
      { q: "Do you do laptop LCD replacement and laptop LED screen repair?", a: "Yes. Most laptop screens are LCD panels with an LED backlight, so people use both names for the same part. If the panel is cracked or lined, we replace it. If the picture is there but very dark, we check the backlight, the cable and the board first." },
    ],
    related: ["laptop-repair", "chip-level-motherboard-repair"],
  },
  {
    slug: "laptop-keyboard-replacement",
    name: "Laptop Keyboard Replacement",
    navLabel: "Keyboard Replacement",
    category: "repair",
    image: "/images/services/laptop-repair.webp",
    imageAlt: "Laptop keyboard being serviced",
    metaTitle: "Laptop Keyboard Replacement, Chennai",
    metaDescription:
      "Laptop keys not working or liquid spilled on the keyboard? Quantum Systems replaces laptop keyboards and touchpads in Chennai: Ashok Nagar & Pattabiram.",
    summary: "Dead keys, liquid spills and worn keyboards replaced, plus touchpad repair.",
    intro: [
      "Dead keys, keys typing the wrong characters, or a keyboard that stopped working after a liquid spill are common laptop faults. Replacing the keyboard usually fixes them, but after a spill we also check the motherboard for liquid damage.",
    ],
    includes: ["Keyboard (keypad) replacement", "Laptop keyboard not working: full or partial key failure", "Liquid-spill inspection", "Touchpad repair and replacement", "Keyboard cable and connector faults"],
    faqs: [
      { q: "Where can I get laptop keyboard replacement near me?", a: "At our Pattabiram and Ashok Nagar shops. Send your laptop's model on WhatsApp and we'll check keyboard availability and give you an estimate." },
      { q: "Why is my laptop keyboard not working?", a: "If only some keys fail, dust, wear or a spill is the usual cause. If no key works, it can also be a loose keyboard cable, a driver or the motherboard. A USB keyboard helps you check: if it works, the laptop's own keyboard needs attention." },
      { q: "My laptop touchpad is not working. Can it be repaired?", a: "Usually, yes. First check that the touchpad isn't switched off with a function key or in the settings. If it still doesn't respond, the cause can be the driver, the cable, the touchpad itself or a swollen battery pressing on it from below. We check these and repair or replace the touchpad." },
      { q: "I spilled water on my laptop. What should I do?", a: "Switch it off right away, unplug it, don't try to power it on again, and bring it to us as soon as possible. Liquid can damage the motherboard as well as the keyboard." },
    ],
    related: ["laptop-repair", "chip-level-motherboard-repair"],
  },
  {
    slug: "laptop-ssd-ram-upgrade",
    name: "SSD & RAM Upgrades",
    navLabel: "SSD & RAM Upgrade",
    category: "repair",
    image: "/images/services/desktop-repair.webp",
    imageAlt: "Computer components ready for an upgrade",
    metaTitle: "Laptop SSD & RAM Upgrade in Chennai",
    metaDescription:
      "Make a slow laptop or desktop faster with an SSD or RAM upgrade. Quantum Systems checks compatibility and does upgrades in Chennai: Ashok Nagar & Pattabiram.",
    summary: "Speed up slow laptops and desktops with compatible SSD and RAM upgrades.",
    intro: [
      "On many older laptops and desktops that still use a hard disk, replacing the hard disk with an SSD is the single biggest speed improvement. Adding RAM helps when you run many programs or browser tabs at once.",
      "We check what your machine supports, recommend a sensible upgrade, and can move your existing Windows and files across where possible.",
    ],
    includes: ["Laptop SSD upgrade (HDD to SSD)", "Laptop hard disk replacement", "Laptop RAM upgrade (compatibility checked)", "Windows installation or migration", "Slow laptop speed-up service: performance clean-up and optimisation"],
    faqs: [
      { q: "Will an SSD make my laptop faster?", a: "If your laptop currently uses a hard disk (HDD), an SSD usually makes start-up and opening apps much quicker. We'll check your model first." },
      { q: "Do you do laptop hard disk replacement?", a: "Yes. If the hard disk is failing (clicking sounds, very slow opening, files that won't open), stop using it and bring the laptop in. We check whether your files can be copied first, then fit a compatible hard disk or, for better speed, an SSD." },
      { q: "Can you keep my files when upgrading?", a: "In most cases we can clone or migrate your existing drive. We'll confirm before starting." },
    ],
    related: ["laptop-repair", "desktop-repair", "software-it-support"],
  },
  {
    slug: "data-recovery",
    name: "Data Recovery",
    navLabel: "Data Recovery",
    category: "repair",
    image: "/images/services/nas-server.webp",
    imageAlt: "Storage drives and server equipment",
    metaTitle: "Laptop & Hard Disk Data Recovery Chennai",
    metaDescription:
      "Recover files from laptops that won't boot and from failed hard disks and SSDs. Data recovery in Chennai at Ashok Nagar & Pattabiram. Call or WhatsApp.",
    summary: "Getting files back from laptops that won't boot and from failing drives.",
    intro: [
      "Photos, documents and work files are often worth more than the laptop. If a laptop won't start, or a hard disk or SSD has failed or been formatted by mistake, the data can often still be recovered.",
      "Whether recovery is possible depends on the drive's condition. We inspect it and tell you honestly what can be done before going ahead.",
    ],
    includes: ["Recovering files from laptops that won't boot", "Failed or failing hard disks and SSDs", "Accidentally deleted or formatted data", "Backup and transfer to a new laptop"],
    signs: {
      title: "To give recovery the best chance",
      items: ["Stop using the drive straight away", "Don't install recovery software onto the same drive", "If the drive clicks or makes noise, switch it off and bring it in"],
    },
    faqs: [
      { q: "Where can I get laptop data recovery near me?", a: "At our Pattabiram and Ashok Nagar shops. Bring the laptop or the drive, stop using it in the meantime, and we'll tell you what can be recovered before we start." },
      { q: "Can you recover data from any drive?", a: "Not always. It depends on the type and extent of the damage. We'll assess the drive and tell you the likely outcome before you decide." },
      { q: "Is my data kept private?", a: "Your data is used only to complete the recovery you asked for. Tell us which folders matter most so we can focus on them." },
    ],
    related: ["laptop-repair", "chip-level-motherboard-repair", "laptop-ssd-ram-upgrade"],
  },
  {
    slug: "desktop-repair",
    name: "Desktop Computer Repair",
    navLabel: "Desktop Repair",
    category: "repair",
    image: "/images/services/desktop-repair.webp",
    imageAlt: "Desktop computer being repaired",
    metaTitle: "Desktop Computer Repair in Chennai",
    metaDescription:
      "Desktop PC repair in Chennai: no power, no display, slow PCs, motherboard and power-supply faults, upgrades and Windows support. Ashok Nagar & Pattabiram.",
    summary: "Quick, reliable repair for home and office desktops.",
    intro: [
      "Office and home desktops tend to fail at the worst time. Quantum Systems repairs desktop PCs, from power-supply and motherboard faults to slow performance and Windows problems, and upgrades them so they keep running longer.",
      "Both our shops work as a computer service center for homes and offices: bring in the CPU, or ask about on-site support for several systems.",
    ],
    includes: ["Desktop not turning on / no display", "Power-supply (SMPS) replacement", "Desktop motherboard repair", "Hard disk, SSD, RAM and graphics upgrades", "Desktop servicing and internal cleaning", "Overheating and noisy fans", "Windows installation, virus removal and drivers", "Business desktop maintenance"],
    faqs: [
      { q: "Where is the nearest computer service center?", a: "Quantum Systems has two computer service centers in Chennai: No. 478, CTH Road, Pattabiram, and our head office in Ashok Nagar. Both repair desktops and laptops of all major brands." },
      { q: "Do you service desktops for small offices?", a: "Yes. Tell us how many systems you have and what's wrong, and we'll discuss how best to handle it. We also offer on-site support; call to check whether we cover your area." },
    ],
    related: ["laptop-ssd-ram-upgrade", "software-it-support", "printer-repair"],
  },
  {
    slug: "mac-repair",
    name: "MacBook & Mac Repair",
    navLabel: "Mac Repair",
    category: "repair",
    image: "/images/services/mac-repair.webp",
    imageAlt: "MacBook being repaired",
    metaTitle: "MacBook Repair & Mac Support, Chennai",
    metaDescription:
      "MacBook and Mac repair, diagnostics and macOS support in Chennai at Ashok Nagar & Pattabiram. Independent service. Share your model on WhatsApp.",
    summary: "MacBook and iMac hardware diagnosis, repair and macOS support.",
    intro: [
      "Quantum Systems repairs and services Apple MacBooks and Macs: hardware diagnosis, display and keyboard problems, battery and charging faults, logic-board issues and macOS support.",
      "We are an independent service provider, not an Apple Authorised Service Provider. Share your Mac's model and the problem, and we'll explain your options after inspection.",
    ],
    includes: ["MacBook Pro and MacBook Air repair", "MacBook screen and Retina display replacement", "MacBook battery replacement", "MacBook diagnostics", "Display, keyboard and battery problems", "Charging and power faults", "Logic-board (chip-level) diagnosis", "macOS installation and troubleshooting"],
    faqs: [
      { q: "Are you an Apple Authorised Service Provider?", a: "No. Quantum Systems is an independent repair business. For warranty or AppleCare repairs, contact Apple or an authorised provider." },
      { q: "Which MacBook models do you work on?", a: "Send us the model (Apple menu → About This Mac, or the text under the laptop) and the problem, and we'll confirm." },
    ],
    related: ["chip-level-motherboard-repair", "laptop-repair", "data-recovery"],
  },
  {
    slug: "printer-repair",
    name: "Printer Repair & Maintenance",
    navLabel: "Printer Repair",
    category: "repair",
    image: "/images/services/printer-repair.webp",
    imageAlt: "Printer being serviced",
    metaTitle: "Printer Repair & Servicing in Chennai",
    metaDescription:
      "Printer servicing and repair in Chennai: paper jams, print-quality problems, connectivity and maintenance. Quantum Systems, Ashok Nagar & Pattabiram.",
    summary: "Printer servicing, maintenance and troubleshooting.",
    intro: [
      "Paper jams, streaky prints, error lights and printers that won't connect slow down home offices and businesses. Quantum Systems services and repairs printers and helps set them up on your computers and network.",
    ],
    includes: ["Printer servicing and maintenance", "Paper-feed and jam problems", "Print-quality problems", "Driver installation and connectivity setup"],
    faqs: [{ q: "Which printer brands do you service?", a: "Tell us the brand and model and we'll confirm whether we can service it." }],
    related: ["desktop-repair", "software-it-support"],
  },
  {
    slug: "software-it-support",
    name: "Software & IT Support",
    navLabel: "Software & IT Support",
    category: "software",
    image: "/images/services/operating-systems.webp",
    imageAlt: "Operating system and software support",
    metaTitle: "Software & IT Support in Chennai",
    metaDescription:
      "Windows, Linux and macOS installation, antivirus, Microsoft Office, Adobe software, NAS and server setup in Chennai. Quantum Systems, Ashok Nagar & Pattabiram.",
    summary: "Operating systems, antivirus, Office, Adobe, NAS and server setup.",
    intro: [
      "Quantum Systems installs and supports the software your computers depend on, and sets up storage and servers for small businesses.",
    ],
    includes: [
      "Windows, Linux and macOS installation and troubleshooting",
      "Antivirus software: installation and virus removal",
      "Microsoft Office: Word, Excel, Outlook and more",
      "Adobe software: Photoshop, Illustrator and more",
      "NAS and server support: secure storage and server setup",
      "Networking and general IT troubleshooting",
    ],
    faqs: [
      { q: "Do you supply software licences?", a: "Ask us about the software you need. We'll advise on genuine licensing options and handle installation and setup." },
      { q: "Can you set up shared storage for my office?", a: "Yes. We provide NAS and server support. Tell us how many users you have and what you need to store, and we'll suggest a setup." },
    ],
    related: ["desktop-repair", "laptop-ssd-ram-upgrade"],
  },
  {
    slug: "laptop-battery-charging-repair",
    name: "Laptop Battery & Charging Repair",
    navLabel: "Battery & Charging",
    category: "repair",
    image: "/images/services/laptop-repair.webp",
    imageAlt: "Laptop opened for battery and charging repair",
    metaTitle: "Laptop Battery Replacement in Chennai",
    metaDescription:
      "Laptop not charging, battery draining fast or swollen? We fix batteries, chargers, charging ports and power circuits in Chennai: Pattabiram & Ashok Nagar.",
    summary: "Battery replacement, laptops that won't charge, loose charging ports and power faults.",
    intro: [
      "\"Plugged in, not charging\", a battery that drains in an hour, a laptop that works only on the charger, or a battery that has swollen and lifted the touchpad are all common problems. The cause can be the battery, the adapter, the charging port (DC jack or USB-C) or the charging circuit on the motherboard.",
      "We test each part before replacing anything, so you don't pay for a new battery when the fault is actually the adapter or the board.",
    ],
    includes: [
      "Laptop battery replacement (model-compatible)",
      "Laptop battery not charging / plugged in, not charging",
      "Laptop charging port repair (DC jack / USB-C)",
      "Laptop adapter repair, testing and replacement",
      "Swollen battery: safe removal and replacement",
      "Charging-circuit (motherboard) repair",
    ],
    signs: {
      title: "Stop using the laptop and bring it in if",
      items: ["The battery is swollen, or the case or touchpad is lifting", "The charger or port gets very hot or smells burnt", "The laptop shuts down the moment you unplug it"],
    },
    faqs: [
      { q: "Why is my laptop not charging?", a: "It can be the adapter, the cable, the charging port, the battery or the motherboard's charging circuit. We test them one by one to find which part has failed." },
      { q: "My laptop battery is not charging. Does it need a new battery?", a: "Not always. A laptop battery that isn't charging can be worn out, but the adapter, the charging port or the charging circuit can also be the cause. We test each one first, so you only replace what has actually failed." },
      { q: "Where can I get laptop battery replacement near me?", a: "At our Pattabiram and Ashok Nagar shops. Send your laptop's exact model on WhatsApp and we'll confirm a compatible battery before you visit." },
      { q: "Can you repair a laptop charging port?", a: "Yes. We repair and replace loose or broken charging ports (DC jack and USB-C) and check the charging circuit behind them." },
      { q: "Can you replace my laptop battery?", a: "Send us your laptop's exact model (from the sticker underneath) on WhatsApp and we'll check compatible battery availability and give you an estimate." },
      { q: "My laptop battery is not working at all. What could it be?", a: "If the laptop runs only on the charger, the battery may be worn out, disconnected or not detected by the board. We test the battery and the charging circuit, then tell you whether it needs a new battery or a repair." },
      { q: "Do you do laptop adapter repair?", a: "Yes. We test and repair laptop adapters and chargers. We also check the battery and charging port, because the symptoms can look the same. If the adapter can't be repaired safely, we supply a compatible one." },
      { q: "Is a swollen battery dangerous?", a: "A swollen lithium battery shouldn't be used or charged. Switch the laptop off, don't press on the battery, and bring it in for safe replacement." },
    ],
    related: ["laptop-repair", "chip-level-motherboard-repair", "laptop-overheating-service"],
  },
  {
    slug: "laptop-hinge-body-repair",
    name: "Laptop Hinge & Broken Body Repair",
    navLabel: "Hinge & Body Repair",
    category: "repair",
    image: "/images/services/laptop-repair.webp",
    imageAlt: "Laptop hinge and casing repair",
    metaTitle: "Laptop Hinge & Broken Body Repair",
    metaDescription:
      "Broken laptop hinge, cracked panel or damaged casing? We repair hinges, back panels, bezels and casings in Chennai: Pattabiram & Ashok Nagar.",
    summary: "Broken hinges, cracked casings, loose screens and damaged laptop bodies.",
    intro: [
      "A stiff or broken hinge is one of the most common laptop problems. If you keep using it, it can crack the casing and damage the display cable, so a small repair becomes a screen replacement.",
      "We repair broken laptops: hinges, hinge mounts, back panels, bezels and bottom casings. We also check the display cable while the laptop is open.",
    ],
    includes: ["Broken laptop hinge repair (broken or stiff hinges)", "Hinge-mount and casing crack repair", "Laptop body and panel replacement: back panel, bezel and bottom case", "Broken panel repair", "Display-cable check after hinge damage", "Broken laptop repair after a fall"],
    faqs: [
      { q: "My laptop hinge is loose. Should I keep using it?", a: "Get it checked early. A failing hinge puts stress on the casing and the display cable, and the repair gets bigger if you leave it." },
      { q: "Do you do laptop body fabrication or panel replacement?", a: "We replace damaged laptop body parts (back panel, screen bezel, palm rest and bottom case) with parts that fit your model, and repair cracked hinge mounts. Send photos and the model on WhatsApp and we'll tell you what's possible." },
      { q: "Where can I get a broken panel repaired near me?", a: "At our Pattabiram and Ashok Nagar shops. We repair or replace broken laptop panels and casings for all major brands." },
      { q: "Can you fix a laptop that was dropped?", a: "Bring it in. We check the body, screen, storage and motherboard and tell you what's damaged before quoting." },
    ],
    related: ["laptop-screen-replacement", "laptop-repair", "laptop-keyboard-replacement"],
  },
  {
    slug: "laptop-overheating-service",
    name: "Laptop Overheating, Fan & General Service",
    navLabel: "Overheating & Servicing",
    category: "repair",
    image: "/images/services/laptop-repair.webp",
    imageAlt: "Laptop cooling fan and heatsink being cleaned",
    metaTitle: "Laptop Overheating Repair & Servicing",
    metaDescription:
      "Laptop overheating, loud fan or shutting down? Laptop servicing with internal cleaning, fan check and thermal paste in Chennai: Pattabiram & Ashok Nagar.",
    summary: "Internal cleaning, fan repair and thermal servicing for hot, noisy or shutting-down laptops.",
    intro: [
      "In Chennai's heat and dust, laptop fans and heatsinks clog up. The laptop then gets hot, the fan gets loud, performance drops and it may shut down by itself. Regular servicing prevents the heat damage that can later kill the motherboard.",
      "A laptop service at Quantum Systems includes opening the laptop, cleaning the fan and heatsink, checking the fan, and refreshing thermal paste where needed.",
    ],
    includes: ["Internal dust cleaning", "Fan noise and fan replacement", "Thermal paste replacement", "Sudden shutdown / heating diagnosis", "General laptop servicing and health check"],
    faqs: [
      { q: "Why does my laptop get so hot?", a: "Usually dust blocking the fan and heatsink, or dried thermal paste. Heavy software and a failing fan can also cause it. A service fixes most cases." },
      { q: "What does your laptop maintenance service include?", a: "Internal dust cleaning, a check of the fan and heatsink, new thermal paste where needed, and a general health check of the laptop. If we find a part that needs repair, we give you an estimate first." },
      { q: "How often should a laptop be serviced?", a: "It depends on how dusty the environment is and how heavily the laptop is used. If it's getting hotter or louder than it used to, it's time." },
    ],
    related: ["laptop-repair", "laptop-battery-charging-repair", "laptop-ssd-ram-upgrade"],
  },
  {
    slug: "laptop-water-damage-repair",
    name: "Laptop Water & Liquid Damage Repair",
    navLabel: "Water Damage Repair",
    category: "repair",
    image: "/images/services/chip-level-repair.webp",
    imageAlt: "Motherboard inspection after liquid damage",
    metaTitle: "Laptop Water Damage Repair, Chennai",
    metaDescription:
      "Spilled water, tea or coffee on your laptop? Switch it off and bring it in. Quantum Systems does liquid-damage cleaning and chip-level board repair in Chennai.",
    summary: "Board cleaning and chip-level repair after water, tea or coffee spills.",
    intro: [
      "Liquid on a laptop causes corrosion on the motherboard that gets worse every hour. Acting fast makes a big difference to whether the laptop can be saved.",
      "We open the laptop, clean the board, check for corroded or shorted components and repair at chip level where possible. We also replace damaged keyboards and recover your data if needed.",
    ],
    includes: ["Liquid damage / water damage laptop repair", "Liquid-damage inspection and board cleaning", "Chip-level repair of corroded components", "Keyboard replacement after spills", "Data recovery from liquid-damaged laptops"],
    signs: {
      title: "What to do right after a spill",
      items: ["Switch it off and unplug the charger immediately", "Don't try to power it on to \"check\"", "Don't use a hair dryer or keep it in rice", "Bring it to us as soon as possible"],
    },
    faqs: [
      { q: "Do you do liquid damage laptop repair for tea, coffee and juice spills?", a: "Yes. Any liquid damage (water, tea, coffee, juice) is handled the same way: board cleaning, then chip-level repair of corroded parts. Sugary drinks corrode faster, so bring it in quickly." },
      { q: "Can a water-damaged laptop be repaired?", a: "Often, especially if it's switched off quickly and brought in early. The chances depend on the liquid, how long it sat, and whether the laptop was powered on afterwards." },
    ],
    related: ["chip-level-motherboard-repair", "laptop-keyboard-replacement", "data-recovery"],
  },
  {
    slug: "windows-installation-virus-removal",
    name: "Windows Installation & Virus Removal",
    navLabel: "Windows & Virus Removal",
    category: "software",
    image: "/images/services/operating-systems.webp",
    imageAlt: "Windows, macOS and Linux installation",
    metaTitle: "Windows Installation & Virus Removal",
    metaDescription:
      "Windows installation, laptop formatting, virus removal, slow-laptop fixes, MS Office and driver setup in Chennai. Quantum Systems: Pattabiram & Ashok Nagar.",
    summary: "OS installation, formatting, virus removal, drivers, MS Office and slow-laptop fixes.",
    intro: [
      "A laptop stuck on the loading screen, full of pop-ups, or that has become painfully slow usually needs software work, not new hardware. We reinstall or repair Windows, remove viruses and malware, install drivers, and set up the software you use.",
      "Tell us beforehand which files need to be kept. We can back them up before formatting.",
    ],
    includes: ["Laptop OS installation: Windows installation and reinstallation (formatting)", "Slow laptop speed-up service", "Boot problems and blue-screen errors", "Virus and malware removal, antivirus installation", "Driver installation", "MS Office and everyday software setup", "Linux and macOS installation", "Data backup before formatting"],
    faqs: [
      { q: "Where can I get laptop OS installation near me?", a: "At our Pattabiram and Ashok Nagar shops. We install Windows, Linux or macOS with drivers and your everyday software, and back up your files first if you ask." },
      { q: "Will formatting delete my files?", a: "Yes, formatting erases the drive. Tell us which folders you need and we'll back them up first where possible." },
      { q: "My laptop is very slow. Do I need a new one?", a: "Not necessarily. Laptop slow performance often comes from too many start-up programs, a virus, low RAM or an old hard disk. A clean Windows install and an SSD upgrade often make it fast again. We'll check and advise." },
      { q: "How do you fix a laptop hanging problem or freezing issue?", a: "We look for the cause first: software and viruses, a full or failing drive, too little RAM, or overheating. Some are fixed with a Windows clean-up, others need a part. If the laptop hangs again after a restart, back up your files and bring it in." },
      { q: "Do you do laptop blue screen repair?", a: "Yes. A blue screen means Windows stopped because of a serious error. It can be a driver, an update, the RAM, the drive or overheating. Take a photo of the error code if you can: it helps us find the cause faster." },
    ],
    related: ["software-it-support", "laptop-ssd-ram-upgrade", "data-recovery"],
  },
  {
    slug: "cctv-installation-service",
    name: "CCTV Camera Installation & Service",
    navLabel: "CCTV Service",
    category: "setup",
    image: "/images/services/cctv-camera.webp",
    imageAlt: "CCTV camera mounted on an outside wall",
    metaTitle: "CCTV Camera Installation & Service",
    metaDescription:
      "CCTV camera installation and service in Chennai for homes, shops, offices and schools. Quantum Systems, Pattabiram & Ashok Nagar. Call or WhatsApp us.",
    summary: "CCTV cameras set up and serviced for homes, shops, offices and schools.",
    intro: [
      "Quantum Systems provides CCTV camera installation and service from our Pattabiram and Ashok Nagar branches. We help homes, shops, offices, schools and apartments choose where cameras should go and get them working.",
      "Already have cameras? If one shows no picture, the recording has stopped or you can't see the cameras on your phone, tell us what's happening and we'll check it.",
    ],
    includes: ["New CCTV camera installation", "Indoor and outdoor cameras", "Recorder setup", "Viewing cameras on your phone", "CCTV service and fault checking", "Adding or moving cameras"],
    faqs: [
      { q: "Do you do CCTV installation in Chennai?", a: "Yes. We provide CCTV camera installation and service from our Pattabiram and Ashok Nagar branches. Send us your location on WhatsApp and we'll confirm whether we cover it." },
      { q: "How many CCTV cameras do I need?", a: "It depends on the entrances, the rooms or open areas you want to see, and the lighting. Share a simple sketch or a few photos and we'll suggest where cameras are useful." },
      { q: "My CCTV camera is not working. Can you check it?", a: "Yes. The cause can be the power supply, the cable, the camera, the recorder or the network. We find out which one it is and give you an estimate before any work." },
      { q: "How much does CCTV installation cost?", a: "It depends on the number of cameras, the cable length and how many days of recording you want to keep. Tell us what you need and we'll give you an estimate first." },
    ],
    related: ["interactive-panel-service", "software-it-support", "desktop-repair"],
    shareText: "Tell us the place, how many cameras you're thinking of, or what's wrong with your present cameras. A few photos help.",
  },
  {
    slug: "interactive-panel-service",
    name: "Interactive Panel Setup & Service",
    navLabel: "Interactive Panels",
    category: "setup",
    image: "/images/services/interactive-panel.webp",
    imageAlt: "Illustration of an interactive panel on a stand showing a graph and charts",
    metaTitle: "Interactive Panel Setup & Service",
    metaDescription:
      "Interactive panel (smart board) setup and service in Chennai for classrooms, training rooms and offices. Quantum Systems, Pattabiram & Ashok Nagar.",
    summary: "Interactive panels (smart boards) set up and serviced for classrooms and offices.",
    intro: [
      "An interactive panel is a large touch screen that you can write on, present from and connect to a laptop. Schools and colleges use it in place of a blackboard and projector, and offices use it in meeting and training rooms.",
      "Quantum Systems provides interactive panel setup and service from our Pattabiram and Ashok Nagar branches. Contact us for a new panel setup, or if the panel you have isn't working properly.",
    ],
    includes: ["Interactive panel setup for classrooms", "Panels for meeting and training rooms", "Connecting laptops and the network", "Touch, display and sound problems checked", "Software setup on the panel", "Help with everyday use"],
    faqs: [
      { q: "Do you provide interactive panels for schools and colleges?", a: "Yes. We provide interactive panel setup and service for schools, colleges, training centers and offices. Tell us the number of rooms and their size, and we'll guide you." },
      { q: "Is an interactive panel the same as a smart board?", a: "People use both names. A smart board can also mean a touch board used with a projector, while an interactive panel is a screen with touch built in, so it needs no projector." },
      { q: "The touch on my interactive panel is not working. Can you check it?", a: "Yes. The cause can be a setting, the software, a cable or the touch part of the screen. We check it and give you an estimate before any work." },
      { q: "What size interactive panel do I need?", a: "It depends on the room and how far away the last row sits. Send us the room size and the number of seats, and we'll suggest a suitable size." },
    ],
    related: ["cctv-installation-service", "software-it-support", "desktop-repair"],
    shareText: "Tell us the type of room, its size, or what's wrong with your present panel. A photo of the room or the panel helps.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Homepage category cards (8 per brief, plus CCTV and interactive panels, 29-Dec-2026). Hrefs point at real pages. */
export const serviceCategories = [
  { title: "Laptop Repair", href: "/services/laptop-repair", image: "/images/services/laptop-repair.webp", text: "Screens, keyboards, charging, overheating and software problems." },
  { title: "Desktop Repair", href: "/services/desktop-repair", image: "/images/services/desktop-repair.webp", text: "Home and office PCs: power, display, upgrades and maintenance." },
  { title: "Chip-Level Repair", href: "/services/chip-level-motherboard-repair", image: "/images/services/chip-level-repair.webp", text: "Component-level motherboard diagnosis and repair." },
  { title: "Mac Services", href: "/services/mac-repair", image: "/images/services/mac-repair.webp", text: "MacBook and Mac diagnosis, repair and macOS support." },
  { title: "Refurbished Laptops", href: "/refurbished-laptops", image: "/images/services/refurbished-laptops.webp", text: "Cleaned and tested laptops, plus new laptops and desktops." },
  { title: "Printer Services", href: "/services/printer-repair", image: "/images/services/printer-repair.webp", text: "Printer servicing, maintenance and setup." },
  { title: "Software & IT Support", href: "/services/software-it-support", image: "/images/services/operating-systems.webp", text: "OS, antivirus, Office, Adobe, NAS and server setup." },
  { title: "Laptop Rentals", href: "/rentals", image: "/images/services/laptop-rental.webp", text: "Laptops, desktops, Macs, servers and projectors on rent." },
  { title: "CCTV Installation & Service", href: "/services/cctv-installation-service", image: "/images/services/cctv-camera.webp", text: "CCTV cameras for homes, shops, offices and schools." },
  { title: "Interactive Panels", href: "/services/interactive-panel-service", image: "/images/services/interactive-panel.webp", text: "Smart boards set up and serviced for classrooms and meeting rooms." },
];
