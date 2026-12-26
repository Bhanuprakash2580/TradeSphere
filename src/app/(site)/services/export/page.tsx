import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Export Services",
  description: "Prepare a clear export brief for products and destinations.",
};

export default function ExportServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Export services"
        title="Prepare the export brief before the route."
        lead="Organize product details, destination requirements, packaging, documentation, and timing in a clear inquiry."
      />
      <section className="content-section">
        <div className="steps-grid">
          {[
            ["01", "Describe", "State the product, specifications, quantity, and target schedule."],
            ["02", "Prepare", "Identify destination, packaging, labeling, and documentation needs."],
            ["03", "Coordinate", "Continue with qualified logistics, customs, or legal support as required."],
          ].map(([number, title, copy]) => (
            <article key={number}>
              <span>{number}</span>
              <h2>{title}</h2>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <Link className="button button-primary" href="/contact">
          Discuss an export requirement <ArrowIcon />
        </Link>
      </section>
    </>
  );
}
