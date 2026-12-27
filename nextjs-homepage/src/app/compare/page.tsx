"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import KeyTakeaways from "@/components/KeyTakeaways";
import CTA from "@/components/CTA";
import Testimonials from "@/components/Testimonials";
import { StaggerGroup, StaggerItem } from "@/components/StaggerReveal";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedText from "@/components/AnimatedText";
import SectionBadge from "@/components/SectionBadge";
import { Check, X, AlertCircle, ArrowRight, DollarSign, Layers, Shield, Zap } from "lucide-react";

interface Competitor {
  id: string;
  name: string;
  category: string;
  price: string;
  desc: string;
  tag: string;
}

const COMPETITORS: Competitor[] = [
  {
    id: "agencyhandy",
    name: "AgencyHandy",
    category: "Agency Ops",
    price: "From $29/mo",
    desc: "Client portals, proposals, tickets and chat, priced by team size: $29 a month for 1 user, $99 for 10 and $199 for 30. No permanent free plan.",
    tag: "Priced by Team Size",
  },
  {
    id: "kitchen",
    name: "Kitchen.co",
    category: "Client Portal",
    price: "Free, then $29/user",
    desc: "A white-label client portal with chat, boards, files and invoices. Its pricing page doesn't list a CRM, proposals or support tickets.",
    tag: "Portal First",
  },
  {
    id: "moxie",
    name: "Moxie",
    category: "Freelance Suite",
    price: "From $12/mo",
    desc: "Made for freelancers, with invoicing, proposals, projects and accounting. Its largest plan, Teams at $40 a month, includes up to five team members.",
    tag: "Up to Five People",
  },
  {
    id: "bonsai",
    name: "Bonsai",
    category: "Invoicing & Contracts",
    price: "From $15/user",
    desc: "Contracts, invoices, projects and time tracking, priced per user. The client portal, invoices and proposals start on Essentials at $25 a user each month.",
    tag: "Priced per User",
  },
  {
    id: "honeybook",
    name: "HoneyBook",
    category: "Event & Booking",
    price: "From $36/mo",
    desc: "Built for photographers and event bookings, with a scheduler, contracts and payments. More than 2 team members needs Premium at $129 a month.",
    tag: "Booking First",
  },
];

const MATRIX_SECTIONS = [
  {
    category: "Pricing & Plans",
    rows: [
      { feature: "Permanent Free Tier ($0/mo)", eidoncore: "Yes (2 team, 3 clients)", agencyhandy: "No", kitchen: "Yes (2 users)", moxie: "No", bonsai: "No", honeybook: "No" },
      { feature: "Lowest Paid Plan, Billed Monthly", eidoncore: "$79/mo", agencyhandy: "$29/mo", kitchen: "$29/user", moxie: "$12/mo", bonsai: "$15/user", honeybook: "$36/mo" },
      { feature: "Monthly Price for a 5-Person Team", eidoncore: "$79", agencyhandy: "$99", kitchen: "$145", moxie: "$40", bonsai: "$125 (Essentials)", honeybook: "$129" },
      { feature: "Most People on the Mid Plan", eidoncore: "15", agencyhandy: "10", kitchen: "Per user", moxie: "1", bonsai: "Per user", honeybook: "2" },
    ],
  },
  {
    category: "Project & Task Operations",
    rows: [
      { feature: "Kanban Boards & Subtasks", eidoncore: true, agencyhandy: true, kitchen: true, moxie: true, bonsai: true, honeybook: "Task lists" },
      { feature: "Live Time Tracking & Budgets", eidoncore: true, agencyhandy: "Time tracking", kitchen: "Not listed", moxie: "Time tracking", bonsai: true, honeybook: "Not listed" },
      { feature: "MCP Server for AI Assistants", eidoncore: "276+ tools", agencyhandy: true, kitchen: "Paid plans", moxie: "Pro and Teams", bonsai: "Beta", honeybook: "Claude and ChatGPT" },
    ],
  },
  {
    category: "Client CRM & White-Label",
    rows: [
      { feature: "CRM & Sales Pipeline", eidoncore: true, agencyhandy: true, kitchen: "Not listed", moxie: true, bonsai: true, honeybook: true },
      { feature: "Client Portal", eidoncore: true, agencyhandy: true, kitchen: true, moxie: "Pro and Teams", bonsai: "Essentials and up", honeybook: true },
      { feature: "Your Own Domain", eidoncore: "Enterprise", agencyhandy: "Team plans", kitchen: "Paid plans", moxie: "Pro and Teams", bonsai: "Planned", honeybook: "Custom URLs" },
    ],
  },
  {
    category: "Communication & Automation",
    rows: [
      { feature: "Workflow Automations", eidoncore: "Pro and Enterprise", agencyhandy: "Not listed", kitchen: "Zapier", moxie: "Pro and Teams", bonsai: true, honeybook: "Essentials and up" },
      { feature: "Integrated Client & Team Chat", eidoncore: true, agencyhandy: true, kitchen: true, moxie: "Shared inbox", bonsai: "Client messaging", honeybook: "Email and texts" },
      { feature: "Client Support Tickets", eidoncore: true, agencyhandy: true, kitchen: "Not listed", moxie: "Pro and Teams", bonsai: "Not listed", honeybook: "Not listed" },
    ],
  },
];

