import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import AppSumoBar from "@/components/AppSumoBar";
import JsonLd from "@/components/JsonLd";
import {
  GoogleAnalytics,
  GoogleAnalyticsNoScript,
} from "@/components/GoogleAnalytics";
import {
  getOrganizationSchema,
  getWebSiteSchema,
} from "@/lib/schema";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "EidonCore | All-in-One AI Agency Management Platform",
  description:
    "All-in-one AI agency management platform unifying white-label client portals, projects, CRM, invoicing, and MCP AI workflows with flat team pricing.",
  metadataBase: new URL("https://eidoncore.com"),
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "/",
    languages: {
      en: "https://eidoncore.com/",
      "x-default": "https://eidoncore.com/",
    },
  },
  icons: {
    icon: [
      { url: "/images/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/images/apple-touch-icon.png",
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
  openGraph: {
    title: "EidonCore | All-in-One AI Agency Management Platform",
    description:
      "All-in-one AI agency management platform unifying white-label client portals, projects, CRM, invoicing, and MCP AI workflows with flat team pricing.",
    url: "https://eidoncore.com",
    siteName: "EidonCore",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "EidonCore Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EidonCore | All-in-One AI Agency Management Platform",
    description:
      "All-in-one AI agency management platform unifying white-label client portals, projects, CRM, invoicing, and MCP AI workflows with flat team pricing.",
    images: ["https://eidoncore.com/images/og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("eidoncore_appsumo_bar_dismissed_v1")==="1"){document.documentElement.setAttribute("data-appsumo-dismissed","true");}}catch(e){}`,
          }}
        />
        <JsonLd schema={getOrganizationSchema()} />
        <JsonLd schema={getWebSiteSchema()} />
      </head>
      <body className="font-sans bg-white text-[#0B0B0F] antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F] overflow-x-clip">
        <Script
          id="gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-P3RW5MH3"
          strategy="afterInteractive"
        />
        <Script
          id="peepchat-config"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `window.PeepChatConfig = { chatbotId: "cmwtkenjg00099220762bi0iv" };`,
          }}
        />
        <Script
          src="https://peepchat.peepez.com/widget.js"
          strategy="lazyOnload"
        />
        <GoogleAnalyticsNoScript />
        <GoogleAnalytics />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <AppSumoBar />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
