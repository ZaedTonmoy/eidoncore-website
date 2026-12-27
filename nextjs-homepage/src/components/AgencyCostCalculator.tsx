"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calculator, Check, ArrowRight } from "lucide-react";

interface CalculatorProps {
  compact?: boolean;
}

export default function AgencyCostCalculator({ compact = false }: CalculatorProps) {
  const [seats, setSeats] = useState<number>(10);
  const [annual, setAnnual] = useState<boolean>(true);

  // EidonCore flat tiers (no per-seat fees)
  const eidoncoreTier =
    seats <= 2
      ? { name: "Free", cost: 0 }
      : seats <= 15
      ? { name: "Pro (up to 15 seats)", cost: annual ? 67 : 79 }
      : { name: "Enterprise (unlimited seats)", cost: annual ? 150 : 199 };

  // Verified per-seat agency platforms (mid-tier agency plans with seat minimums)
  const productiveCost = Math.round(
    Math.max(seats, 3) * (annual ? 25 : 29)
  );
  const teamworkCost = Math.round(
    Math.max(seats, 5) * (annual ? 24.99 : 29.99)
  );
  // Scoro lists one price per combination on its pricing page
  const scoroCost = Math.max(seats, 5) * 29;

  const avgCompetitorCost = Math.round(
    (productiveCost + teamworkCost + scoroCost) / 3
  );
  const monthlySavings = Math.max(0, avgCompetitorCost - eidoncoreTier.cost);
  const annualSavings = monthlySavings * 12;

  const formatUsd = (n: number) =>
    n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

  const rows = [
    {
      name: "EidonCore",
      plan: eidoncoreTier.name,
      monthlyCost: eidoncoreTier.cost,
      note: "Flat tier pricing — $0 per-seat fee",
      highlight: true,
      href: "/pricing/",
    },
    {
      name: "Productive.io",
      plan: "Professional (3-seat min)",
      monthlyCost: productiveCost,
      note: `${annual ? "$25" : "$29"}/user/mo × ${Math.max(seats, 3)} billed seats`,
      highlight: false,
      href: "/compare/productive/",
    },
    {
      name: "Teamwork.com",
      plan: "Accelerate (5-seat min)",
      monthlyCost: teamworkCost,
      note: `${annual ? "$24.99" : "$29.99"}/user/mo × ${Math.max(seats, 5)} billed seats`,
      highlight: false,
      href: "/compare/teamwork/",
    },
    {
      name: "Scoro",
      plan: "Projects & Resources (5-seat min)",
      monthlyCost: scoroCost,
      note: `$29/user/mo × ${Math.max(seats, 5)} billed seats`,
      highlight: false,
      href: "/compare/scoro/",
    },
  ];

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-10 shadow-xs">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#3F72AF] font-semibold">
            <Calculator size={13} />
            Agency Seat-Cost Calculator
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Flat Agency Pricing vs. Per-Seat Tools
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#64748B]">
            Adjust your team size to compare EidonCore&apos;s flat tiers against per-seat agency platforms.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] self-start">
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              annual
                ? "bg-[#0B0B0F] text-white"
                : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            Annual Billing
          </button>
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              !annual
                ? "bg-[#0B0B0F] text-white"
                : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            Monthly Billing
          </button>
        </div>
      </div>

      {/* Team Size Slider */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <label
            htmlFor="agency-seat-slider"
            className="text-sm font-semibold text-[#0F172A]"
          >
            Agency Team Size (Members &amp; Contractors)
          </label>
          <span className="px-3 py-1 rounded-lg bg-[#3F72AF]/10 border border-[#3F72AF]/20 text-sm font-bold text-[#3F72AF] tabular-nums">
            {seats} {seats === 1 ? "seat" : "seats"}
          </span>
        </div>
        <input
          id="agency-seat-slider"
          type="range"
          min={2}
          max={50}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          className="w-full accent-[#3F72AF] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1">
          <span>2 seats</span>
          <span>15 seats (Pro cap)</span>
          <span>30 seats</span>
          <span>50 seats</span>
        </div>
      </div>

      {/* Savings Banner */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#3F72AF]/25 bg-[#3F72AF]/5 p-5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-[#3F72AF] font-semibold">
            EidonCore Monthly Cost
          </p>
          <p className="mt-1.5 text-3xl font-extrabold text-[#0F172A] tabular-nums">
            {formatUsd(eidoncoreTier.cost)}
            <span className="text-xs font-normal text-[#64748B]">/mo</span>
          </p>
          <p className="mt-1 text-xs text-[#4A4E57]">{eidoncoreTier.name}</p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-semibold">
            Avg. Per-Seat Competitor
          </p>
          <p className="mt-1.5 text-3xl font-extrabold text-[#0F172A] tabular-nums">
            {formatUsd(avgCompetitorCost)}
            <span className="text-xs font-normal text-[#64748B]">/mo</span>
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Productive / Teamwork / Scoro avg.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 font-semibold">
            Estimated Annual Savings
          </p>
          <p className="mt-1.5 text-3xl font-extrabold text-emerald-700 tabular-nums">
            {formatUsd(annualSavings)}
            <span className="text-xs font-normal text-emerald-700/80">/yr</span>
          </p>
          <p className="mt-1 text-xs text-emerald-800/80">
            Save {formatUsd(monthlySavings)}/mo on seat fees
          </p>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8F0] text-[#64748B]">
              <th className="py-3 px-4 font-semibold">Platform</th>
              <th className="py-3 px-4 font-semibold">Compared Plan</th>
              <th className="py-3 px-4 font-semibold text-right">Monthly Cost</th>
              <th className="py-3 px-4 font-semibold text-right">Annual Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {rows.map((r) => (
              <tr
                key={r.name}
                className={r.highlight ? "bg-[#3F72AF]/5" : "hover:bg-[#F8FAFC]"}
              >
                <td className="py-3.5 px-4 font-bold text-[#0F172A]">
                  <Link href={r.href} className="hover:text-[#3F72AF] transition-colors inline-flex items-center gap-1.5">
                    {r.highlight && <Check size={14} className="text-emerald-600" />}
                    <span>{r.name}</span>
                  </Link>
                </td>
                <td className="py-3.5 px-4">
                  <span className="font-medium text-[#334155] block">{r.plan}</span>
                  <span className="text-[11px] text-[#64748B]">{r.note}</span>
                </td>
                <td className="py-3.5 px-4 text-right font-bold tabular-nums text-[#0F172A]">
                  {formatUsd(r.monthlyCost)}/mo
                </td>
                <td className="py-3.5 px-4 text-right font-mono text-xs tabular-nums text-[#4A4E57]">
                  {formatUsd(r.monthlyCost * 12)}/yr
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[11px] text-[#64748B]">
          Competitor estimates reflect publicly listed mid-tier agency plans and seat minimums (checked December 28, 2026).
        </p>
        <div className="flex items-center gap-3 shrink-0">
          {compact && (
            <Link
              href="/agency-cost-calculator/"
              className="text-xs font-semibold text-[#3F72AF] hover:underline inline-flex items-center gap-1"
            >
              Open Full Calculator <ArrowRight size={12} />
            </Link>
          )}
          <a
            href="https://register.eidoncore.com/"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#0B0B0F] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
          >
            Start 14-Day Free Trial →
          </a>
        </div>
      </div>
    </div>
  );
}
