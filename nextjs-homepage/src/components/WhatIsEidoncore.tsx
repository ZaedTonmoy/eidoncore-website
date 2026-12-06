import React from "react";
import Link from "next/link";
import SectionBadge from "@/components/SectionBadge";

export const WHAT_IS_EIDONCORE_TEXT =
  "Eidoncore is an AI agency management platform built for digital agencies, design studios, software development shops, consulting firms, and freelancers. It replaces separate subscriptions for client portals, project and task management, CRM, proposals with e-signatures, invoicing, support ticketing, and team messaging in one unified workspace, alongside a native AI Workspace with 111+ Model Context Protocol (MCP) tools for Claude, Cursor, and custom AI agents. Eidoncore offers flat workspace pricing with zero per-seat fees across three plans: Free ($0/month forever), Pro ($29/month, or $23/month billed annually), and Enterprise ($79/month, or $63/month billed annually), with a 14-day free trial on paid plans. Built by Eidoncore.";

export default function WhatIsEidoncore() {
  return (
    <section
      aria-labelledby="what-is-eidoncore-heading"
      className="py-16 md:py-20 bg-white border-b border-[#E7E7EA]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-8 sm:p-10 md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <SectionBadge text="Platform Overview" />
            <Link
              href="/pricing/"
              className="text-xs font-mono font-medium text-[#3F72AF] hover:underline"
            >
              View Plans &amp; Pricing →
            </Link>
          </div>
          <h2
            id="what-is-eidoncore-heading"
            className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mb-4"
          >
            What is Eidoncore?
          </h2>
          <p className="text-sm sm:text-base text-[#4A4E57] leading-relaxed max-w-4xl">
            {WHAT_IS_EIDONCORE_TEXT}
          </p>
        </div>
      </div>
    </section>
  );
}
