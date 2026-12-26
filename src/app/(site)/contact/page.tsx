import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Submit an import, export, sourcing, or general inquiry.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Share the details that matter."
        lead="A clear inquiry helps the conversation begin with the right product, destination, quantity, and timeline context."
      />
      <section className="content-section content-section-warm">
        <div className="contact-layout">
          <div>
            <h2>Before you submit</h2>
            <p>
              Include exact specifications and any known customs, packaging,
              labeling, or documentation requirements. Do not include passwords,
              payment details, or sensitive personal data.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
