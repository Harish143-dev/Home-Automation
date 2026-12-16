import type { Metadata, Viewport } from "next";
import "../styles/globals.css";
import { SmoothScrollProvider } from "../components/layout/SmoothScrollProvider";
import { Footer } from "../components/layout/Footer";
import { cn } from "@/lib/utils";
import { NavBar } from "@/components/layout/NavBar";
import { siteOrigin } from "@/lib/site";
import Script from "next/script";

const analyticsId = process.env.NEXT_PUBLIC_GA_ID?.match(/^G-[A-Z0-9]+$/)?.[0];

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "AT Smart Living — Luxury Home Automation & Intelligent Spaces",
    template: "%s | AT Smart Living",
  },
  description:
    "For over 25 years, AT Smart Living (ATPL) has engineered bespoke smart home automation, architectural lighting control, and AV integration across India.",
  keywords: [
    "smart home automation",
    "luxury home automation India",
    "architectural lighting control",
    "Lutron India partner",
    "motorized shades automation",
    "home theatre integration Delhi Mumbai Bangalore",
  ],
  authors: [{ name: "AT Smart Living" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "AT Smart Living",
    title: "AT Smart Living — Luxury Home Automation & Intelligent Spaces",
    description: "Intelligent automation for luxury living, hospitality, and commercial spaces across India.",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
        alt: "AT Smart Living Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AT Smart Living — Luxury Home Automation & Intelligent Spaces",
    description: "Intelligent automation for luxury living, hospitality, and commercial spaces across India.",
  },
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("font-sans", "bg-background")}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,400;1,700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-foreground antialiased" suppressHydrationWarning>

        <SmoothScrollProvider>
          <a href="#site-content" className="sr-only z-[10000000] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded focus:bg-background focus:p-3">
            Skip to content
          </a>
          <NavBar />
          <div id="site-content" tabIndex={-1}>
            {children}
            <Footer />
          </div>
        </SmoothScrollProvider>
        {analyticsId && (
          <>
            <Script id="analytics-setup" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              window.gtag = function () { window.dataLayer.push(arguments); };
              window.gtag('js', new Date());
              window.gtag('config', '${analyticsId}');
            `}</Script>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} strategy="afterInteractive" />
          </>
        )}
      </body>
    </html>
  );
}
