import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse broad product categories and submit a detailed sourcing inquiry.",
};

const categories = [
  {
    title: "Consumer goods",
    copy: "For everyday products where specifications, packaging, and destination details matter.",
  },
  {
    title: "Industrial materials",
    copy: "For inputs and components that require exact grades, quantities, and technical briefs.",
  },
  {
    title: "Specialized equipment",
    copy: "For equipment inquiries that need model, capacity, compliance, and delivery context.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Start with the product, not the paperwork."
        lead="Browse broad categories, then provide the exact specifications and trade context required for a useful next conversation."
      />
      <section className="content-section">
        <div className="category-grid">
          {categories.map((category, index) => (
            <article key={category.title}>
              <span>0{index + 1}</span>
              <h2>{category.title}</h2>
              <p>{category.copy}</p>
              <Link href="/contact">
                Submit a requirement <ArrowIcon />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section content-section-warm">
        <div className="content-grid">
          <h2>What to include in a product inquiry.</h2>
          <ul className="detail-list">
            <li>Product name and exact technical specifications</li>
            <li>Quantity, unit, and target timeline</li>
            <li>Destination and any known delivery requirements</li>
            <li>Packaging, labeling, or documentation needs</li>
          </ul>
        </div>
      </section>
    </>
  );
}
