"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import KeyTakeaways from "@/components/KeyTakeaways";
import SectionBadge from "@/components/SectionBadge";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedButton from "@/components/AnimatedButton";
import { LeaderProfile } from "@/content/team-data";
import { ArrowLeft, ArrowRight, ChevronRight, Mail, Layers } from "lucide-react";

export default function TeamProfileTemplate({ profile }: { profile: LeaderProfile }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.bio,
    image: `https://eidoncore.com${profile.image}`,
    url: `https://eidoncore.com/about/${profile.slug}/`,
    worksFor: {
      "@type": "Organization",
      name: "Eidoncore, Inc.",
      url: "https://eidoncore.com",
    },
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <JsonLd schema={personSchema} />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Profile Hero */}
        <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#64748B] mb-8">
              <Link href="/" className="hover:text-[#0F172A] transition-colors">
                Home
              </Link>
              <ChevronRight size={12} className="text-[#94A3B8]" />
              <Link href="/about/" className="hover:text-[#0F172A] transition-colors">
                About
              </Link>
              <ChevronRight size={12} className="text-[#94A3B8]" />
              <span className="text-[#0F172A] font-medium truncate">{profile.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Portrait */}
              <div className="lg:col-span-5">
                <div className="bg-white border border-[#E2E8F0] rounded-3xl p-3 sm:p-4 shadow-xs max-w-md mx-auto lg:max-w-none">
                  <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/80">
                    <Image
                      src={profile.image}
                      alt={profile.name}
                      width={800}
                      height={1000}
                      priority
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="lg:col-span-7">
                <SectionBadge text={profile.eyebrow} />
                <AnimatedHeading
                  as="h1"
                  text={profile.name}
                  className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1]"
                />
                <p className="mt-2 text-base sm:text-lg font-semibold text-[#3F72AF]">
                  {profile.role} — Eidoncore, Inc.
                </p>

                <p className="mt-5 text-sm sm:text-base text-[#334155] leading-relaxed">
                  {profile.bio}
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
                  {profile.extendedBio}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  We build Eidoncore as an all-in-one AI agency management platform unifying 21 native modules and 111+ MCP AI tools, with plans starting at $0/month.
                </p>

                {/* Specialization Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {profile.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-[#E2E8F0] shadow-2xs whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <AnimatedButton
                    as="a"
                    href="/contact/"
                    variant="primary"
                    className="text-xs sm:text-sm px-5 py-2.5 font-semibold inline-flex items-center gap-2"
                  >
                    <Mail size={14} />
                    <span>Get in Touch</span>
                  </AnimatedButton>
                  <Link
                    href="/about/#leadership"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#E2E8F0] hover:border-[#3F72AF]/40 rounded-full text-xs sm:text-sm font-semibold text-[#0F172A] hover:text-[#3F72AF] transition-colors"
                  >
                    <ArrowLeft size={14} />
                    <span>All Leadership</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <KeyTakeaways
          items={[
            `${profile.name} serves as ${profile.role} at Eidoncore, Inc., founded in 2024.`,
            profile.bio,
            ...profile.focusAreas
              .slice(0, 2)
              .map((area) => `${area.title}: ${area.description}`),
          ]}
        />

        {/* Key Focus Areas */}
        <section className="py-16 md:py-24 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <SectionBadge text="Focus & Ownership" />
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                What {profile.shortName} Leads at Eidoncore
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {profile.focusAreas.map((area) => (
                <div
                  key={area.title}
                  className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A] tracking-tight">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Related Modules + Other Co-Founder Link */}
            <div className="mt-10 pt-8 border-t border-[#E7E7EA] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#64748B] mr-1">
                  <Layers size={13} className="text-[#3F72AF]" />
                  <span>Key Modules:</span>
                </span>
                {profile.modules.map((mod) => (
                  <Link
                    key={mod.href}
                    href={mod.href}
                    className="text-xs font-semibold text-[#0F172A] hover:text-[#3F72AF] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#3F72AF]/40 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    {mod.label}
                  </Link>
                ))}
              </div>

              <Link
                href={profile.otherLeader.href}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3F72AF] hover:underline shrink-0"
              >
                <span>
                  Meet {profile.otherLeader.name} ({profile.otherLeader.role})
                </span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
}
