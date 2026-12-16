import React from "react";
import Link from "next/link";
import SectionBadge from "@/components/SectionBadge";

export const WHAT_IS_EIDONCORE_TEXT =
  "EidonCore is an AI agency management platform built for digital agencies, design studios, software development shops, consulting firms, and freelancers. It replaces separate subscriptions for client portals, project and task management, CRM, proposals with e-signatures, invoicing, support ticketing, and team messaging across 21 unified modules, alongside a native AI Workspace with 276+ Model Context Protocol (MCP) tools secured with OAuth 2.1 for Claude, Cursor, and custom AI agents. EidonCore offers flat workspace pricing with zero per-seat fees across three plans: Free ($0/month forever for 2 team members, 3 client organizations, 5 active projects, and 500 MB storage), Pro ($79/month, or $799/year billed annually for 15 team members, 50 client organizations, 100 active projects, and 10 GB storage), and Enterprise ($199/month, or $1,799/year billed annually for unlimited team members, unlimited projects, and 100 GB storage), with a 14-day free Pro trial, AES-256 encryption at rest, TLS 1.3 in transit, and 0% platform markup on Stripe Connect payments. Built by Creation Wave.";

export default function WhatIsEidoncore() {
  return (
    <section
      aria-labelledby="what-is-eidoncore-heading"
      className="py-16 md:py-20 bg-[#F8FAFC] border-y border-[#E7E7EA]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Left: EidonCore Logo */}
          <div className="md:col-span-4 flex flex-col items-start md:items-center justify-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-center p-4">
              <img
                src="/images/apple-touch-icon.png"
                alt="EidonCore Logo"
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="mt-3 text-sm font-bold tracking-tight text-[#0F172A]">
              EidonCore
            </span>
            <Link
              href="/pricing/"
              className="mt-1 text-xs font-mono font-medium text-[#3F72AF] hover:underline"
            >
              View Plans &amp; Pricing →
            </Link>
          </div>

          {/* Right: Canonical Fact Block */}
          <div className="md:col-span-8">
            <SectionBadge text="Platform Overview" />
            <h2
              id="what-is-eidoncore-heading"
              className="mt-3 text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mb-4"
            >
              What is EidonCore?
            </h2>
            <p className="text-sm sm:text-base text-[#4A4E57] leading-relaxed">
              {WHAT_IS_EIDONCORE_TEXT}
            </p>
            <p className="mt-3 text-xs text-[#64748B]">
              Supports the open{" "}
              <a
                href="https://modelcontextprotocol.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3F72AF] underline hover:text-[#2F5F96]"
              >
                Model Context Protocol (MCP)
              </a>{" "}
              standard and direct{" "}
              <a
                href="https://stripe.com/connect"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3F72AF] underline hover:text-[#2F5F96]"
              >
                Stripe Connect
              </a>{" "}
              payouts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