const PRICE_SOURCES = [
  { name: "AgencyHandy", href: "https://www.agencyhandy.com/pricing/" },
  { name: "Kitchen.co", href: "https://kitchen.co/pricing" },
  { name: "Moxie", href: "https://www.withmoxie.com/pricing" },
  { name: "Bonsai", href: "https://www.hellobonsai.com/pricing" },
  { name: "HoneyBook", href: "https://www.honeybook.com/pricing" },
];

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Inner Hero */}
        <InnerHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Compare" },
          ]}
          eyebrow="Market Comparison"
          title="How EidonCore Compares"
          description="See exactly how EidonCore stacks up against alternative agency platforms. Honest, feature-by-feature breakdowns to help your agency choose with confidence."
          ctaPrimary={{ label: "Start 14-Day Free Trial →", href: "https://register.eidoncore.com/" }}
          ctaSecondary={{ label: "View Pricing", href: "/pricing/" }}
        />

        <KeyTakeaways
          items={[
            "EidonCore replaces fragmented agency stacks with 21 native modules under flat pricing: $0 Free, $79/mo Pro (15 members), and $199/mo Enterprise (unlimited members).",
            "A 15-person team pays $79 a month on EidonCore Pro. The same team pays $375 a month on Productive Professional and about $375 on Teamwork.com Accelerate, both billed yearly.",
            "Moxie's largest plan stops at five team members, and HoneyBook needs its $129 a month plan for more than two. EidonCore Pro covers 15.",
            "EidonCore's MCP AI Workspace has 276+ tools, so Claude, Cursor and Windsurf can work with your projects, tasks, tickets and invoices.",
          ]}
        />

        {/* Competitor Overview Cards */}
        <section className="py-16 md:py-24 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <SectionBadge text="Direct Alternatives" />
              <AnimatedHeading
                as="h2"
                text="Evaluate Before You Switch"
                className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] justify-center"
              />
              <p className="mt-4 text-[#64748B] text-base leading-relaxed">
                Whether you&apos;re currently on a point solution or evaluating options, here is what each tool costs and who it suits, including where another tool may fit you better.
              </p>
            </div>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {COMPETITORS.map((comp) => (
                <StaggerItem
                  key={comp.id}
                  className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 sm:p-7 flex flex-col justify-between hover:border-[#3F72AF]/40 hover:bg-white hover:shadow-xs transition-[border-color,background-color,box-shadow] duration-200"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-mono font-bold text-[#64748B] uppercase tracking-wider bg-white border border-[#E2E8F0] px-2.5 py-1 rounded shadow-2xs whitespace-nowrap">
                        {comp.category}
                      </span>
                      <span className="text-xs font-bold text-[#DC2626] bg-rose-50 px-2 py-0.5 rounded font-mono whitespace-nowrap shrink-0">
                        {comp.price}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0F172A] tracking-tight">
                      EidonCore vs {comp.name}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      {comp.desc}
                    </p>
                  </div>

                  <Link href={`/compare/${comp.id}/`} className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#3F72AF] font-semibold">
                    <span>Why agencies pick EidonCore</span>
                    <ArrowRight size={13} />
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* Feature-by-Feature Matrix Table */}
        <section className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <SectionBadge text="Side-by-Side Table" />
              <AnimatedHeading
                as="h2"
                text="Quick Platform Comparison"
                className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] justify-center"
              />
              <p className="mt-4 text-[#64748B] text-base leading-relaxed">
                Prices and features read on each company&apos;s own pricing page on December 28, 2026. &ldquo;Not listed&rdquo; means the page doesn&apos;t mention it.
              </p>
            </div>

            {/* Responsive Table */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F1F5F9]/60">
                      <th className="py-4 px-6 font-bold text-[#0F172A] min-w-[200px]">Feature</th>
                      <th className="py-4 px-6 font-bold text-[#3F72AF] text-center bg-[#3F72AF]/5 min-w-[140px]">
                        EidonCore
                      </th>
                      <th className="py-4 px-6 font-semibold text-[#64748B] text-center min-w-[120px]">
                        AgencyHandy
                      </th>
                      <th className="py-4 px-6 font-semibold text-[#64748B] text-center min-w-[120px]">
                        Kitchen.co
                      </th>
                      <th className="py-4 px-6 font-semibold text-[#64748B] text-center min-w-[120px]">
                        Moxie
                      </th>
                      <th className="py-4 px-6 font-semibold text-[#64748B] text-center min-w-[120px]">
                        Bonsai
                      </th>
                      <th className="py-4 px-6 font-semibold text-[#64748B] text-center min-w-[120px]">
                        HoneyBook
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {MATRIX_SECTIONS.map((sec) => (
                      <React.Fragment key={sec.category}>
                        <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                          <td
                            colSpan={7}
                            className="py-3 px-6 font-mono text-xs font-bold text-[#3F72AF] uppercase tracking-wider"
                          >
                            {sec.category}
                          </td>
                        </tr>
                        {sec.rows.map((row) => (
                          <tr
                            key={row.feature}
                            className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]/50 transition-colors"
                          >
                            <td className="py-3.5 px-6 font-medium text-[#334155]">{row.feature}</td>
                            
                            {/* EidonCore Column */}
                            <td className="py-3.5 px-6 text-center font-bold text-[#3F72AF] bg-[#3F72AF]/5">
                              {typeof row.eidoncore === "boolean" ? (
                                <Check size={16} className="text-emerald-600 inline" />
                              ) : (
                                <span>{row.eidoncore}</span>
                              )}
                            </td>

                            {/* Competitor Columns */}
                            <td className="py-3.5 px-6 text-center text-[#64748B]">
                              {typeof row.agencyhandy === "boolean" ? (
                                row.agencyhandy ? (
                                  <Check size={15} className="text-emerald-600 inline" />
                                ) : (
                                  <X size={15} className="text-[#CBD5E1] inline" />
                                )
                              ) : (
                                row.agencyhandy
                              )}
                            </td>
                            <td className="py-3.5 px-6 text-center text-[#64748B]">
                              {typeof row.kitchen === "boolean" ? (
                                row.kitchen ? (
                                  <Check size={15} className="text-emerald-600 inline" />
                                ) : (
                                  <X size={15} className="text-[#CBD5E1] inline" />
                                )
                              ) : (
                                row.kitchen
                              )}
                            </td>
                            <td className="py-3.5 px-6 text-center text-[#64748B]">
                              {typeof row.moxie === "boolean" ? (
                                row.moxie ? (
                                  <Check size={15} className="text-emerald-600 inline" />
                                ) : (
                                  <X size={15} className="text-[#CBD5E1] inline" />
                                )
                              ) : (
                                row.moxie
                              )}
                            </td>
                            <td className="py-3.5 px-6 text-center text-[#64748B]">
                              {typeof row.bonsai === "boolean" ? (
                                row.bonsai ? (
                                  <Check size={15} className="text-emerald-600 inline" />
                                ) : (
                                  <X size={15} className="text-[#CBD5E1] inline" />
                                )
                              ) : (
                                row.bonsai
                              )}
                            </td>
                            <td className="py-3.5 px-6 text-center text-[#64748B]">
                              {typeof row.honeybook === "boolean" ? (
                                row.honeybook ? (
                                  <Check size={15} className="text-emerald-600 inline" />
                                ) : (
                                  <X size={15} className="text-[#CBD5E1] inline" />
                                )
                              ) : (
                                row.honeybook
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
            <p className="mt-4 text-xs text-[#64748B]">
              Sources:{" "}
              {PRICE_SOURCES.map((source, i) => (
                <React.Fragment key={source.name}>
                  {i > 0 && ", "}
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="text-[#3F72AF] underline hover:text-[#2F5F96]">
                    {source.name}
                  </a>
                </React.Fragment>
              ))}
              .
            </p>
          </div>
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-10">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  Comparing Enterprise PSA &amp; Project Platforms?
                </h3>
                <p className="text-xs text-[#64748B] mt-1">
                  See detailed breakdowns of flat agency pricing vs. per-seat minimums.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-semibold">
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/compare/productive/">EidonCore vs Productive</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/compare/scoro/">EidonCore vs Scoro</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/compare/teamwork/">EidonCore vs Teamwork.com</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#3F72AF]/30 bg-[#3F72AF]/5 text-[#3F72AF] hover:bg-[#3F72AF]/10 transition-colors inline-flex items-center gap-1">
                  <Link href="/agency-cost-calculator/">Seat-Cost Calculator</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/compare/suitedash/">EidonCore vs SuiteDash</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/compare/plutio/">EidonCore vs Plutio</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/compare/agiled/">EidonCore vs Agiled</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/compare/nifty/">EidonCore vs Nifty</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/compare/clickup/">EidonCore vs ClickUp</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/compare/monday/">EidonCore vs Monday.com</Link>
                  <ArrowRight size={12} />
                </span>
              </div>
            </div>
            <div className="mt-4 bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  Exploring Alternatives Guides?
                </h3>
                <p className="text-xs text-[#64748B] mt-1">
                  Full market roundups comparing pricing, portals, and agency delivery workflows.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-semibold">
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/alternatives/agencyhandy/">AgencyHandy Alternatives</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/alternatives/suitedash/">SuiteDash Alternatives</Link>
                  <ArrowRight size={12} />
                </span>
                <span className="px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1">
                  <Link href="/alternatives/honeybook/">HoneyBook Alternatives</Link>
                  <ArrowRight size={12} />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />

        {/* Unified FAQ */}
        {/* Global CTA */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
