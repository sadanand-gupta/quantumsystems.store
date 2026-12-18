import Image from "next/image";
import { Eye, Target } from "lucide-react";
import { business } from "@/data/business";
import { founderFaqs, strengths } from "@/data/content";
import { faqLd, founderLd, pageMetadata } from "@/lib/seo";
import { FaqList, JsonLd, PageHeader, SectionHeading } from "@/components/ui/primitives";
import { BranchesStrip, CtaBand } from "@/components/home/blocks";

export const metadata = pageMetadata({
  title: "About Us: Laptop Sales & Service, Chennai",
  description:
    "Quantum Systems, founded by Yuvaraj Masilamani in 2021: laptop sales and service in Pattabiram & Ashok Nagar, Chennai, with 20 years' experience since 2006.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "About Us", path: "/about" }]}
        eyebrow="About us"
        title="Laptop sales and service you can rely on"
        intro={`Established in ${business.foundedDisplay}, with ${business.expertiseYears} years of computer repair experience: expert chip-level technicians and multi-brand laptop specialists serving homes, students and businesses across Chennai.`}
      />
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="prose-qs">
            <h2 className="!mt-0">Who we are</h2>
            <p>
              We've worked in computer installation and troubleshooting since {business.experienceSince}. That's {business.expertiseYears} years of experience. We opened Quantum Systems in {business.foundedDisplay}. We have a head office in Ashok Nagar and a branch on CTH Road in Pattabiram. We cover four areas: <strong>sales, service, software and rentals</strong>.
            </p>
            <h3>Sales</h3>
            <p>
              We sell brand-new, refurbished and pre-owned laptops from {business.brandsSold.join(", ")}, along with new desktops and laptop accessories and peripherals. Whether you&apos;re a student, a professional, a gamer or a business owner, our team helps you choose the right configuration for everyday use, high-performance work or office deployment. Every refurbished laptop is cleaned and tested before sale, and we stay available for after-sales support.
            </p>
            <h3>Service</h3>
            <p>
              Our technicians repair laptops, desktops, MacBooks and printers. Our specialty is chip-level (component-level) motherboard repair: diagnosing faulty ICs, broken power-supply circuits and GPU problems with BGA rework stations, oscilloscopes and diagnostic tools. Repairing the faulty component often avoids the cost of a new motherboard.
            </p>
            <h3>Software & rentals</h3>
            <p>
              We install and support Windows, Linux and macOS, antivirus software, Microsoft Office and Adobe applications, and set up NAS storage and servers. We also rent laptops, desktops, Mac devices, network switches, servers and projectors.
            </p>
          </div>
          <div className="card overflow-hidden">
            <Image src="/images/business/about.webp" alt="About Quantum Systems" width={1000} height={858} sizes="(min-width:1024px) 45vw, 100vw" className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x prose-qs">
          <h2 className="!mt-0">Founder</h2>
          <p className="max-w-3xl">
            Quantum Systems was founded by <strong>{business.founder.name}</strong>, its founder and owner. {business.founder.givenName} has worked in computer
            installation and troubleshooting since {business.experienceSince} and opened Quantum Systems in Chennai in {business.foundedDisplay}. He specialises
            in chip-level laptop and MacBook repair and IT hardware rentals, and runs the Ashok Nagar head office and the Pattabiram branch.
          </p>
          <p className="max-w-3xl">
            <a href={business.founder.linkedin} target="_blank" rel="noopener noreferrer">{business.founder.name} on LinkedIn</a>
          </p>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700"><Eye className="h-6 w-6" aria-hidden /></span>
            <h2 className="mt-5 text-2xl">Our vision</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">To be the most reliable and customer-friendly laptop sales and service provider in the region.</p>
          </div>
          <div className="card p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-leaf-50 text-leaf-700"><Target className="h-6 w-6" aria-hidden /></span>
            <h2 className="mt-5 text-2xl">Our mission</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-lg leading-relaxed text-muted">
              <li>Offer the latest laptop models at competitive prices.</li>
              <li>Build long-term customer relationships through trust and transparency.</li>
              <li>Deliver high-quality laptop repair and maintenance.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="What you can expect" />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((s) => (
              <li key={s.title} className="card p-6">
                <h3 className="text-lg">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-16">
            <SectionHeading eyebrow="Visit us" title="Our branches" />
            <div className="mt-8"><BranchesStrip /></div>
          </div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title="About Quantum Systems" />
          <FaqList faqs={founderFaqs} />
        </div>
      </section>
      <JsonLd data={[{ "@context": "https://schema.org", ...founderLd() }, faqLd(founderFaqs)]} />
      <CtaBand />
    </>
  );
}
