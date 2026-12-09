import type { Metadata, Viewport } from "next";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-serif/400-italic.css";
import "./globals.css";
import { TopBar } from "@/components/report/TopBar";
import { SmoothScroll } from "@/components/report/SmoothScroll";
import { PROFILE } from "@/lib/work";

const TITLE = `${PROFILE.name} — ${PROFILE.role}`;
const DESCRIPTION =
  "Offensive security and cybersecurity engineer in Sri Lanka. Security tooling in Go, Rust and Python, a hardened 34-service campus lab with 22/22 audit findings closed, DFIR work, and real-time 3D web projects.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.site),
  title: { default: TITLE, template: `%s — ${PROFILE.name}` },
  description: DESCRIPTION,
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PROFILE.site,
    siteName: PROFILE.name,
    type: "profile",
    locale: "en_US",
    images: [{ url: "/images/work/nibm-lab.webp", width: 1200, height: 800 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  icons: {
    icon:
      "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22><rect width=%2232%22 height=%2232%22 fill=%22%23141414%22/><rect x=%2224%22 y=%2224%22 width=%224%22 height=%224%22 fill=%22%23c4271b%22/><text x=%2214%22 y=%2221%22 font-family=%22monospace%22 font-size=%2213%22 font-weight=%22600%22 fill=%22%23f7f6f1%22 text-anchor=%22middle%22>SH</text></svg>",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ecebe5" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: PROFILE.site,
  sameAs: [PROFILE.github, PROFILE.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Wattala", addressCountry: "LK" },
  alumniOf: { "@type": "EducationalOrganization", name: "National Institute of Business Management (NIBM)" },
  knowsAbout: ["Penetration testing", "Digital forensics", "Incident response", "VMware ESXi", "Authentik", "Go", "Rust", "Python", "Three.js"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-sheet">
          Skip to content
        </a>
        <SmoothScroll />
        <TopBar />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
