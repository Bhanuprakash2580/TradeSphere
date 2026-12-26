import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About",
  description: "A clear, responsible approach to import and export coordination.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Trade communication, made easier to understand."
        lead="A focused platform for organizing product requirements, trade pathways, and customer inquiries without unnecessary complexity."
      />
      <section className="content-section">
        <div className="content-grid">
          <h2>Clarity before movement.</h2>
          <div>
            <p>
              International trade involves many details. A strong starting point
              is a concise brief that captures the product, specifications,
              quantity, destination, timeline, and required next steps.
            </p>
            <p>
              This platform keeps those details visible and provides a direct
              route to submit an inquiry. It does not replace professional
              customs, legal, logistics, or compliance advice.
            </p>
          </div>
        </div>
      </section>
      <section className="content-section content-section-dark">
        <div className="principles-grid">
          {[
            ["01", "Clear briefs", "Capture the essential facts before coordination begins."],
            ["02", "Responsible scope", "Use the right specialists for legal, customs, and logistics decisions."],
            ["03", "Direct communication", "Keep product and destination context connected to each inquiry."],
          ].map(([number, title, copy]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <Link className="text-link" href="/contact">
          Start a conversation <ArrowIcon />
        </Link>
      </section>
    </>
  );
}
