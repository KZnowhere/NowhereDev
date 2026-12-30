import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/noto-sans-thai";
import "./globals.css";
import "./portfolio.css";
import {
  ThemeProvider,
  themeInitScript,
} from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { siteConfig } from "@/data/siteConfig";

const canonicalUrl = siteConfig.siteUrl || undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "NowhereDev — Product Engineer",
    template: "%s — NowhereDev",
  },
  description:
    "Explore web and Android apps, data tools and interactive graphics by NowhereDev, a product engineer based in Thailand.",
  keywords: [
    "Product Engineer",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "Supabase",
    "Data Engineering",
    "Machine Learning",
    "Android",
    "Thailand",
    "NOWHEREDEV",
  ],
  authors: [{ name: "NowhereDev" }],
  creator: "NowhereDev",
  alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
  openGraph: {
    title: "NowhereDev — Product Engineer",
    description:
      "Explore web and Android apps, data tools and interactive graphics by NowhereDev, a product engineer based in Thailand.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["th_TH"],
    url: canonicalUrl,
    siteName: "NOWHEREDEV",
  },
  twitter: {
    card: "summary_large_image",
    title: "NowhereDev — Product Engineer",
    description:
      "Explore web and Android apps, data tools and interactive graphics by NowhereDev, a product engineer based in Thailand.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090b",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "NowhereDev",
  url: canonicalUrl,
  jobTitle: "Product Engineer",
  homeLocation: {
    "@type": "Country",
    name: "Thailand",
  },
  sameAs: [siteConfig.socials.github],
  knowsAbout: [
    "Product Engineering",
    "Full Stack Development",
    "Next.js",
    "Android Development",
    "Data Engineering",
    "Machine Learning",
    "Supabase",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-primary focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground"
            >
              Skip to content
            </a>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
