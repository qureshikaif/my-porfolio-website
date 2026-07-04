import type { Metadata } from "next";
import { Bricolage_Grotesque, Sora, IBM_Plex_Mono } from "next/font/google";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import { SITE_URL } from "@/lib/projects-meta";

const bricolage = Bricolage_Grotesque({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-display",
});

const sora = Sora({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mohammad Kaif Qureshi | Full Stack Developer",
    template: "%s | Mohammad Kaif Qureshi",
  },
  description:
    "Portfolio of Mohammad Kaif Qureshi, a Full Stack Developer building web and mobile apps with React, Next.js, React Native, Node.js, and Web3 technologies.",
  keywords: [
    "Mohammad Kaif Qureshi",
    "Kaif Qureshi",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "React Native Developer",
    "Web3 Developer",
    "Portfolio",
  ],
  authors: [{ name: "Mohammad Kaif Qureshi", url: SITE_URL }],
  creator: "Mohammad Kaif Qureshi",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Mohammad Kaif Qureshi",
    title: "Mohammad Kaif Qureshi | Full Stack Developer",
    description:
      "Portfolio of Mohammad Kaif Qureshi, a Full Stack Developer building web and mobile apps with React, Next.js, React Native, Node.js, and Web3 technologies.",
    images: [
      {
        url: "/my-image.png",
        width: 1200,
        height: 630,
        alt: "Mohammad Kaif Qureshi - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Kaif Qureshi | Full Stack Developer",
    description:
      "Portfolio of Mohammad Kaif Qureshi, a Full Stack Developer building web and mobile apps with React, Next.js, React Native, Node.js, and Web3 technologies.",
    images: ["/my-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Replace with the content value from Google Search Console's
    // "HTML tag" verification method, then redeploy.
    google: "_vV2gcXXOi2gzkoPk-xgrit3cIYba23C3H3wfNDOtDs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${bricolage.variable} ${sora.variable} ${plexMono.variable} font-body antialiased`}
      >
        <Navbar />
        {children}
        <CustomCursor />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
