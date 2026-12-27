"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { SourceLink } from "@/components/AgencyResearch";
import AgencyCostCalculator from "@/components/AgencyCostCalculator";
import { getFAQSchema } from "@/lib/schema";
import { ArrowRight } from "lucide-react";

const TEAM_SIZES = [5, 10, 15, 30];

const COST_ROWS = [
  { name: "EidonCore", prices: ["$79", "$79", "$79", "$199"] },
  { name: "Productive Professional", prices: ["$145", "$290", "$435", "$870"] },
  { name: "Teamwork.com Accelerate", prices: ["$150", "$300", "$450", "$900"] },
  { name: "Scoro Projects & Resources", prices: ["$145", "$290", "$435", "$870"] },
];

const PRICE_SOURCES = [
  { label: "Productive pricing", href: "https://productive.io/pricing/" },
  { label: "Teamwork.com pricing", href: "https://www.teamwork.com/pricing/" },
  { label: "Scoro pricing", href: "https://www.scoro.com/pricing/" },
  { label: "SuiteDash pricing", href: "https://suitedash.com/pricing/" },
  { label: "AgencyHandy pricing", href: "https://www.agencyhandy.com/pricing/" },
];

const CALCULATOR_FAQS = [
  {
    q: "How does EidonCore flat pricing work for growing agencies?",
    a: "EidonCore charges per workspace tier rather than per user seat: Free ($0/mo for 2 members), Pro ($79/mo or $67/mo annual for up to 15 members), and Enterprise ($199/mo or $150/mo annual for unlimited team members).",
  },
  {
    q: "Why do per-seat agency tools get expensive quickly?",
    a: "Productive costs $25 per user a month and has a 3-seat minimum. Teamwork.com Accelerate costs $24.99 per user and has a 5-seat minimum, both billed yearly. Scoro starts at $17 per user with a 5-user minimum. Every hire adds one more seat to the bill.",
  },
  {
    q: "Does EidonCore charge extra for client portal users?",
    a: "No. Free includes 10 client portal users, and Pro and Enterprise include unlimited client portal users at no extra cost.",
  },
];

export default function AgencyCostCalculatorPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Agency Software Seat-Cost vs. Flat Pricing Calculator | EidonCore",
    url: "https://eidoncore.com/agency-cost-calculator/",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Interactive calculator comparing per-seat agency management platforms against EidonCore's flat workspace pricing.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <JsonLd schema={webAppSchema} />
      <JsonLd schema={getFAQSchema(CALCULATOR_FAQS)} />
      <Navbar />

      <main id="main-content" className="flex-1">
        <InnerHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Pricing", href: "/pricing/" },
            { label: "Agency Cost Calculator" },
          ]}
          eyebrow="Interactive SaaS Cost Tool"
          title="Agency Per-Seat vs. Flat Pricing Calculator"
          description="Calculate how much your digital agency spends on per-seat project and PSA tools, and see your annual savings with EidonCore's flat pricing."
        />

        <section className="py-16 md:py-24 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
            <AgencyCostCalculator />

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/pricing/"
                className="group rounded-2xl border border-[#E2E8F0] bg-white p-5 hover:border-[#3F72AF]/40 transition-colors"
              >
                <div className="flex items-center justify-between text-sm font-bold text-[#0F172A] group-hover:text-[#3F72AF]">
                  <span>View All Plans</span>
                  <ArrowRight size={14} />
                </div>
                <p className="mt-1.5 text-xs text-[#64748B]">
                  Compare Free ($0), Pro ($79/mo), and Enterprise ($199/mo) limits.
                </p>
              </Link>
              <Link
                href="/compare/"
                className="group rounded-2xl border border-[#E2E8F0] bg-white p-5 hover:border-[#3F72AF]/40 transition-colors"
              >
                <div className="flex items-center justify-between text-sm font-bold text-[#0F172A] group-hover:text-[#3F72AF]">
                  <span>Compare Platforms</span>
                  <ArrowRight size={14} />
                </div>
                <p className="mt-1.5 text-xs text-[#64748B]">
                  Side-by-side breakdowns vs. Productive, Scoro, Teamwork, and Bonsai.
                </p>
              </Link>
              <Link
                href="/blog/how-to-scale-a-digital-agency-without-tool-sprawl/"
                className="group rounded-2xl border border-[#E2E8F0] bg-white p-5 hover:border-[#3F72AF]/40 transition-colors"
              >
                <div className="flex items-center justify-between text-sm font-bold text-[#0F172A] group-hover:text-[#3F72AF]">
                  <span>Scale Without Tool Sprawl</span>
                  <ArrowRight size={14} />
                </div>
                <p className="mt-1.5 text-xs text-[#64748B]">
                  How consolidating 5+ tools protects agency margins as you grow.
                </p>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
              What 5, 10, 15 and 30 People Cost per Month
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A4E57] leading-relaxed">
              A 10-person agency pays $79 a month on EidonCore Pro. The same 10 people cost $290 on Productive Professional, $300 on Teamwork.com Accelerate and $290 on Scoro Projects &amp; Resources. At 30 people, EidonCore Enterprise costs $199 and the other three cost $870 to $900.
            </p>
            <div className="mt-6 overflow-x-auto border border-[#E2E8F0] rounded-2xl">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]">
                    <th className="py-3.5 px-3 sm:px-5 font-semibold">Plan</th>
                    {TEAM_SIZES.map((size) => (
                      <th key={size} className="py-3.5 px-3 sm:px-5 font-semibold whitespace-nowrap">
                        {size} people
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                  {COST_ROWS.map((row, i) => (
                    <tr key={row.name} className={i === 0 ? "bg-[#3F72AF]/5" : undefined}>
                      <td className="py-3 px-3 sm:px-5 font-medium">{row.name}</td>
                      {row.prices.map((price, j) => (
                        <td key={j} className="py-3 px-3 sm:px-5 font-semibold text-[#0F172A] tabular-nums">
                          {price}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-[#64748B] leading-relaxed">
              Monthly billing, checked on December 28, 2026. Scoro lists one price for each combination. Some tools have flat prices too: SuiteDash starts at $19 a month and AgencyHandy costs $99 for 10 users. Sources:{" "}
              {PRICE_SOURCES.map((source, i) => (
                <React.Fragment key={source.href}>
                  {i > 0 && ", "}
                  <SourceLink {...source} />
                </React.Fragment>
              ))}
              .
            </p>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[820px] mx-auto px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {CALCULATOR_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <h3 className="text-base font-semibold text-[#0F172A]">{faq.q}</h3>
                  <p className="mt-2 text-sm text-[#4A4E57] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
}
