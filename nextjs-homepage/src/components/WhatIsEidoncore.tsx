import React from "react";
import Link from "next/link";

export const WHAT_IS_EIDONCORE_TEXT =
  "EidonCore is an AI agency management platform built for digital agencies, design studios, software development shops, consulting firms, and freelancers. It replaces separate subscriptions for client portals, project and task management, CRM, proposals with e-signatures, invoicing, support ticketing, and team messaging in one unified workspace, alongside a native AI Workspace with 111+ Model Context Protocol (MCP) tools for Claude, Cursor, and custom AI agents. EidonCore offers flat workspace pricing with zero per-seat fees across three plans: Free ($0/month forever), Pro ($29/month, or $23/month billed annually), and Enterprise ($79/month, or $63/month billed annually), with a 14-day free trial on paid plans. Built by EidonCore.";

export default function WhatIsEidoncore() {
  return (
    <section
      aria-labelledby="what-is-eidoncore-heading"
      className="py-10 bg-[#F8FAFC] border-y border-[#E7E7EA]"
    >
      <div className="max-w-[980px] mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2
              id="what-is-eidoncore-heading"
              className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight"
            >
              What is EidonCore?
            </h2>
            <Link
              href="/pricing/"
              className="text-xs font-mono font-medium text-[#3F72AF] hover:underline"
            >
              View Plans &amp; Pricing →
            </Link>
          </div>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            {WHAT_IS_EIDONCORE_TEXT}
          </p>
        </div>
      </div>
    </section>
  );
}
