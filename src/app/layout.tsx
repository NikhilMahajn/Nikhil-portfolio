import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import {
  Inter as FontSans,
  Source_Serif_4 as FontSerif,
} from "next/font/google";
import "./globals.css";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontSerif = FontSerif({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  applicationName: `${DATA.name} Portfolio`,
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  publisher: DATA.name,
  keywords: [
    DATA.name,
    "Software Developer",
    "Backend Developer",
    "Python Developer",
    "Django",
    "FastAPI",
    "AWS Lambda",
    "Serverless",
    "Pune",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${DATA.name} | ${DATA.description}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name} Portfolio`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `/og?title=${encodeURIComponent(DATA.name)}`,
        width: 1200,
        height: 630,
        alt: `${DATA.name} - ${DATA.description}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${DATA.name} | ${DATA.description}`,
    description: DATA.description,
    images: [`/og?title=${encodeURIComponent(DATA.name)}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "",
    yandex: "",
  },
};

const sameAs = Object.values(DATA.contact.social)
  .map((social) => social.url)
  .filter((url) => url.startsWith("http"));

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${DATA.url}#person`,
      name: DATA.name,
      url: DATA.url,
      image: DATA.avatarUrl,
      jobTitle: DATA.description,
      description: DATA.summary,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      sameAs,
      knowsAbout: DATA.skills,
      alumniOf: DATA.education.map((education) => ({
        "@type": "CollegeOrUniversity",
        name: education.school,
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${DATA.url}#website`,
      url: DATA.url,
      name: `${DATA.name} Portfolio`,
      description: DATA.description,
      inLanguage: "en",
      publisher: { "@id": `${DATA.url}#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="_l_dGaJ1IxPgbJQq8SIm4lS48lb7zIZXl6-i3P4I4rg" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased py-12 sm:py-24 px-6",
          fontSans.variable,
          fontSerif.variable
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            {children}
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
