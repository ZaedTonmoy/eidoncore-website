"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import KeyTakeaways from "@/components/KeyTakeaways";
import CTA from "@/components/CTA";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import { siteContent } from "@/content/site-content";
import { StaggerGroup, StaggerItem } from "@/components/StaggerReveal";
import AnimatedHeading from "@/components/AnimatedHeading";
import { HelpCircle, MessageSquare, Mail, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

const EXTENDED_FAQS: FAQItem[] = [
  ...siteContent.faq.items,
  {
    q: "How many team members and clients are included on the Free plan?",
    a: "The Free plan ($0/month) includes up to 2 team members, 3 client organizations, and 5 active projects with no credit card required.",
  },
  {
    q: "What are your support hours and SLA options?",
    a: "Free plans include community support. Pro plans ($29/mo) include standard support Mon–Fri, 9am–6pm EST with an average response time under 4 hours. Enterprise plans ($79/mo) include dedicated 24/7 SLA support.",
  },
  {
    q: "How do client payments and Stripe Connect payouts work?",
    a: "Connect your own Stripe account via Stripe Connect so client invoice payments and recurring retainers go directly to your agency's bank account with zero Eidoncore transaction markup.",
  },
  {
    q: "How does Eidoncore secure MCP AI assistant access?",
    a: "AI connections to Claude, Cursor, or other MCP clients use OAuth 2.1 with PKCE, scoped permissions, and role-based access control so AI agents can only access what the authenticated user is permitted to see.",
  },
  {
    q: "Do my clients have to pay for portal seats?",
    a: "No. Client portal users are never billed as team seats. Your clients log in to your white-labeled portal to review deliverables, approve proposals, pay invoices, and submit tickets at no extra per-client seat fee.",
  },
  {
    q: "Can I export my agency data if I ever decide to leave?",
    a: "Yes. You retain full ownership of your clients, projects, tasks, files, and invoice records, and can export your workspace data at any time.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Inner Hero */}
        <InnerHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "FAQ" },
          ]}
          eyebrow="Help & Knowledge Base"
          title="Frequently Asked Questions"
          description="Everything you need to know about Eidoncore plans, AI tools, client portals, and security. Need more help? Our team is always here for you."
          ctaPrimary={{
            label: "Contact Support →",
            href: "/contact/",
          }}
          ctaSecondary={{
            label: "Start Free Trial",
            href: "https://register.eidoncore.com/",
          }}
        />

        <KeyTakeaways
          items={[
            "Eidoncore offers a permanent Free plan ($0) for up to 2 team members plus flat workspace pricing: Pro at $29/mo (15 members) and Enterprise at $79/mo (unlimited members).",
            "Pro and Enterprise workspaces support custom CNAME domains (e.g., portal.youragency.com) with automated SSL and zero Eidoncore branding.",
            "After the 14-day Pro trial, workspaces automatically downgrade to Free with zero data loss and no credit card required upfront.",
            "All workspace data is protected by AES-256 encryption, TLS 1.3, 2FA support, and strict multi-tenant isolation.",
          ]}
        />

        {/* Quick Resource Bento Cards (Platform modules box style & slow reveal) */}
        <section className="py-16 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <StaggerItem className="group bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#3F72AF]/40 hover:shadow-xs transition-[border-color,background-color,box-shadow] duration-200">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#3F72AF] border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                    <MessageSquare size={20} />
                  </div>
                  <h2 className="text-base font-semibold text-[#0F172A] tracking-tight group-hover:text-[#3F72AF] transition-colors">
                    Responsive Support
                  </h2>
                  <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                    Standard support Mon–Fri, 9am–6pm EST on Pro, plus dedicated 24/7 SLA support on Enterprise.
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B] group-hover:text-[#0F172A] transition-colors">
                  <a href="/contact/" className="font-medium text-[11px] inline-flex items-center gap-1">
                    Talk to our team <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </StaggerItem>

              <StaggerItem className="group bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#3F72AF]/40 hover:shadow-xs transition-[border-color,background-color,box-shadow] duration-200">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                    <Sparkles size={20} />
                  </div>
                  <h2 className="text-base font-semibold text-[#0F172A] tracking-tight group-hover:text-[#3F72AF] transition-colors">
                    Free Assisted Migration (Pro &amp; Enterprise)
                  </h2>
                  <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                    Moving from Asana, ClickUp, or QuickBooks? Our team provides complimentary data migration for Pro and Enterprise plans.
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B] group-hover:text-[#0F172A] transition-colors">
                  <a href="/contact/" className="font-medium text-[11px] inline-flex items-center gap-1">
                    Request migration <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </StaggerItem>

              <StaggerItem className="group bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#3F72AF]/40 hover:shadow-xs transition-[border-color,background-color,box-shadow] duration-200">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                    <ShieldCheck size={20} />
                  </div>
                  <h2 className="text-base font-semibold text-[#0F172A] tracking-tight group-hover:text-[#3F72AF] transition-colors">
                    Security & Trust Center
                  </h2>
                  <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                    Learn how we protect agency and client data with AES-256 encryption, TLS 1.3, and tenant isolation.
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B] group-hover:text-[#0F172A] transition-colors">
                  <a href="/security/" className="font-medium text-[11px] inline-flex items-center gap-1">
                    Security overview <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* Full FAQ Section (Core + Extended Questions) */}
        <FAQSection items={EXTENDED_FAQS} />

        {/* Global CTA */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
