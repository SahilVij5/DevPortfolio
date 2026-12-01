import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Tracker } from "@/components/live/tracker";
import { VisitorMap } from "@/components/live/visitor-map";
import { Footer } from "@/components/layout/footer";
import { Nav } from "@/components/layout/nav";
import { Suspense } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} · Full-Stack SDE`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  keywords: [
    "Sahil Vij",
    "full-stack developer",
    "software engineer",
    "Django",
    "Next.js",
    "UPI payments",
    "fintech",
    "Delhi NCR",
    "Gurugram",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: `${site.name} · Full-Stack SDE`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · Full-Stack SDE`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only z-50 rounded bg-foreground px-3 py-2 text-sm text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <Nav />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer>
            <Suspense fallback={null}>
              <VisitorMap />
            </Suspense>
          </Footer>
          <Tracker />
        </ThemeProvider>
      </body>
    </html>
  );
}
