import { business } from "./business";

export type Branch = {
  slug: string;
  name: string;
  shortName: string;
  role: string;
  published: boolean;
  street: string;
  locality: string;
  city: string;
  region: string;
  postalCode: string;
  country: "IN";
  geo?: { lat: number; lng: number };
  phone: { display: string; tel: string };
  hours: string;
  openingTimes: { opens: string; closes: string };
  mapEmbed: string;
  /** Google Business Profile URL (maps.google.com/?cid=…). Add Pattabiram's once known. */
  gbpUrl?: string;
  directionsUrl: string;
  intro: string;
  /** Local section on the branch page. Only confirmed facts, and different for every branch. */
  local: { title: string; paragraphs: string[] };
  nearby: string[];
  directionsNote: string;
  faqs: { q: string; a: string }[];
};

const q = (s: string) => encodeURIComponent(s);

/**
 * Verified physical branches. The owner mentions four locations; only these two have
 * confirmed addresses. Add the other two here with `published: false` until verified.
 */
export const branches: Branch[] = [
  {
    slug: "ashok-nagar",
    name: "Quantum Systems, Ashok Nagar (Head Office)",
    shortName: "Ashok Nagar",
    role: "Head office",
    published: true,
    // Confirmed 12-Dec-2026 by the owner's visiting card: "#83/2, 53rd Street, 1st Floor, 7th Avenue".
    street: "No. 83/2, 1st Floor, 53rd Street, 7th Avenue",
    locality: "Ashok Nagar",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600083",
    country: "IN",
    // Pin of the Ashok Nagar Google Business Profile (client share link, 12-Dec-2026), kgmid /g/11k9h8vl3s.
    geo: { lat: 13.0338319, lng: 80.2160024 },
    gbpUrl: "https://maps.google.com/?cid=8062607197606008123",
    phone: business.phones.primary,
    hours: business.hours.ashokNagar.summary,
    openingTimes: business.hours.ashokNagar,
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d326.5687407479964!2d80.21569252575613!3d13.033725191385667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267e67c429569%3A0x6fe4228758d0553b!2sQuantum%20systems!5e1!3m2!1sen!2sin!4v1754226901337!5m2!1sen!2sin",
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q("Quantum Systems, 53rd Street, 7th Avenue, Ashok Nagar, Chennai 600083")}`,
    intro:
      "Our Ashok Nagar head office is on 53rd Street, off 7th Avenue, on the first floor. Bring in a laptop, desktop, MacBook or printer for diagnosis and repair, ask about new and refurbished laptops, or arrange software installation and equipment rentals.",
    local: {
      title: "Laptop repair, service and sales in Ashok Nagar",
      paragraphs: [
        "Our head office is a walk-in laptop service center and laptop shop in the middle of residential Ashok Nagar. Families, students and small offices can bring in a laptop or desktop for diagnosis, and you'll hear what's wrong and what it costs before any work starts.",
        "K.K. Nagar is right beside us and West Mambalam is a few minutes away. From Vadapalani, take the Metro Green Line one stop to Ashok Nagar or drive along 100 Feet Road. From T. Nagar, it's a short drive west.",
        "At this shop we repair motherboards at chip level, replace screens, keyboards and batteries, fix charging and overheating problems, and recover data. If a repair isn't worth the money, you can ask about a second-hand or new laptop on the same visit.",
        "We also provide CCTV camera installation and service, and interactive panels for classrooms, training rooms and offices.",
      ],
    },
    nearby: ["K.K. Nagar", "West Mambalam", "Vadapalani", "Kodambakkam", "T. Nagar", "Saidapet"],
    directionsNote:
      "The shop is on the first floor at No. 83/2, 53rd Street, 7th Avenue, Ashok Nagar, a short distance from Ashok Pillar. Use the Get Directions button for turn-by-turn navigation, or call us and we will guide you in.",
    faqs: [
      {
        q: "Is laptop repair open now in Ashok Nagar?",
        a: `Our Ashok Nagar shop hours are ${business.hours.ashokNagar.summary}. Outside these hours, send the model and the problem on WhatsApp and we'll reply when we open.`,
      },
      {
        q: "Where exactly is the Ashok Nagar shop?",
        a: "No. 83/2, 1st Floor, 53rd Street, 7th Avenue, Ashok Nagar, Chennai 600083. The map on this page points to our Google Maps listing.",
      },
      {
        q: "Can I bring my laptop in without an appointment?",
        a: "You can walk in during working hours. Calling or messaging on WhatsApp first lets us tell you whether a technician is free and whether we need anything from you (charger, passwords, purchase details).",
      },
      {
        q: "Is there a laptop shop in Ashok Nagar that sells new and second-hand laptops?",
        a: "Yes. Besides repairs, our Ashok Nagar shop sells new laptops and desktops and refurbished laptops. Stock changes often, so message us with your budget and requirement to check what is available.",
      },
      { q: "Is there a laptop and computer service center in Ashok Nagar?", a: "Yes. Quantum Systems is a multi-brand laptop and computer service center in Ashok Nagar, open Monday to Saturday, 10:30 AM to 8:00 PM. We're independent, so for a repair under Dell, HP, Lenovo or another brand's warranty, contact the brand." },
      { q: "Is there a laptop service center near Ashok Pillar?", a: "Yes. Our Ashok Nagar head office is a short distance from Ashok Pillar, on 53rd Street, off 7th Avenue. Tap Get Directions on this page for the route." },
      { q: "Is there a chip-level laptop repair shop in Ashok Nagar?", a: "Yes. Our Ashok Nagar head office, No. 83/2, 1st Floor, 53rd Street, 7th Avenue, does chip-level motherboard repair for all major laptop brands, along with screen, keyboard, battery and charging repairs." },
      { q: "Do you provide CCTV and interactive panel services in Ashok Nagar?", a: "Yes. Our Ashok Nagar branch provides CCTV camera installation and service, and interactive panel setup and service for offices, training rooms and classrooms. Call or WhatsApp us with your requirement." },
      { q: "Do you repair MacBooks in Ashok Nagar?", a: "Yes, as an independent service (we are not Apple Authorised). We diagnose and repair MacBook Air and MacBook Pro screens, batteries, keyboards and boards, and help with macOS problems." },
    ],
  },
  {
    slug: "pattabiram",
    name: "Quantum Systems, Pattabiram",
    shortName: "Pattabiram",
    role: "Branch",
    published: true,
    street: "No. 478, CTH Road",
    locality: "Pattabiram",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600072",
    country: "IN",
    // From the Pattabiram Google Business Profile shared by the client (10-Dec-2026):
    // "Quantum Systems", 478, Chennai - Thiruvallur High Rd, Pattabiram 600072, kgmid /g/11n3ygn3w0.
    geo: { lat: 13.1194381, lng: 80.0797901 },
    gbpUrl: "https://maps.google.com/?cid=3434525573708135648",
    phone: business.phones.primary,
    hours: business.hours.pattabiram.summary,
    openingTimes: business.hours.pattabiram,
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d326.5687407479964!2d80.0797901!3d13.1194381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5289e9207fed97%3A0x2fa9e2cff8de3ce0!2sQuantum%20Systems!5e1!3m2!1sen!2sin!4v1796906270730!5m2!1sen!2sin",
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q("Quantum Systems, 478 CTH Road, Pattabiram, Chennai 600072")}`,
    intro:
      "Our Pattabiram branch is at No. 478 on CTH Road (Chennai–Tiruvallur High Road). It serves customers from Pattabiram and nearby areas on the western side of Chennai, such as Hindu College, Nemilichery, Thiruninravur and Avadi, for laptop and desktop repair, upgrades, data recovery and refurbished laptops.",
    local: {
      title: "Laptop repair, service and sales in Pattabiram",
      paragraphs: [
        "Quantum Systems Pattabiram is a laptop service center and computer repair shop on CTH Road, the road that connects Avadi, Hindu College, Pattabiram, Nemilichery and Thiruninravur. You can get a laptop or desktop looked at close to home instead of carrying it into the city.",
        "By suburban train, Pattabiram is the stop between Hindu College and Nemilichery. Coming from Avadi, travel west, and from Thiruninravur or Veppampattu, travel east. If you're coming from further away, WhatsApp us the model and the problem first so that one trip is enough.",
        "Bring us a laptop that won't turn on, won't charge, runs hot or has a broken screen, keyboard or hinge. We also repair desktops, upgrade slow laptops with an SSD or more RAM, install Windows, recover data, and sell second-hand and new laptops.",
        "For homes, shops and schools around Pattabiram, we also provide CCTV camera installation and service, and interactive panel (smart board) setup and service.",
      ],
    },
    nearby: ["Hindu College", "Nemilichery", "Thiruninravur", "Avadi", "Veppampattu", "Paruthipattu", "Thirumullaivoyal", "Ambattur"],
    directionsNote:
      "The shop is on CTH Road, the main road through Pattabiram, so it is easy to reach from Avadi, Hindu College, Nemilichery and Thiruninravur. Use Get Directions for the exact route or call us for help finding the shop.",
    faqs: [
      {
        q: "Is laptop repair open now in Pattabiram?",
        a: `Our Pattabiram shop hours are ${business.hours.pattabiram.summary}. Outside these hours, send the model and the problem on WhatsApp and we'll reply when we open.`,
      },
      {
        q: "What is the address of the Pattabiram branch?",
        a: "No. 478, CTH Road, Pattabiram, Chennai, Tamil Nadu 600072.",
      },
      {
        q: "I live in Avadi / Thiruninravur. Should I come to Pattabiram or Ashok Nagar?",
        a: "Pattabiram is the closer shop for Avadi, Hindu College, Nemilichery, Thiruninravur and nearby areas. Call or WhatsApp us first and we will confirm which branch can take up your repair.",
      },
      {
        q: "Can Pattabiram handle motherboard (chip-level) repairs?",
        a: "Chip-level repair is one of our core services. Share your laptop model and the problem on WhatsApp or by phone, and we will tell you how to get the laptop inspected and what the next steps are.",
      },
      { q: "Is there a laptop service center in Pattabiram?", a: "Yes. Quantum Systems is a laptop and computer service center at No. 478, CTH Road, Pattabiram, Chennai 600072, open Monday to Saturday, 10:00 AM to 7:00 PM." },
      { q: "Is there a laptop shop in Pattabiram that sells second-hand laptops?", a: "Yes. Our Pattabiram shop sells refurbished, second-hand and new laptops. Stock changes often, so message us your budget and what you need it for, and we'll tell you what's available." },
      { q: "Do you do CCTV installation in Pattabiram?", a: "Yes. Our Pattabiram branch provides CCTV camera installation and service for homes, shops, offices and schools. Send us your location and how many cameras you need on WhatsApp." },
      { q: "Do you provide interactive panels for schools near Pattabiram?", a: "Yes. We provide interactive panel (smart board) setup and service for schools, colleges and offices from our Pattabiram branch. Tell us the number of rooms and we'll guide you." },
      { q: "Is Quantum Systems Pattabiram an authorised Dell, HP or Lenovo service center?", a: "No. We're an independent repair shop. We repair Dell, HP, Lenovo, Acer, ASUS and Apple laptops, usually after the warranty has ended. For warranty claims, go to the brand." },
    ],
  },
];

export const publishedBranches = branches.filter((b) => b.published);
export const getBranch = (slug: string) => publishedBranches.find((b) => b.slug === slug);
export const fullAddress = (b: Branch) => `${b.street}, ${b.locality}, ${b.city}, ${b.region} ${b.postalCode}`;
