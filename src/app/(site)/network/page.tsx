import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Trade Network",
  description: "A structured approach to destination-specific trade communication.",
};

export default function NetworkPage() {
  return (
    <>
      <PageHero
        eyebrow="Trade network"
        title="A route is only useful when the destination is clear."
        lead="Use a destination-specific brief to preserve the product, timeline, and requirements needed for the next stage of coordination."
      />
      <section className="content-section">
        <div className="content-grid">
          <h2>Destination-aware by design.</h2>
          <div>
            <p>
              Operating countries and partner relationships are not assumed on
              this website. Add verified business details only after they are
              confirmed and approved for public use.
            </p>
            <p>
              Until then, the inquiry form captures destination requirements
              directly, allowing the conversation to stay accurate and specific.
            </p>
          </div>
        </div>
        <Link className="text-link" href="/contact">
          Share a destination requirement <ArrowIcon />
        </Link>
      </section>
    </>
  );
}
