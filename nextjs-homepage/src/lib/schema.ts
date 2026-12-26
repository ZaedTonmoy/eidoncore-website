/**
 * Structured Data (Schema.org) JSON-LD generator for EidonCore.
 * Fully compliant with Google Rich Results, Schema.org Validator,
 * and AI search engine discovery specifications.
 */

const BASE_URL = "https://eidoncore.com";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: "EidonCore",
    legalName: "EidonCore",
    url: `${BASE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${BASE_URL}/#logo`,
      url: `${BASE_URL}/images/apple-touch-icon.png`,
      caption: "EidonCore Logo",
      width: 180,
      height: 180,
    },
    image: `${BASE_URL}/images/og-image.webp`,
    description:
      "All-in-one AI-native agency management platform connecting white-label client portals, project delivery, billing, CRM, and autonomous workflows.",
    email: "hello@eidoncore.com",
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      name: "Zaed Bin Abedin Tonmoy",
      jobTitle: "Founder & CEO",
      url: `${BASE_URL}/about/zaed/`,
    },
    knowsAbout: [
      "Agency Management Software",
      "White-Label Client Portals",
      "Project Management",
      "CRM",
      "Invoicing & Billing",
      "Model Context Protocol (MCP)",
      "AI Agency Workflows",
    ],
    sameAs: [
      "https://www.crunchbase.com/organization/eidoncore",
      "https://wellfound.com/company/eidoncore",
      "https://www.indiehackers.com/product/eidoncore",
      // Add official social handles once created:
      // "https://twitter.com/eidoncore",
      // "https://github.com/eidoncore",
      // "https://linkedin.com/company/eidoncore",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "hello@eidoncore.com",
      url: `${BASE_URL}/contact/`,
      availableLanguage: ["en"],
    },
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: `${BASE_URL}/`,
    name: "EidonCore",
    description: "The Unified Operating System for Modern Agencies",
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/docs/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getSoftwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${BASE_URL}/#software`,
    name: "EidonCore",
    operatingSystem: "All (Web-based Cloud SaaS)",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Agency Management Platform & Client Portal",
    url: BASE_URL,
    author: {
      "@id": `${BASE_URL}/#organization`,
    },
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    provider: {
      "@id": `${BASE_URL}/#organization`,
    },
    isPartOf: {
      "@id": `${BASE_URL}/#website`,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: "0",
      highPrice: "199",
      offerCount: "3",
      offers: [
        {
          "@type": "Offer",
          name: "Free",
          price: "0",
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          url: `${BASE_URL}/pricing/`,
          description: "For freelancers and solo consultants: 2 team members, 3 client organizations, and 5 active projects.",
        },
        {
          "@type": "Offer",
          name: "Pro",
          price: "79",
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          url: `${BASE_URL}/pricing/`,
          description: "For growing agencies: 15 team members, 50 client organizations, 100 active projects, branded client portal, and an AI Workspace that can read your workspace and update tasks.",
        },
        {
          "@type": "Offer",
          name: "Enterprise",
          price: "199",
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          url: `${BASE_URL}/pricing/`,
          description: "Unlimited team members, unlimited client organizations and projects, custom CNAME domains, and a custom SMTP gateway.",
        },
      ],
    },
    featureList: [
      "White-label client portal with custom domain CNAME and automated SSL",
      "Project management with milestone budgets and health score telemetry",
      "Kanban task boards with integrated billable time tracking",
      "Client relationship management (CRM) & communication timelines",
      "Recurring retainer billing, credit card processing via Stripe",
      "Interactive proposals with legal e-signatures",
      "Automated intake forms with auto-project kickoff",
      "AI Workspace with Model Context Protocol (MCP) tool orchestration",
    ],
  };
}

