import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FilterProvider } from "@/components/site/FilterContext";
import { Sidebar } from "@/components/site/Sidebar";
import { PROFILE } from "@/lib/work";

const SITE_URL = "https://supun-portfolio-supunhewagamage.vercel.app";
const TITLE = `${PROFILE.name} — Systems & Security Engineer`;
const DESCRIPTION =
  "Infrastructure, security tooling and interactive web work by Supun Hewagamage: a 34-service campus lab platform on ESXi, forensic and recon tools in Go and Rust, and real-time 3D web products.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s — ${PROFILE.name}` },
  description: DESCRIPTION,
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: PROFILE.name,
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/work/wren.webp", width: 1200, height: 800 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  icons: {
    icon:
      "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22><rect width=%2232%22 height=%2232%22 fill=%22%23111%22/><text x=%2216%22 y=%2221.5%22 font-family=%22system-ui,sans-serif%22 font-size=%2214%22 font-weight=%22600%22 fill=%22%23fff%22 text-anchor=%22middle%22>SH</text></svg>",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "Systems & Security Engineer",
  url: SITE_URL,
  sameAs: [PROFILE.github, PROFILE.linkedin],
  alumniOf: { "@type": "EducationalOrganization", name: "National Institute of Business Management (NIBM)" },
  knowsAbout: ["VMware ESXi", "Docker", "Authentik", "Go", "Rust", "Digital forensics", "Three.js", "Blender Python API"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg text-fg">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <FilterProvider>
          <div className="lg:flex">
            <Sidebar />
            <main className="min-w-0 flex-1">{children}</main>
          </div>
        </FilterProvider>
      </body>
    </html>
  );
}
