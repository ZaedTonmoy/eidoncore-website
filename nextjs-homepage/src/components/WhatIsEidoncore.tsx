import React from "react";
import Link from "next/link";
import SectionBadge from "@/components/SectionBadge";

export const WHAT_IS_EIDONCORE_TEXT =
  "Eidoncore is an AI agency management platform built for digital agencies, design studios, software development shops, consulting firms, and freelancers. It replaces separate subscriptions for client portals, project and task management, CRM, proposals with e-signatures, invoicing, support ticketing, and team messaging in one unified workspace, alongside a native AI Workspace with 111+ Model Context Protocol (MCP) tools for Claude, Cursor, and custom AI agents. Eidoncore offers flat workspace pricing with zero per-seat fees across three plans: Free ($0/month forever), Pro ($29/month, or $23/month billed annually), and Enterprise ($79/month, or $63/month billed annually), with a 14-day free trial on paid plans. Built by Eidoncore.";

export default function WhatIsEidoncore() {
  return (
    <section
      aria-labelledby="what-is-eidoncore-heading"
      className="py-16 md:py-20 bg-[#F8FAFC] border-y border-[#E7E7EA]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Left: Eidoncore Logo */}
          <div className="md:col-span-4 flex flex-col items-start md:items-center justify-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-center p-4">
              <img
                src="/images/apple-touch-icon.png"
                alt="Eidoncore Logo"
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="mt-3 text-sm font-bold tracking-tight text-[#0F172A]">
              Eidoncore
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
              What is Eidoncore?
            </h2>
            <p className="text-sm sm:text-base text-[#4A4E57] leading-relaxed">
              {WHAT_IS_EIDONCORE_TEXT}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
