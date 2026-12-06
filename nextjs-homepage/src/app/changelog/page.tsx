"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import KeyTakeaways from "@/components/KeyTakeaways";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { getArticleSchema } from "@/lib/schema";
import { StaggerGroup, StaggerItem } from "@/components/StaggerReveal";
import changelogData from "@/data/changelog.json";
import { Sparkles, Wrench, Bug, CheckCircle2 } from "lucide-react";

interface ChangelogChange {
  type: string;
  text: string;
}

interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  summary: string;
  changes: ChangelogChange[];
}

const RELEASES = changelogData as ChangelogEntry[];

function getReleaseBadge(changes: ChangelogChange[]) {
  const hasFeature = changes.some((c) => c.type === "feature");
  const hasImprovement = changes.some((c) => c.type === "improvement");
  if (hasFeature) return { label: "NEW FEATURE", style: "bg-indigo-50 text-indigo-700 border-indigo-200" };
  if (hasImprovement) return { label: "IMPROVEMENT", style: "bg-blue-50 text-blue-700 border-blue-200" };
  return { label: "BUG FIX", style: "bg-emerald-50 text-emerald-700 border-emerald-200" };
}

function getReleaseIcon(changes: ChangelogChange[]) {
  const hasFeature = changes.some((c) => c.type === "feature");
  const hasImprovement = changes.some((c) => c.type === "improvement");
  if (hasFeature) return <Sparkles size={20} className="text-indigo-600" />;
  if (hasImprovement) return <Wrench size={20} className="text-blue-600" />;
  return <Bug size={20} className="text-emerald-600" />;
}

export default function ChangelogPage() {
  const [showAll, setShowAll] = useState(false);
  const visibleReleases = showAll ? RELEASES : RELEASES.slice(0, 12);
  const latest = RELEASES[0];

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <JsonLd
        schema={getArticleSchema({
          title: "What's New in EidonCore - Changelog",
          description:
            "All notable changes, new features, improvements, and bug fixes across every EidonCore platform release.",
          path: "/changelog/",
          datePublished: "2026-07-01",
          dateModified: latest?.date || "2026-11-30",
        })}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        <InnerHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Changelog" },
          ]}
          eyebrow="Release History"
          title="What's New in EidonCore"
          description={`Track every EidonCore platform release up to v${latest?.version || "9.16.1"} (${latest?.date || "2026-11-30"}), synced directly with our documentation changelog.`}
          ctaPrimary={{
            label: "Start Free Trial →",
            href: "https://register.eidoncore.com/",
          }}
          ctaSecondary={{
            label: "Read Documentation",
            href: "/docs/",
          }}
        />

        <KeyTakeaways
          items={[
            `Latest release: v${latest?.version || "9.16.1"} (${latest?.date || "2026-11-30"}) - ${latest?.title || "Phone Notifications Follow the Phone"}.`,
            "Recent v9.x releases added AI Copilot, Email & Gmail integration, Mobile app support, Expenses, and unified monthly AI token allowances.",
            "Every release is documented alongside our guides at /docs/ and on documentation.eidoncore.com/changelog.",
          ]}
        />

        <section className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <StaggerGroup className="flex flex-col gap-8">
              {visibleReleases.map((rel) => {
                const badge = getReleaseBadge(rel.changes);
                return (
                  <StaggerItem
                    key={rel.version}
                    className="group bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#3F72AF]/40 hover:shadow-xs transition-[border-color,background-color,box-shadow] duration-200"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-200">
                            {getReleaseIcon(rel.changes)}
                          </div>
                          <div>
                            <span className="font-mono text-xs font-bold text-[#3F72AF]">
                              v{rel.version}
                            </span>
                            <span className="text-xs text-[#64748B] ml-2 font-mono">
                              • {rel.date}
                            </span>
                          </div>
                        </div>

                        <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded font-semibold border whitespace-nowrap shrink-0 ${badge.style}`}>
                          {badge.label}
                        </span>
                      </div>

                      <h2 className="text-xl font-bold text-[#0F172A] tracking-tight group-hover:text-[#3F72AF] transition-colors">
                        {rel.title}
                      </h2>
                      {rel.summary && (
                        <p className="mt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                          {rel.summary}
                        </p>
                      )}

                      {rel.changes.length > 0 && (
                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-[#F1F5F9]">
                          {rel.changes.map((c, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-[#334155]">
                              <CheckCircle2 size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                              <span>{c.text}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>

            {RELEASES.length > 12 && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors shadow-2xs"
                >
                  {showAll ? "Show recent 12 releases" : `Show all ${RELEASES.length} releases`}
                </button>
              </div>
            )}
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
}
