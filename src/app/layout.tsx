import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Global Trade | Import & Export",
    template: "%s | Global Trade",
  },
  description:
    "A premium import and export platform for product sourcing, trade coordination, and inquiry management.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
