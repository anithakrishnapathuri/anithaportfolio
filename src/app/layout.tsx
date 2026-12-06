import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/SiteShell";
import { film, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: site.fullTitle, template: "%s — Anitha" },
  description: site.description,
  openGraph: {
    title: site.fullTitle,
    description: site.tagline,
    type: "website",
    images: [{ url: film.finalFrame, width: film.width, height: film.height, alt: "Anitha Krishna Mullapudi" }],
  },
  twitter: { card: "summary_large_image", title: site.fullTitle, description: site.tagline, images: [film.finalFrame] },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0D",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Flags JS before first paint so hero pre-reveal states never flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
