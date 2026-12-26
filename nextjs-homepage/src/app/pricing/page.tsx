"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import KeyTakeaways from "@/components/KeyTakeaways";
import CTA from "@/components/CTA";
import FAQSection from "@/components/FAQSection";
import Testimonials from "@/components/Testimonials";
import { StaggerGroup, StaggerItem } from "@/components/StaggerReveal";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedText from "@/components/AnimatedText";
import AnimatedButton from "@/components/AnimatedButton";
import SectionBadge from "@/components/SectionBadge";
import JsonLd from "@/components/JsonLd";
import AgencyCostCalculator from "@/components/AgencyCostCalculator";
import { getPricingProductSchema } from "@/lib/schema";
import { Check, X, Shield, Lock, Users, Zap, HelpCircle, ChevronDown, ArrowRight } from "lucide-react";

interface PlanTier {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  annualTotal: number;
  description: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

const PLANS: PlanTier[] = [
  {
    id: "free",
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    annualTotal: 0,
    description: "For freelancers and solo consultants getting started.",
    features: [
      "2 Team Members",
      "3 Client Organizations",
      "5 Active Projects",
      "3 Productized Services",
      "500 MB Secure Storage",
      "10 Chat Channels",
      "Basic Financial Reports",
      "In-App Reminders",
      "Executive Dashboard & KPIs",
    ],
    ctaLabel: "Get Started Free",
    ctaHref: "https://register.eidoncore.com/",
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 79,
    annualPrice: 67,
    annualTotal: 799,
    popular: true,
    description: "For growing agencies that need full autonomous power.",
    features: [
      "15 Team Members",
      "50 Client Organizations",
      "100 Active Projects",
      "30 Productized Services",
      "20 Workflow Automations",
      "20 Recurring Invoices",
      "10 Intake Forms",
      "5 Custom Permission Roles",
      "10 GB Cloud Storage",
      "50 Chat Channels",
      "Advanced Revenue Reports",
      "Custom Branded Emails",
      "Branded Client Portal",
      "Credit Notes & Refunds",
      "Client Health Scoring",
    ],
    ctaLabel: "Start 14-Day Free Trial",
    ctaHref: "https://register.eidoncore.com/",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: 199,
    annualPrice: 150,
    annualTotal: 1799,
    description: "For established agencies that demand total isolation and scale.",
    features: [
      "Unlimited Team Members",
      "Unlimited Client Organizations",
      "Unlimited Active Projects",
      "Unlimited Services & Catalogs",
      "Unlimited Workflow Automations",
      "Unlimited Everything",
      "100 GB Cloud Storage",
      "Custom SMTP Gateway",
      "Custom CNAME Domains",
      "Total White-Labeling (No EidonCore badge)",
      "Dedicated Security Policies",
      "Member Impersonation for Support",
    ],
    ctaLabel: "Contact Enterprise Sales",
    ctaHref: "/contact/",
  },
];

const COMPARISON_ROWS = [
  {
    category: "Team & Capacity",
    items: [
      { name: "Team Members", free: "2", pro: "15", enterprise: "Unlimited" },
      { name: "Client Organizations", free: "3", pro: "50", enterprise: "Unlimited" },
      { name: "Active Projects", free: "5", pro: "100", enterprise: "Unlimited" },
      { name: "Cloud Storage", free: "500 MB", pro: "10 GB", enterprise: "100 GB" },
      { name: "Custom Roles & Permissions", free: "Standard", pro: "5 Custom Roles", enterprise: "Granular Matrix" },
    ],
  },
  {
    category: "Modules & Features",
    items: [
      { name: "AI Workspace (MCP Agents)", free: false, pro: "Read + Task Updates", enterprise: "Full Write Access" },
      { name: "Project Milestones & Budgets", free: true, pro: true, enterprise: true },
      { name: "Task Kanban & Timers", free: true, pro: true, enterprise: true },
      { name: "CRM & Pipelines", free: "Basic", pro: "Advanced + Health Scoring", enterprise: "Full Custom Fields" },
      { name: "Recurring Invoicing & Stripe", free: "Manual", pro: "20 Recurring", enterprise: "Unlimited Recurring" },
      { name: "Automations Builder", free: false, pro: "20 Active", enterprise: "Unlimited" },
      { name: "Support Ticketing & SLAs", free: "Tickets, No SLAs", pro: true, enterprise: true },
      { name: "Financial & Revenue Reports", free: "Basic", pro: "Advanced", enterprise: "Executive + Custom Export" },
    ],
  },
  {
    category: "Branding & Customization",
    items: [
      { name: "Branded Client Portal", free: false, pro: true, enterprise: true },
      { name: "Custom Domain (CNAME)", free: false, pro: false, enterprise: true },
      { name: "Custom SMTP Email Gateway", free: false, pro: false, enterprise: true },
      { name: "Remove EidonCore Branding", free: false, pro: false, enterprise: true },
      { name: "Priority Support SLA", free: "Community", pro: "Standard", enterprise: "Priority email" },
    ],
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <JsonLd schema={getPricingProductSchema()} />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Inner Hero */}
        <InnerHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Pricing" },
          ]}
          eyebrow="Predictable Agency Pricing"
          title="Plans That Scale With Your Agency"
          description="Start with a 14-day free PRO trial. No credit card required. Flat transparent pricing - never pay per-seat penalties again."
        >
          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center gap-1 sm:gap-2 p-1 sm:p-1.5 max-w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-full shadow-2xs">
            <button
              type="button"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                !annual
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Monthly billing
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                annual
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <span>Annual billing</span>
              <span className="px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 whitespace-nowrap shrink-0">
                SAVE UP TO 25%
              </span>
            </button>
          </div>
        </InnerHero>

        {/* 3 Pricing Cards Grid */}
        <section className="pt-6 pb-16 md:pt-10 md:pb-24 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <StaggerGroup viewportAmount={0.01} className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
              {PLANS.map((plan) => {
                const price = annual ? plan.annualPrice : plan.monthlyPrice;
                const annualSavePct =
                  plan.monthlyPrice > 0 && plan.annualTotal > 0
                    ? Math.round((1 - plan.annualTotal / (plan.monthlyPrice * 12)) * 100)
                    : 0;

                return (
                  <StaggerItem
                    key={plan.id}
                    className={`relative rounded-3xl p-5 sm:p-9 flex flex-col justify-between transition-[border-color,background-color,box-shadow] duration-200 ${
                      plan.popular
                        ? "bg-[#F8FAFC] border-2 border-[#3F72AF] shadow-lg shadow-[#3F72AF]/5"
                        : "bg-white border border-[#E2E8F0] hover:border-[#3F72AF]/40 hover:shadow-xs shadow-2xs"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#3F72AF] text-white font-mono text-[10.5px] font-bold uppercase tracking-wider rounded-full shadow-xs whitespace-nowrap">
                        Most Popular
                      </div>
                    )}

                    <div>
                      {/* Plan Header */}
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
                          {plan.name}
                        </h2>
                        {plan.id === "enterprise" && (
                          <Shield size={18} className="text-[#3F72AF]" />
                        )}
                      </div>

                      <p className="mt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                        {plan.description}
                      </p>

                      {/* Price Display */}
                      <div className="mt-6 pt-6 border-t border-[#E2E8F0] flex items-baseline gap-1.5">
                        <span className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
                          ${price}
                        </span>
                        <span className="text-xs sm:text-sm text-[#64748B] font-medium">
                          / month{" "}
                          {plan.annualTotal > 0 && (
                            <span className="text-[11px] text-emerald-600 font-semibold">
                              {annual
                                ? `(billed annually · $${plan.annualTotal}/yr · save ${annualSavePct}%)`
                                : `(or $${plan.annualPrice}/mo · $${plan.annualTotal}/yr · save ${annualSavePct}%)`}
                            </span>
                          )}
                        </span>
                      </div>

                      {/* Feature Bullet List */}
                      <div className="mt-7 flex flex-col gap-3">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-bold">
                          Included in {plan.name}:
                        </span>
                        {plan.features.map((feat) => (
                          <div key={feat} className="flex items-start gap-2.5 text-xs text-[#334155]">
                            <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                              <Check size={11} />
                            </div>
                            <span className="font-medium leading-relaxed">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
                      <AnimatedButton
                        href={plan.ctaHref}
                        variant={plan.popular ? "primary" : "secondary"}
                        className="w-full text-center"
                      >
                        {plan.ctaLabel}
                      </AnimatedButton>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>

        <KeyTakeaways
          items={[
            "Free ($0/mo forever) includes 2 team members, 3 client organizations, 5 active projects, and core agency modules with no credit card required.",
            "Pro ($79/mo monthly or $67/mo billed annually ($799/yr)) supports 15 team members, 50 client organizations, 100 active projects, and a branded client portal.",
            "Enterprise ($199/mo monthly or $150/mo billed annually ($1,799/yr)) includes unlimited team members, unlimited projects, unlimited clients, custom CNAME domains, full white-labeling, and priority email support.",
            "All paid plans include a 14-day free trial, direct Stripe payouts with zero platform markup, and the MCP AI Workspace (task updates on Pro, full write access on Enterprise).",
          ]}
        />

        {/* Detailed Feature Comparison Table */}
        <section className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <SectionBadge text="Side-By-Side Comparison" />
              <AnimatedHeading
                as="h2"
                text="Full Feature Matrix"
                className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] justify-center"
              />
              <AnimatedText
                text="Explore every limitation, included module, and enterprise security control across our plans."
                mode="line"
                className="mt-4 text-[#64748B] text-base leading-relaxed"
              />
            </div>

            {/* Responsive Table Wrapper */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F1F5F9]/60">
                      <th className="py-4 px-6 font-bold text-[#0F172A] w-2/5">Feature</th>
                      <th className="py-4 px-6 font-bold text-[#0F172A] w-1/5 text-center">Free</th>
                      <th className="py-4 px-6 font-bold text-[#3F72AF] w-1/5 text-center">Pro</th>
                      <th className="py-4 px-6 font-bold text-[#0F172A] w-1/5 text-center">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((group) => (
                      <React.Fragment key={group.category}>
                        <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                          <td
                            colSpan={4}
                            className="py-3 px-6 font-mono text-xs font-bold text-[#3F72AF] uppercase tracking-wider"
                          >
                            {group.category}
                          </td>
                        </tr>
                        {group.items.map((row) => (
                          <tr
                            key={row.name}
                            className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]/50 transition-colors"
                          >
                            <td className="py-3.5 px-6 font-medium text-[#334155]">{row.name}</td>
                            <td className="py-3.5 px-6 text-center text-[#64748B]">
                              {typeof row.free === "boolean" ? (
                                row.free ? (
                                  <Check size={16} className="text-emerald-600 inline" />
                                ) : (
                                  <X size={16} className="text-[#CBD5E1] inline" />
                                )
                              ) : (
                                <span className="font-semibold text-[#0F172A]">{row.free}</span>
                              )}
                            </td>
                            <td className="py-3.5 px-6 text-center bg-[#3F72AF]/5">
                              {typeof row.pro === "boolean" ? (
                                row.pro ? (
                                  <Check size={16} className="text-emerald-600 inline" />
                                ) : (
                                  <X size={16} className="text-[#CBD5E1] inline" />
                                )
                              ) : (
                                <span className="font-semibold text-[#3F72AF]">{row.pro}</span>
                              )}
                            </td>
                            <td className="py-3.5 px-6 text-center text-[#64748B]">
                              {typeof row.enterprise === "boolean" ? (
                                row.enterprise ? (
                                  <Check size={16} className="text-emerald-600 inline" />
                                ) : (
                                  <X size={16} className="text-[#CBD5E1] inline" />
                                )
                              ) : (
                                <span className="font-semibold text-[#0F172A]">{row.enterprise}</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  Compare Flat Pricing vs. Per-Seat Platforms
                </h3>
                <p className="text-xs text-[#64748B] mt-1">
                  See how Eidoncore&apos;s $0 / $79 / $199 flat tiers stack up against per-user agency tools.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
                <Link href="/compare/productive/" className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors">
                  vs Productive
                </Link>
                <Link href="/compare/scoro/" className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors">
                  vs Scoro
                </Link>
                <Link href="/compare/teamwork/" className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors">
                  vs Teamwork
                </Link>
                <Link href="/compare/clickup/" className="px-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors">
                  vs ClickUp
                </Link>
                <Link href="/compare/" className="px-3 py-1.5 rounded-lg bg-[#3F72AF]/10 border border-[#3F72AF]/20 text-[#3F72AF] hover:bg-[#3F72AF]/15 transition-colors inline-flex items-center gap-1">
                  All Comparisons <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Agency Seat-Cost Calculator */}
        <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
            <AgencyCostCalculator compact />
          </div>
        </section>

        {/* Customer Testimonials Carousel */}
        <Testimonials />

        {/* Unified FAQ Section */}
        <FAQSection />

        {/* Global CTA */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
