"use client";

import React, { useId, useState } from "react";

const MIN = 5;
const MAX = 30;

interface Plan {
  name: string;
  how: string;
  /** Yearly price in dollars, or the one-time price when `once` is set. */
  price: number;
  once?: boolean;
  own?: boolean;
}

// List prices with yearly billing, read on the companies' pricing pages on
// December 26, 2026. Keep these in step with the table in the cost guide.
function plansFor(people: number): Plan[] {
  return [
    people <= 5
      ? { name: "EidonCore on AppSumo, Tier 1", how: "paid once, 5 seats", price: 49, once: true, own: true }
      : people <= 15
        ? { name: "EidonCore on AppSumo, Tier 2", how: "paid once, 15 seats", price: 99, once: true, own: true }
        : { name: "EidonCore on AppSumo, Tier 3", how: "paid once, 50 seats", price: 179, once: true, own: true },
    { name: "SuiteDash Thrive", how: "flat, no limit on people", price: 480 },
    { name: "Plutio Pro", how: "flat, up to 30 people", price: 490 },
    people <= 15
      ? { name: "EidonCore Pro", how: "flat, up to 15 people", price: 799, own: true }
      : { name: "EidonCore Enterprise", how: "flat, no limit on people", price: 1799, own: true },
    {
      name: "ManyRequests Pro",
      how: people > 5 ? `5 seats included, ${people - 5} extra` : "5 seats included",
      price: 828 + 144 * Math.max(0, people - 5),
    },
    { name: "Teamwork.com Accelerate", how: "$24.99 a seat each month", price: 24.99 * 12 * people },
  ];
}

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const total = (plan: Plan, years: number) => (plan.once ? plan.price : plan.price * years);

export default function TeamCostSlider() {
  const [people, setPeople] = useState(10);
  const [years, setYears] = useState(1);
  const id = useId();
  const plans = plansFor(people);
  // One fixed scale per time span, so bars grow as the team does.
  const scale = 24.99 * 12 * MAX * years;

  return (
    <div className="my-7 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor={id} className="text-base font-bold text-[#0F172A]">
          Slide to your team size: <span className="text-[#2F5F96]">{people} people</span>
        </label>
        <div role="group" aria-label="Time span" className="inline-flex rounded-full border border-[#CBD5E1] bg-white p-1">
          {[1, 3].map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={years === n}
              onClick={() => setYears(n)}
              className={`min-h-9 rounded-full px-4 text-sm font-semibold transition-colors ${
                years === n ? "bg-[#0F172A] text-white" : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              {n === 1 ? "1 year" : "3 years"}
            </button>
          ))}
        </div>
      </div>

      <input
        id={id}
        type="range"
        min={MIN}
        max={MAX}
        value={people}
        onChange={(e) => setPeople(Number(e.target.value))}
        aria-valuetext={`${people} people`}
        className="mt-3 h-11 w-full cursor-pointer accent-[#2F5F96]"
      />
      <div className="flex justify-between text-xs text-[#64748B]" aria-hidden="true">
        <span>{MIN}</span>
        <span>{MAX}</span>
      </div>

      <ul className="mt-4 space-y-3.5">
        {plans.map((plan, i) => {
          const cost = total(plan, years);
          return (
            <li key={i}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="text-[#0F172A]">
                  <span className="font-semibold">{plan.name}</span>{" "}
                  <span className="block text-xs text-[#64748B] sm:inline">{plan.how}</span>
                </span>
                <span className="font-bold tabular-nums text-[#0F172A]">{usd(cost)}</span>
              </div>
              <div className="mt-1.5 h-3 rounded-r bg-[#E8EEF6]" aria-hidden="true">
                <div
                  className={`h-3 rounded-r transition-[width] duration-300 motion-reduce:transition-none ${
                    plan.own ? "bg-[#2F5F96]" : "bg-[#A9BDD6]"
                  }`}
                  style={{ width: `max(4px, ${((cost / scale) * 100).toFixed(2)}%)` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-[#64748B] leading-relaxed">
        List prices with yearly billing, read on December 26, 2026. Features differ between these tools, so compare
        more than price.
      </p>
    </div>
  );
}
