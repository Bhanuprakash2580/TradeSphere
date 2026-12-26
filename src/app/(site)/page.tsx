import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { InquiryForm } from "@/components/inquiry-form";
import { VideoHero } from "@/components/video-hero";
import { getPublicVideos } from "@/lib/videos";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { videos, error } = await getPublicVideos();

  return (
    <>
      <VideoHero videos={videos} error={error} />

      <section id="capabilities" className="section section-light">
        <div className="section-heading">
          <p className="eyebrow dark">Built for clarity</p>
          <h2>Every trade journey begins with a clear brief.</h2>
          <p>
            Use one focused process to communicate products, specifications,
            destinations, and timelines without losing context.
          </p>
        </div>
        <div className="capability-grid">
          {[
            ["01", "Source", "Define target products and specifications for supplier discovery."],
            ["02", "Coordinate", "Bring import and export requirements into a single working brief."],
            ["03", "Prepare", "Clarify documentation, packaging, and destination details."],
            ["04", "Connect", "Submit one inquiry and continue the conversation with the right context."],
          ].map(([number, title, copy]) => (
            <article key={number} className="capability-card">
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className="split-layout">
          <div>
            <p className="eyebrow">Product direction</p>
            <h2>From target product to actionable next step.</h2>
          </div>
          <div className="split-copy">
            <p>
              Browse broad product categories, then share exact specifications,
              quantities, and destination requirements through a structured inquiry.
            </p>
            <Link className="text-link" href="/products">
              Browse product categories <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="product-tiles">
          {["Consumer goods", "Industrial materials", "Specialized equipment"].map(
            (name, index) => (
              <article key={name}>
                <span>0{index + 1}</span>
                <h3>{name}</h3>
                <p>Share your exact requirements for a tailored conversation.</p>
              </article>
            ),
          )}
        </div>
      </section>

      <section className="section section-light">
        <div className="section-heading">
          <p className="eyebrow dark">Trade services</p>
          <h2>Separate pathways for import and export needs.</h2>
        </div>
        <div className="service-row">
          <Link href="/services/import">
            <span>01</span>
            <h3>Import coordination</h3>
            <p>Organize product requirements, destination details, and next-step communication.</p>
            <ArrowIcon />
          </Link>
          <Link href="/services/export">
            <span>02</span>
            <h3>Export preparation</h3>
            <p>Prepare a clear export brief for products, packaging, documentation, and routes.</p>
            <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="section section-warm">
        <div className="quote-layout">
          <div>
            <p className="eyebrow dark">Start a conversation</p>
            <h2>Tell us what you need to move.</h2>
            <p>
              Provide the product, quantity, destination, timeline, and any
              specifications available. The inquiry is saved securely for follow-up.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