export function getBreadcrumbSchema(breadcrumbs: Array<{ label: string; href?: string }>) {
  if (!breadcrumbs || breadcrumbs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, idx) => {
      let itemUrl: string | undefined;
      if (crumb.href) {
        itemUrl = crumb.href.startsWith("http")
          ? crumb.href
          : `${BASE_URL}${crumb.href.startsWith("/") ? crumb.href : `/${crumb.href}`}`;
        // Ensure trailing slash for directory URLs (unless it has a file extension or anchor)
        if (!itemUrl.endsWith("/") && !itemUrl.includes("#") && !itemUrl.includes(".")) {
          itemUrl = `${itemUrl}/`;
        }
      }

      return {
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.label,
        ...(itemUrl ? { item: itemUrl } : {}),
      };
    }),
  };
}

export function getFAQSchema(items: Array<{ q: string; a: string }>) {
  if (!items || items.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function getServiceSchema(name: string, description: string, path: string) {
  const url = `${BASE_URL}/${path.replace(/^\/|\/$/g, "")}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${name} - EidonCore`,
    serviceType: name,
    provider: {
      "@id": `${BASE_URL}/#organization`,
    },
    url,
    description,
    areaServed: "Global",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "EidonCore Platform Plans",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `${name} on EidonCore`,
          },
        },
      ],
    },
  };
}

export function getPricingProductSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "EidonCore Agency Management Platform",
    image: `${BASE_URL}/images/og-image.webp`,
    description:
      "All-in-one agency operating system with white-label client portals, project tracking, invoices, CRM, and AI workspace.",
    brand: {
      "@type": "Brand",
      name: "EidonCore",
    },
    manufacturer: {
      "@id": `${BASE_URL}/#organization`,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: "0",
      highPrice: "199",
      offerCount: "3",
      offers: [
        {
          "@type": "Offer",
          name: "Free Plan",
          price: "0",
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          url: `${BASE_URL}/pricing/`,
          description: "Free permanent plan for freelancers and solo consultants getting started.",
        },
        {
          "@type": "Offer",
          name: "Pro Plan",
          price: "79",
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          url: `${BASE_URL}/pricing/`,
          description: "Flat $79/mo ($67/mo billed annually ($799/yr)) for 15 team members, 50 client organizations, 100 active projects, and a branded client portal.",
        },
        {
          "@type": "Offer",
          name: "Enterprise Plan",
          price: "199",
          priceCurrency: "USD",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          url: `${BASE_URL}/pricing/`,
          description: "Flat $199/mo ($150/mo billed annually ($1,799/yr)) for unlimited team members, unlimited projects, and custom CNAME domains.",
        },
      ],
    },
  };
}

export function getBlogPostingSchema(article: {
  title: string;
  summary: string;
  date: string;
  dateModified?: string;
  href: string;
  author?: string;
  image?: string;
}) {
  const articleUrl = article.href.startsWith("http")
    ? article.href
    : `${BASE_URL}${article.href.startsWith("/") ? article.href : `/${article.href}`}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    url: articleUrl,
    datePublished: article.date,
    dateModified: article.dateModified || article.date,
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    author: {
      "@type": "Person",
      name: article.author || "Zaed Bin Abedin Tonmoy",
      url: `${BASE_URL}/about/zaed/`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    image: `${BASE_URL}${article.image || "/images/og-image.webp"}`,
  };
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  type?: string | string[];
}) {
  const normalizedPath = article.path.startsWith("/") ? article.path : `/${article.path}`;
  const articleUrl = article.path.startsWith("http")
    ? article.path
    : `${BASE_URL}${normalizedPath}`;
  const published = article.datePublished || "2026-03-01";
  const modified = article.dateModified || published;

  return {
    "@context": "https://schema.org",
    "@type": article.type || "Article",
    headline: article.title,
    description: article.description,
    url: articleUrl,
    datePublished: published,
    dateModified: modified,
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    author: {
      "@type": "Person",
      name: "Zaed Bin Abedin Tonmoy",
      url: `${BASE_URL}/about/zaed/`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    image: `${BASE_URL}/images/og-image.webp`,
  };
}
