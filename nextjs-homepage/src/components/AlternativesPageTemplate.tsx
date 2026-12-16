"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import KeyTakeaways from "@/components/KeyTakeaways";
import CTA from "@/components/CTA";
import FAQSection from "@/components/FAQSection";
import JsonLd from "@/components/JsonLd";
import { getArticleSchema, getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";
import { ArrowRight, Check } from "lucide-react";

export interface AlternativeItem {
  name: string;
  startingPrice: string;
  bestFor: string;
  standout: string;
  compareHref?: string;
}

export interface AlternativesData {
  slug: string;
  targetName: string;
  title: string;
  eyebrow: string;
  lastChecked: string;
  description: string;
  directAnswer: string;
  whySwitch: string[];
  alternatives: AlternativeItem[];
  faqs: Array<{ q: string; a: string }>;
}

export const ALTERNATIVES_DATA: Record<string, AlternativesData> = {
  agencyhandy: {
    slug: "agencyhandy",
    targetName: "AgencyHandy",
    title: "Best AgencyHandy Alternatives for Agencies",
    eyebrow: "Alternatives Guide · Updated December 2026",
    lastChecked: "December 2026",
    description:
      "Looking for an AgencyHandy alternative with a permanent free plan, e-signature proposals, flat team pricing, or native AI workflows? Compare the top options side by side.",
    directAnswer:
      "EidonCore is the best overall AgencyHandy alternative for digital agencies that want flat workspace pricing ($0 Free, $79/mo Pro for 15 seats), native proposals with e-signatures, CRM pipelines, and a 111+ tool MCP AI Workspace. Other strong alternatives include SuiteDash (for heavy custom forms), Kitchen.co (for inbox-style file approvals), Productive (for multi-entity PSA forecasting), and Bonsai (for solo freelancers).",
    whySwitch: [
      "AgencyHandy starts at $49/month with no permanent free tier.",
      "Agencies wanting native proposals with e-signatures, CRM pipelines, and SLA ticketing often outgrow lightweight order portals.",
      "Teams adopting Claude or Cursor want Model Context Protocol (MCP) tools to automate client ops directly from their AI workspace.",
    ],
    alternatives: [
      {
        name: "EidonCore",
        startingPrice: "$0 Free / $79/mo Pro (15 seats)",
        bestFor: "All-in-one agency portals, CRM, proposals, billing & MCP AI workflows",
        standout: "Flat workspace pricing, 100% custom CNAME white-label portal, 111+ MCP AI tools",
        compareHref: "/compare/agencyhandy/",
      },
      {
        name: "SuiteDash",
        startingPrice: "From $19/mo",
        bestFor: "Agencies needing custom legacy forms and built-in LMS courses",
        standout: "Flat pricing tiers with deep conditional portal customization",
        compareHref: "/compare/suitedash/",
      },
      {
        name: "Kitchen.co",
        startingPrice: "From $29/mo",
        bestFor: "Design and creative teams wanting a clean client inbox & file approvals",
        standout: "Simple conversation-first client portal",
        compareHref: "/compare/kitchen/",
      },
      {
        name: "Productive",
        startingPrice: "From $11/user/mo (3-seat min)",
        bestFor: "Larger consultancies needing resource forecasting and multi-subsidiary finance",
        standout: "Deep PSA utilization and rate-card analytics",
        compareHref: "/compare/productive/",
      },
      {
        name: "Bonsai",
        startingPrice: "From $15–$25/user/mo",
        bestFor: "Solo freelancers focused on contracts, tax tracking, and simple time logs",
        standout: "Lightweight solo invoicing and US tax helpers",
        compareHref: "/compare/bonsai/",
      },
    ],
    faqs: [
      {
        q: "What is the best free AgencyHandy alternative?",
        a: "EidonCore offers a permanent $0/month Free plan that includes 2 team members, 3 client organizations, 5 active projects, 3 productized services, and a client portal, making it the strongest free AgencyHandy alternative.",
      },
      {
        q: "Which AgencyHandy alternative includes proposals and e-signatures?",
        a: "EidonCore includes interactive proposals with optional add-on toggles and legally binding e-signatures natively inside every workspace, alongside CRM pipelines and Stripe Connect invoicing.",
      },
      {
        q: "How does EidonCore pricing compare to AgencyHandy?",
        a: "AgencyHandy starts at $49/month. EidonCore offers a $0 Free tier, $79/month Pro for up to 15 team members, and $199/month Enterprise for unlimited team members.",
      },
    ],
  },
  suitedash: {
    slug: "suitedash",
    targetName: "SuiteDash",
    title: "Best SuiteDash Alternatives for Modern Agencies",
    eyebrow: "Alternatives Guide · Updated December 2026",
    lastChecked: "December 2026",
    description:
      "Want SuiteDash's flat pricing and white-label portals without the dated interface or weeks of setup? Explore the best SuiteDash alternatives for 2026.",
    directAnswer:
      "EidonCore is the top SuiteDash alternative for agencies that want a fast, modern white-label client portal, flat workspace pricing ($0 Free, $79/mo Pro, $199/mo Enterprise), and native MCP AI automation without weeks of configuration. Other notable alternatives include Plutio (for solo/micro-studio custom dashboards), Kitchen.co (for simple client messaging), Agiled (for bundled HR/payroll), and Teamwork.com (for Gantt-heavy delivery).",
    whySwitch: [
      "SuiteDash's interface and multi-step setup can feel overwhelming for both internal teams and clients.",
      "Modern agencies want fast onboarding, real-time messaging, Kanban delivery, and responsive mobile-friendly portals out of the box.",
      "SuiteDash lacks native Model Context Protocol (MCP) tooling for Claude, Cursor, and AI agent workflows.",
    ],
    alternatives: [
      {
        name: "EidonCore",
        startingPrice: "$0 Free / $79/mo Pro (15 seats)",
        bestFor: "Modern white-label client portals, projects, CRM, billing & MCP AI",
        standout: "Clean UI out of the box, 111+ MCP AI tools, flat pricing",
        compareHref: "/compare/suitedash/",
      },
      {
        name: "Plutio",
        startingPrice: "From $19/mo",
        bestFor: "Solo freelancers and micro-studios wanting customizable layouts",
        standout: "Visual drag-and-drop portal blocks",
        compareHref: "/compare/plutio/",
      },
      {
        name: "Agiled",
        startingPrice: "From $15/mo",
        bestFor: "Small agencies wanting internal HR and payroll in the same suite",
        standout: "Bundled CRM, contracts, and employee attendance",
        compareHref: "/compare/agiled/",
      },
      {
        name: "Kitchen.co",
        startingPrice: "From $29/mo",
        bestFor: "Creative teams prioritizing clean client threads and file feedback",
        standout: "Minimalist inbox-style client portal",
        compareHref: "/compare/kitchen/",
      },
      {
        name: "Teamwork.com",
        startingPrice: "From $10.99/user/mo (3-seat min)",
        bestFor: "Project-heavy agencies relying on Gantt charts and task dependencies",
        standout: "Mature resource scheduling and time tracking",
        compareHref: "/compare/teamwork/",
      },
    ],
    faqs: [
      {
        q: "What is the easiest SuiteDash alternative to set up?",
        a: "EidonCore is designed to launch in minutes with pre-configured client portals, Kanban boards, CRM pipelines, and Stripe Connect invoicing, no complex conditional-logic plumbing required.",
      },
      {
        q: "Does EidonCore support custom domain white-labeling like SuiteDash?",
        a: "Yes. EidonCore supports custom CNAME domains (such as portal.youragency.com) with automated SSL, custom branding, and custom SMTP email sending.",
      },
      {
        q: "Is there a SuiteDash alternative with flat pricing and a free plan?",
        a: "Yes. EidonCore has a permanent $0/month Free plan, a $79/month Pro plan for 15 team members, and a $199/month Enterprise plan for unlimited members.",
      },
    ],
  },
  honeybook: {
    slug: "honeybook",
    targetName: "HoneyBook",
    title: "Best HoneyBook Alternatives for Agencies",
    eyebrow: "Alternatives Guide · Updated December 2026",
    lastChecked: "December 2026",
    description:
      "Outgrowing HoneyBook's solo booking flows? Compare the best HoneyBook alternatives built for multi-person digital, design, dev, and marketing agencies.",
    directAnswer:
      "EidonCore is the best HoneyBook alternative for digital agencies because it combines white-label custom-domain portals, Kanban sprint boards, multi-member permissions, SLA support tickets, and MCP AI workflows with flat workspace pricing ($0 Free, $79/mo Pro, $199/mo Enterprise). Other strong options include Bonsai (for solo consultants), Moxie (for solo creatives), ClickUp (for internal task databases), and Productive (for larger PSA consultancies).",
    whySwitch: [
      "HoneyBook is tailored to photographers, event planners, and solo bookings rather than agile agency sprints or retainer delivery.",
      "HoneyBook lacks white-label custom-domain client portals, Kanban task boards, and SLA support ticketing.",
      "Growing agencies need multi-member role permissions and flat team pricing without jumping to $79+/mo just for basic team seats.",
    ],
    alternatives: [
      {
        name: "EidonCore",
        startingPrice: "$0 Free / $79/mo Pro (15 seats)",
        bestFor: "Digital, marketing, design & dev agencies needing portals, sprints & billing",
        standout: "Custom CNAME portal, Kanban boards, e-sign proposals, 111+ MCP tools",
        compareHref: "/compare/honeybook/",
      },
      {
        name: "Bonsai",
        startingPrice: "From $15–$25/user/mo",
        bestFor: "Solo consultants transitioning from HoneyBook's smart files",
        standout: "Simple proposals, contracts, and bookkeeping",
        compareHref: "/compare/bonsai/",
      },
      {
        name: "Moxie",
        startingPrice: "From $16–$25/mo",
        bestFor: "Solo freelancers wanting meeting scheduling and lightweight CRM",
        standout: "Clean solo pipeline and scheduler",
        compareHref: "/compare/moxie/",
      },
      {
        name: "ClickUp",
        startingPrice: "From $7/user/mo",
        bestFor: "Teams focused strictly on internal task hierarchies and docs",
        standout: "Deep task customization (requires external billing/portal tools)",
        compareHref: "/compare/clickup/",
      },
      {
        name: "Productive",
        startingPrice: "From $11/user/mo (3-seat min)",
        bestFor: "Mid-size agencies needing resource forecasting and profitability tracking",
        standout: "Multi-entity PSA budgeting",
        compareHref: "/compare/productive/",
      },
    ],
    faqs: [
      {
        q: "Why do digital agencies switch from HoneyBook to EidonCore?",
        a: "HoneyBook excels at session booking and smart files for solo creatives, whereas EidonCore adds Kanban project delivery, custom-domain white-label client portals, support ticketing, and flat pricing for up to 15 or unlimited team members.",
      },
      {
        q: "Does EidonCore handle proposals, contracts, and Stripe invoicing like HoneyBook?",
        a: "Yes. EidonCore includes interactive proposals with legally binding e-signatures, recurring retainer invoicing, milestone billing, and direct Stripe Connect payouts with zero platform markup.",
      },
      {
        q: "Can I migrate from HoneyBook without paying per-seat fees?",
        a: "Yes. EidonCore Pro is $79/month flat for up to 15 team members, and Enterprise is $199/month flat for unlimited team members.",
      },
    ],
  },
};

export default function AlternativesPageTemplate({ slug }: { slug: string }) {
  const data = ALTERNATIVES_DATA[slug] || ALTERNATIVES_DATA.agencyhandy;
  const pageUrl = `/alternatives/${data.slug}/`;

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <JsonLd
        schema={getBreadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Compare", href: "/compare/" },
          { label: `${data.targetName} Alternatives`, href: pageUrl },
        ])}
      />
      <JsonLd
        schema={getArticleSchema({
          title: data.title,
          description: data.description,
          path: pageUrl,
          datePublished: "2026-12-05",
          dateModified: "2026-12-05",
        })}
      />
      <JsonLd schema={getFAQSchema(data.faqs)} />
      <Navbar />

      <main id="main-content" className="flex-1">
        <InnerHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Compare", href: "/compare/" },
            { label: `${data.targetName} Alternatives` },
          ]}
          eyebrow={data.eyebrow}
          title={data.title}
          description={data.description}
          ctaPrimary={{ label: "Try EidonCore Free →", href: "https://register.eidoncore.com/" }}
          ctaSecondary={{ label: `EidonCore vs ${data.targetName}`, href: `/compare/${data.slug}/` }}
        />

        <KeyTakeaways
          items={[
            data.directAnswer,
            ...data.whySwitch.slice(0, 2),
          ]}
        />

        <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6 space-y-10">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                What is the best {data.targetName} alternative?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
                {data.directAnswer}
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                  Top {data.targetName} Alternatives Compared
                </h2>
                <span className="text-xs font-mono text-[#64748B]">
                  Last checked: {data.lastChecked}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                      <th className="py-3 px-4 font-semibold">Platform</th>
                      <th className="py-3 px-4 font-semibold">Starting Price</th>
                      <th className="py-3 px-4 font-semibold">Best For</th>
                      <th className="py-3 px-4 font-semibold">Standout Capability</th>
                      <th className="py-3 px-4 font-semibold">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {data.alternatives.map((alt, idx) => (
                      <tr
                        key={alt.name}
                        className={idx === 0 ? "bg-[#3F72AF]/5" : "hover:bg-[#F8FAFC]"}
                      >
                        <td className="py-4 px-4 font-bold text-[#0F172A]">{alt.name}</td>
                        <td className="py-4 px-4 font-mono text-xs text-[#334155]">
                          {alt.startingPrice}
                        </td>
                        <td className="py-4 px-4 text-[#4A4E57]">{alt.bestFor}</td>
                        <td className="py-4 px-4 text-[#4A4E57]">{alt.standout}</td>
                        <td className="py-4 px-4">
                          {alt.compareHref ? (
                            <Link
                              href={alt.compareHref}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#3F72AF] hover:underline whitespace-nowrap"
                            >
                              Compare <ArrowRight size={12} />
                            </Link>
                          ) : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4">
                Why agencies look beyond {data.targetName}
              </h2>
              <ul className="space-y-3">
                {data.whySwitch.map((reason) => (
                  <li key={reason} className="flex items-start gap-3 text-sm text-[#334155]">
                    <Check size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <FAQSection items={data.faqs} title={`${data.targetName} Alternatives FAQ`} />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
