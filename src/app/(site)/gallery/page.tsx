import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual overview of product and trade coordination themes.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A visual language for movement and detail."
        lead="Abstract, licensed-ready visual themes for product, coordination, and destination stories."
      />
      <section className="content-section">
        <div className="gallery-grid">
          {["Source", "Prepare", "Coordinate", "Deliver"].map((label, index) => (
            <article key={label} className={`gallery-item gallery-${index + 1}`}>
              <span>0{index + 1}</span>
              <h2>{label}</h2>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
