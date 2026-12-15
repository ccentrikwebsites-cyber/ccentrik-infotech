import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./premium-media.css";
import "./responsive.css";
import "./ambient-strips.css";
import "./manual-rails.css";
import BackToTop from "@/components/BackToTop";
import PageMotion from "@/components/PageMotion";
import { SiteStructuredData } from "@/components/StructuredData";
import { pageMetadata, siteUrl } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  ...pageMetadata("/"),
  metadataBase: new URL(siteUrl),
  applicationName: "Ccentrik",
  icons: { icon: "/ccentrik-leaf-logo.png", apple: "/ccentrik-leaf-logo.png" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <SiteStructuredData />
        <div className="ambient-bg" aria-hidden>
        </div>
        <PageMotion />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
