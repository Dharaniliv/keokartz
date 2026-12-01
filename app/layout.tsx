
import type { Metadata } from "next";
import {
  Sora,
  Montserrat,
  Inter,
} from "next/font/google";

import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const sora = Sora({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

// Replace with your actual deployed website URL.
const siteUrl = "https://keokartz.vercel.app"; 

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Keo Kartz | Industrial Machinery Solutions",
    template: "%s | Keo Kartz",
  },

  description:
    "Explore industrial machinery solutions from Keo Kartz, including injection moulding, PET moulding, blow moulding and auxiliary equipment.",

  openGraph: {
    title: "Keo Kartz | Industrial Machinery Solutions",
    description:
      "Your trusted partner for used industrial machinery, auxiliary equipment and genuine spare parts.",
    url: "/",
    siteName: "Keo Kartz",
    images: [
      {
        url: "/meta.jpg",
        width: 1200,
        height: 630,
        alt: "Keo Kartz - Industrial Machinery Solutions",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Keo Kartz | Industrial Machinery Solutions",
    description:
      "Your trusted partner for industrial machinery solutions.",
    images: ["/meta.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${montserrat.variable} ${inter.variable}`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
