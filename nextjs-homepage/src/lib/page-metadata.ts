import type { Metadata } from "next";
import pages from "@/content/page-metadata.json";

// Keep search and social metadata aligned, including images: Next.js replaces
// nested openGraph objects rather than merging them with the root layout.
// An entry may name its own 1200x630 share image, as a path under /public.
interface PageEntry {
  title: string;
  description: string;
  shareImage?: { src: string; alt: string };
}

export function pageMetadata(route: keyof typeof pages): Metadata {
  const { title, description, shareImage }: PageEntry = pages[route];
  const url = `https://eidoncore.com/${route}/`;
  const image = `https://eidoncore.com${shareImage?.src ?? "/images/og-image.webp"}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "x-default": url,
      },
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
      title,
      description,
      url,
      siteName: "EidonCore",
      type: "website",
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: shareImage?.alt ?? "EidonCore Platform" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
