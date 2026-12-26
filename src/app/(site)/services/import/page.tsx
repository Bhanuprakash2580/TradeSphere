import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Import Services",
  description: "Organize product requirements and import coordination details.",
};

export default function ImportServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Import services"
        title="Bring the full import brief into one place."
        lead="Define products, quantities, destination details, timelines, and any known documentation or packaging requirements."
      />
      <section className="content-section">
        <div className="steps-grid">
          {[
            ["01", "Define", "Capture product, specification, quantity, and target timeline."],
            ["02", "Clarify", "Add destination, delivery, packaging, and documentation context."],
            ["03", "Continue", "Submit the inquiry and continue with the right specialist support."],
          ].map(([number, title, copy]) => (
            <article key={number}>
              <span>{number}</span>
              <h2>{title}</h2>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <Link className="button button-primary" href="/contact">
          Discuss an import requirement <ArrowIcon />
        </Link>
      </section>
    </>
  );
}
