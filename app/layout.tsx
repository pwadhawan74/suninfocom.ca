import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Navbar }        from "@/components/layout/Navbar";
import { Footer }        from "@/components/layout/Footer";
import { ClientShell }   from "@/components/layout/ClientShell";

const inter    = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  metadataBase: new URL("https://suninfocom.ca"),
  title: {
    default: "Sun Infocom | IT Solutions That Get Results",
    template: "%s | Sun Infocom",
  },
  description:
    "Sun Infocom delivers websites, mobile apps, cloud hosting, and IT solutions with a 90-day results guarantee. Serving Canadian businesses since 2012.",
  keywords: [
    "IT solutions Canada",
    "web development Canada",
    "Google Cloud hosting",
    "mobile app development",
    "small business websites",
    "Sun Infocom",
  ],
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://suninfocom.ca",
    siteName: "Sun Infocom",
    title: "Sun Infocom | IT Solutions That Get Results",
    description: "Websites, apps, and cloud solutions with a 90-day guarantee. Since 2012.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Sun Infocom" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sun Infocom | IT Solutions That Get Results",
    description: "90-day results guarantee. Canadian IT solutions since 2012.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "https://suninfocom.ca" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning>
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
          <ClientShell />
        </SmoothScroll>
      </body>
    </html>
  );
}
