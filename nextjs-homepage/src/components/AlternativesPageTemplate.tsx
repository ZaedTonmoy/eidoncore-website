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
    lastChecked: "December 28, 2026",
    description:
      "Looking for an AgencyHandy alternative with a permanent free plan, e-signature proposals, flat team pricing, or native AI workflows? Compare the top options side by side.",
    directAnswer:
      "EidonCore is an AgencyHandy alternative for agencies that want a permanent free plan, e-signatures on proposals and 15 team members for $79 a month. AgencyHandy charges $99 a month for 10 users. SuiteDash suits teams that want unlimited staff from $19 a month, Kitchen.co suits a simple white-label portal, Productive suits larger consultancies, and Bonsai suits solo freelancers.",
    whySwitch: [
      "AgencyHandy has a 7-day trial and no permanent free plan. EidonCore has a $0 Free plan for 2 team members.",
      "AgencyHandy costs $29 a month for 1 user, $99 for 10 users and $199 for 30 users. EidonCore Pro covers 15 people for $79 a month.",
      "AgencyHandy's help docs show clients accepting a proposal with a button. EidonCore proposals collect an e-signature.",
    ],
    alternatives: [
      {
        name: "EidonCore",
        startingPrice: "$0 Free / $79/mo Pro (15 seats)",
        bestFor: "All-in-one agency portals, CRM, proposals, billing & MCP AI workflows",
        standout: "One flat price, e-signature proposals, support tickets, 276+ MCP AI tools",
        compareHref: "/compare/agencyhandy/",
      },
      {
        name: "SuiteDash",
        startingPrice: "From $19/mo",
        bestFor: "Teams that want unlimited staff and clients at a flat price",
        standout: "Unlimited staff on every plan, and course hosting on Pinnacle",
        compareHref: "/compare/suitedash/",
      },
      {
        name: "Kitchen.co",
        startingPrice: "Free for 2 users, then $29/user/mo",
        bestFor: "Design and creative teams wanting a clean client inbox & file approvals",
        standout: "White-label portal with a one-time lifetime plan",
        compareHref: "/compare/kitchen/",
      },
      {
        name: "Productive",
        startingPrice: "From $10/user/mo billed yearly (3-seat min)",
        bestFor: "Larger consultancies needing resource forecasting and multi-subsidiary finance",
        standout: "Deep PSA utilization and rate-card analytics",
        compareHref: "/compare/productive/",
      },
      {
        name: "Bonsai",
        startingPrice: "From $15/user/mo",
        bestFor: "Solo freelancers focused on contracts, invoices and time tracking",
        standout: "Contracts, invoices, scheduling and expense tracking",
        compareHref: "/compare/bonsai/",
      },
    ],
    faqs: [
      {
        q: "What is the best free AgencyHandy alternative?",
        a: "EidonCore offers a permanent $0/month Free plan that includes 2 team members, 3 client organizations, 5 active projects, 3 productized services, and a client portal, so you can run it without paying. Kitchen.co also has a free plan, for up to 2 internal users.",
      },
      {
        q: "Which AgencyHandy alternative includes proposals and e-signatures?",
        a: "EidonCore includes interactive proposals with optional add-on toggles and legally binding e-signatures natively inside every workspace, alongside CRM pipelines and Stripe Connect invoicing.",
      },
      {
        q: "How does EidonCore pricing compare to AgencyHandy?",
        a: "Billed monthly, AgencyHandy costs $29 for 1 user, $99 for 10 users and $199 for 30 users. EidonCore is free for 2 team members, $79 a month for 15 and $199 a month for unlimited team members.",
      },
    ],
  },
  suitedash: {
    slug: "suitedash",
    targetName: "SuiteDash",
    title: "Best SuiteDash Alternatives for Modern Agencies",
    eyebrow: "Alternatives Guide · Updated December 2026",
    lastChecked: "December 28, 2026",
    description:
      "Want flat pricing like SuiteDash's, plus a permanent free plan or support tickets before the top tier? Compare SuiteDash alternatives and their prices, checked in December 2026.",
    directAnswer:
      "EidonCore is a SuiteDash alternative for agencies that want a permanent free plan, or proposals and support tickets without the top plan. SuiteDash includes both on Pinnacle at $99 a month, and EidonCore Pro includes both at $79 a month for 15 team members. Plutio suits teams that want 30 contributors for $49 a month, Kitchen.co suits a simple portal, Agiled suits HR needs, and Teamwork.com suits resource scheduling.",
    whySwitch: [
      "SuiteDash has a 30-day trial and no permanent free plan. EidonCore has a $0 Free plan for 2 team members.",
      "On SuiteDash, proposals start on Thrive at $49 a month and support tickets are on Pinnacle at $99 a month.",
      "Both connect to Claude and other AI assistants through MCP. EidonCore's server has 276+ tools and SuiteDash's has about 160.",
    ],
    alternatives: [
      {
        name: "EidonCore",
        startingPrice: "$0 Free / $79/mo Pro (15 seats)",
        bestFor: "Modern white-label client portals, projects, CRM, billing & MCP AI",
        standout: "Free plan, tickets and proposals on Pro, 276+ MCP AI tools",
        compareHref: "/compare/suitedash/",
      },
      {
        name: "Plutio",
        startingPrice: "From $19/mo",
        bestFor: "Freelancers and small teams who also want a meeting scheduler",
        standout: "30 contributors on its $49 Pro plan",
        compareHref: "/compare/plutio/",
      },
      {
        name: "Agiled",
        startingPrice: "From $24/mo billed yearly (1 seat)",
        bestFor: "Small agencies wanting HR tools in the same suite",
        standout: "CRM, projects, documents and built-in AI workers",
        compareHref: "/compare/agiled/",
      },
      {
        name: "Kitchen.co",
        startingPrice: "Free for 2 users, then $29/user/mo",
        bestFor: "Creative teams prioritizing clean client threads and file feedback",
        standout: "Minimalist inbox-style client portal",
        compareHref: "/compare/kitchen/",
      },
      {
        name: "Teamwork.com",
        startingPrice: "Free for 5 users, then $9.99/user/mo billed yearly",
        bestFor: "Project-heavy agencies that schedule people by role",
        standout: "Mature resource scheduling and time tracking",
        compareHref: "/compare/teamwork/",
      },
    ],
    faqs: [
      {
        q: "Is EidonCore cheaper than SuiteDash?",
        a: "It depends on what you need. SuiteDash starts at $19 a month with unlimited staff, so it costs less if you only need its basic plan. If you need both proposals and support tickets, SuiteDash is $99 a month and EidonCore Pro is $79 a month for 15 team members.",
      },
      {
        q: "Does EidonCore support custom domain white-labeling like SuiteDash?",
        a: "Yes, on the Enterprise plan at $199 a month, which includes a custom domain (such as portal.youragency.com), full white-labeling and your own SMTP email sending. EidonCore Pro includes a branded client portal. SuiteDash includes white-labeling on every plan.",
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
    lastChecked: "December 28, 2026",
    description:
      "Outgrowing HoneyBook's solo booking flows? Compare the best HoneyBook alternatives built for multi-person digital, design, dev, and marketing agencies.",
    directAnswer:
      "EidonCore is a HoneyBook alternative for digital agencies that deliver ongoing projects rather than single bookings. It has Kanban boards, support tickets and a client portal, and costs $79 a month for 15 team members. HoneyBook needs its $129 a month Premium plan for more than 2 team members. Bonsai suits solo consultants, Moxie suits teams of up to five, ClickUp suits internal task tracking, and Productive suits larger consultancies.",
    whySwitch: [
      "HoneyBook is tailored to photographers, event planners, and solo bookings rather than agile agency sprints or retainer delivery.",
      "HoneyBook's Essentials plan stops at 2 team members. Premium has unlimited members and costs $129 a month, or $83 billed yearly.",
      "HoneyBook's pricing page doesn't list support tickets or Kanban project boards, which agencies on retainers use every day.",
    ],
    alternatives: [
      {
        name: "EidonCore",
        startingPrice: "$0 Free / $79/mo Pro (15 seats)",
        bestFor: "Digital, marketing, design & dev agencies needing portals, sprints & billing",
        standout: "Kanban boards, support tickets, e-sign proposals, 276+ MCP tools",
        compareHref: "/compare/honeybook/",
      },
      {
        name: "Bonsai",
        startingPrice: "From $15/user/mo",
        bestFor: "Solo consultants transitioning from HoneyBook's smart files",
        standout: "Proposals, contracts, scheduling and expense tracking",
        compareHref: "/compare/bonsai/",
      },
      {
        name: "Moxie",
        startingPrice: "From $12/mo",
        bestFor: "Freelancers and teams of up to five who want a scheduler and CRM",
        standout: "Clean solo pipeline and scheduler",
        compareHref: "/compare/moxie/",
      },
      {
        name: "ClickUp",
        startingPrice: "Free, then $12/user/mo",
        bestFor: "Teams focused strictly on internal task hierarchies and docs",
        standout: "Deep task customization (requires external billing/portal tools)",
        compareHref: "/compare/clickup/",
      },
      {
        name: "Productive",
        startingPrice: "From $10/user/mo billed yearly (3-seat min)",
        bestFor: "Mid-size agencies needing resource forecasting and profitability tracking",
        standout: "Multi-entity PSA budgeting",
        compareHref: "/compare/productive/",
      },
    ],
    faqs: [
      {
        q: "Why do digital agencies switch from HoneyBook to EidonCore?",
        a: "HoneyBook excels at session booking and smart files for solo creatives, while EidonCore adds Kanban project delivery, support tickets and flat pricing: $79 a month for 15 team members. On HoneyBook, more than 2 team members means the $129 a month Premium plan.",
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
          dateModified: "2026-12-28",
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
