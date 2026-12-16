"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import AgencyCostCalculator from "@/components/AgencyCostCalculator";
import { getFAQSchema } from "@/lib/schema";
import { ArrowRight } from "lucide-react";

const CALCULATOR_FAQS = [
  {
    q: "How does Eidoncore flat pricing work for growing agencies?",
    a: "Eidoncore charges per workspace tier rather than per user seat: Free ($0/mo for 2 members), Pro ($79/mo or $67/mo annual for up to 15 members), and Enterprise ($199/mo or $150/mo annual for unlimited team members).",
  },
  {
    q: "Why do per-seat agency tools get expensive quickly?",
    a: "Platforms like Productive, Teamwork.com, and Scoro charge per internal user each month and enforce 3-to-5 seat minimums. Adding part-time specialists, contractors, or account managers multiplies your monthly software bill.",
  },
  {
    q: "Does Eidoncore charge extra for client portal users?",
    a: "No. Client users invited to your white-label client portal are included within your plan limits without per-client seat fees.",
  },
];

export default function AgencyCostCalculatorPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Agency Software Seat-Cost vs. Flat Pricing Calculator — Eidoncore",
    url: "https://eidoncore.com/agency-cost-calculator/",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Interactive calculator comparing per-seat agency management platforms against Eidoncore's flat workspace pricing.",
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
          description="Calculate how much your digital agency spends on per-seat project and PSA tools—and see your annual savings with Eidoncore's flat pricing."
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
