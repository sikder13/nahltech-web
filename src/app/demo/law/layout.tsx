import { fraunces, inter } from "@/app/fonts";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/styles/globals.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
};

/**
 * Root layout for private law-firm demo pages.
 *
 * A sibling of `[locale]/layout.tsx`, like the prospect dashboards. These
 * pages are unlisted, carry no site navigation, and are marked noindex.
 */
export default function LawDemoLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
