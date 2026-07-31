import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ScrollProgress } from "@/components/ScrollProgress";
import { DealerJsonLd } from "@/components/JsonLd";
import { BUSINESS } from "@/lib/utils";

const display = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: {
    default: "Abbas Autos | Premium Used Cars in the UK",
    template: "%s | Abbas Autos",
  },
  description:
    "Abbas Autos is a premium independent car dealership in the UK. Explore hand-picked luxury and performance cars, flexible finance and a trusted buying experience.",
  keywords: [
    "used cars UK",
    "luxury cars",
    "car dealership",
    "car finance",
    "Abbas Autos",
    "premium used cars",
  ],
  authors: [{ name: "Abbas Autos" }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: BUSINESS.url,
    siteName: "Abbas Autos",
    title: "Abbas Autos | Premium Used Cars in the UK",
    description:
      "Hand-picked luxury and performance cars, flexible finance and a trusted buying experience.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abbas Autos | Premium Used Cars in the UK",
    description:
      "Hand-picked luxury and performance cars, flexible finance and a trusted buying experience.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: BUSINESS.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>
        <DealerJsonLd />
        <ScrollProgress />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
