import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link href="/" className="footer-brand">
            Global Trade
          </Link>
          <p>
            A focused platform for product sourcing, import coordination, export
            preparation, and customer inquiries.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/products">Products</Link>
          <Link href="/services/import">Import services</Link>
          <Link href="/services/export">Export services</Link>
          <Link href="/network">Trade network</Link>
        </div>
        <div>
          <h2>Company</h2>
          <Link href="/about">About</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/admin/login">Owner login</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Global Trade</span>
        <span>Designed for clear, responsible trade communication.</span>
      </div>
    </footer>
  );
}
