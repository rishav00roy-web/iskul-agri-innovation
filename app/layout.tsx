import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import SiteChrome from "@/components/SiteChrome";
import { RevealInit, EnquireChip } from "@/components/Motion";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "AGRIKUL | Learn. Cultivate. Innovate. Prosper.", template: "%s | AGRIKUL" },
  description: "AGRIKUL · An ISKUL INDIA Initiative. Students at schools, colleges and universities train in organic and natural farming, livestock farming or fishery farming, and earn while they learn.",
  applicationName: SITE_NAME,
};
export const viewport: Viewport = { themeColor: "#0c3a2b", width: "device-width", initialScale: 1 };

const ld = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.webp`,
  description: "Agricultural education and entrepreneurship programme of ISKUL INDIA.",
  parentOrganization: { "@type": "Organization", name: "LIOS LAB PRIVATE LIMITED" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteChrome><Header /></SiteChrome>
        <main id="main">{children}</main>
        <SiteChrome><Footer /><EnquireChip /><ChatWidget /></SiteChrome>
        <RevealInit />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
