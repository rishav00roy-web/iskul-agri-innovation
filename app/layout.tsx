import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { RevealInit, EnquireChip } from "@/components/Motion";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ISKUL AGRI INNOVATION | Learn Agriculture. Grow at Home. Connect to Markets.", template: "%s | ISKUL AGRI INNOVATION" },
  description: "ISKUL AGRI INNOVATION is a flagship programme of ISKUL INDIA: agricultural education, smart farming, home farming and market-linked entrepreneurship for students, education institutions and families.",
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
        <Providers>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <EnquireChip />
        <RevealInit />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </Providers>
      </body>
    </html>
  );
}
