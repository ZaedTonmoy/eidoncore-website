"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import CTA from "@/components/CTA";
import Testimonials from "@/components/Testimonials";
import { StaggerGroup, StaggerItem } from "@/components/StaggerReveal";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedText from "@/components/AnimatedText";
import AnimatedButton from "@/components/AnimatedButton";
import SectionBadge from "@/components/SectionBadge";
import AnimatedImage from "@/components/AnimatedImage";
import BlendedFeaturePreview from "@/components/BlendedFeaturePreview";
import ScreenshotComingSoon from "@/components/ScreenshotComingSoon";
import JsonLd from "@/components/JsonLd";
import { usePathname } from "next/navigation";
import KeyTakeaways from "@/components/KeyTakeaways";
import FAQSection from "@/components/FAQSection";
import { getServiceSchema, getFAQSchema } from "@/lib/schema";
import { MODULE_PLAN_FACTS } from "@/content/plan-facts";
import { Check, ArrowRight, Sparkles } from "lucide-react";

const MODULE_CROSS_LINKS: Record<string, Array<{ label: string; href: string }>> = {
  "ai workspace": [
    { label: "Automations", href: "/automations/" },
    { label: "Projects", href: "/projects/" },
    { label: "MCP AI Workflows Guide", href: "/blog/mcp-ai-workflows-for-digital-agencies/" },
    { label: "Integrations", href: "/integrations/" },
  ],
  "projects": [
    { label: "Tasks & Kanban", href: "/tasks/" },
    { label: "Client Portal", href: "/portal/" },
    { label: "Invoicing", href: "/invoicing/" },
    { label: "Scale Without Tool Sprawl", href: "/blog/how-to-scale-a-digital-agency-without-tool-sprawl/" },
  ],
  "tasks": [
    { label: "Projects", href: "/projects/" },
    { label: "Team Capacity", href: "/team/" },
    { label: "Notifications", href: "/notifications/" },
    { label: "Messaging", href: "/messaging/" },
  ],
  "crm & clients": [
    { label: "Proposals", href: "/proposals/" },
    { label: "Intake Forms", href: "/intake-forms/" },
    { label: "Client Portal", href: "/portal/" },
    { label: "Automated Onboarding Guide", href: "/blog/automated-agency-onboarding-workflows/" },
  ],
  "invoicing": [
    { label: "Proposals", href: "/proposals/" },
    { label: "Reports & Intelligence", href: "/reports/" },
    { label: "Digital Products", href: "/digital-products/" },
    { label: "Flat Pricing", href: "/pricing/" },
  ],
  "offerings & services": [
    { label: "Digital Products", href: "/digital-products/" },
    { label: "Intake Forms", href: "/intake-forms/" },
    { label: "Client Portal", href: "/portal/" },
    { label: "Automated Onboarding Guide", href: "/blog/automated-agency-onboarding-workflows/" },
  ],
  "proposals": [
    { label: "CRM", href: "/crm/" },
    { label: "Invoicing", href: "/invoicing/" },
    { label: "Intake Forms", href: "/intake-forms/" },
    { label: "Automated Onboarding Guide", href: "/blog/automated-agency-onboarding-workflows/" },
  ],
  "client portal": [
    { label: "White-Label & Domains", href: "/white-label/" },
    { label: "Support Tickets", href: "/tickets/" },
    { label: "Messaging", href: "/messaging/" },
    { label: "White-Label Client Portal Guide", href: "/blog/white-label-client-portal-for-agencies/" },
  ],
  "automations": [
    { label: "Intake Forms", href: "/intake-forms/" },
    { label: "Notifications", href: "/notifications/" },
    { label: "AI Workspace", href: "/ai-workspace/" },
    { label: "Automated Onboarding Guide", href: "/blog/automated-agency-onboarding-workflows/" },
  ],
  "messaging & chat": [
    { label: "Client Portal", href: "/portal/" },
    { label: "Notifications", href: "/notifications/" },
    { label: "Files", href: "/files/" },
    { label: "Support Tickets", href: "/tickets/" },
  ],
  "reports & intelligence": [
    { label: "Executive Dashboard", href: "/dashboard/" },
    { label: "Invoicing", href: "/invoicing/" },
    { label: "Team Capacity", href: "/team/" },
    { label: "Agency KPIs Guide", href: "/blog/important-agency-kpis-utilization-margin/" },
  ],
  "notifications": [
    { label: "Messaging", href: "/messaging/" },
    { label: "Automations", href: "/automations/" },
    { label: "Support Tickets", href: "/tickets/" },
    { label: "Client Portal", href: "/portal/" },
  ],
  "security & compliance": [
    { label: "White-Label & Domains", href: "/white-label/" },
    { label: "Client Portal", href: "/portal/" },
    { label: "Files", href: "/files/" },
    { label: "AI Workspace", href: "/ai-workspace/" },
  ],
  "team management": [
    { label: "Tasks & Kanban", href: "/tasks/" },
    { label: "Reports & Intelligence", href: "/reports/" },
    { label: "Projects", href: "/projects/" },
    { label: "Agency KPIs Guide", href: "/blog/important-agency-kpis-utilization-margin/" },
  ],
  "file management": [
    { label: "Client Portal", href: "/portal/" },
    { label: "Digital Products", href: "/digital-products/" },
    { label: "Messaging", href: "/messaging/" },
    { label: "Security", href: "/security/" },
  ],
  "intake forms": [
    { label: "Automations", href: "/automations/" },
    { label: "CRM", href: "/crm/" },
    { label: "Offerings & Services", href: "/services/" },
    { label: "Automated Onboarding Guide", href: "/blog/automated-agency-onboarding-workflows/" },
  ],
  "white-label & domains": [
    { label: "Client Portal", href: "/portal/" },
    { label: "Offerings & Services", href: "/services/" },
    { label: "Digital Products", href: "/digital-products/" },
    { label: "White-Label Client Portal Guide", href: "/blog/white-label-client-portal-for-agencies/" },
  ],
  "digital products": [
    { label: "Offerings & Services", href: "/services/" },
    { label: "Files", href: "/files/" },
    { label: "Invoicing", href: "/invoicing/" },
    { label: "White-Label & Domains", href: "/white-label/" },
  ],
  "dashboard": [
    { label: "Reports & Intelligence", href: "/reports/" },
    { label: "Projects", href: "/projects/" },
    { label: "Tasks & Kanban", href: "/tasks/" },
    { label: "Agency KPIs Guide", href: "/blog/important-agency-kpis-utilization-margin/" },
  ],
  "integrations": [
    { label: "Automations", href: "/automations/" },
    { label: "AI Workspace", href: "/ai-workspace/" },
    { label: "Invoicing", href: "/invoicing/" },
    { label: "MCP AI Workflows Guide", href: "/blog/mcp-ai-workflows-for-digital-agencies/" },
  ],
  "support tickets": [
    { label: "Client Portal", href: "/portal/" },
    { label: "Messaging", href: "/messaging/" },
    { label: "Notifications", href: "/notifications/" },
    { label: "White-Label Client Portal Guide", href: "/blog/white-label-client-portal-for-agencies/" },
  ],
};

export interface ModuleFeature {
  idx: string;
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  image?: string;
}

export interface BentoCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag?: string;
}

export interface ModuleStat {
  value: string;
  suffix?: string;
  label: string;
}

export interface ModulePageProps {
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
  breadcrumbs: { label: string; href?: string }[];
  stats: ModuleStat[];
  features: ModuleFeature[];
  bentoTitle?: string;
  bentoEyebrow?: string;
  bentoDescription?: string;
  bentoCards: BentoCard[];
  customSection?: React.ReactNode;
  useBlendedImages?: boolean;
  faqs?: Array<{ q: string; a: string }>;
}

export default function ModulePageTemplate({
  name,
  eyebrow,
  title,
  description,
  badge,
  breadcrumbs,
  stats,
  features,
  bentoTitle = "Engineered for Agency Scale",
  bentoEyebrow = "Key Capabilities",
  bentoDescription = "Every tool is designed to work in synergy with the entire EidonCore suite.",
  bentoCards,
  customSection,
  useBlendedImages,
  faqs,
}: ModulePageProps) {
  const effectiveFaqs =
    faqs && faqs.length > 0
      ? faqs
      : [
          {
            q: `What does EidonCore's ${name} module do?`,
            a: description,
          },
          {
            q: `How does ${name} work with the rest of EidonCore?`,
            a: `${name} connects directly to EidonCore's white-label client portal, CRM, project delivery, invoicing, and MCP AI Workspace under flat team pricing ($0 Free, $79/mo Pro, $199/mo Enterprise).`,
          },
        ];
  const pathname = usePathname();
  const planFacts = MODULE_PLAN_FACTS[name.toLowerCase()];
  const isBlended =
    useBlendedImages ||
    name.toLowerCase() === "projects" ||
    name.toLowerCase() === "tasks" ||
    name.toLowerCase().includes("crm") ||
    name.toLowerCase().includes("client") ||
    name.toLowerCase().includes("messag") ||
    name.toLowerCase().includes("notif") ||
    name.toLowerCase().includes("offer") ||
    name.toLowerCase().includes("service") ||
    name.toLowerCase().includes("invoic") ||
    name.toLowerCase().includes("automat") ||
    name.toLowerCase().includes("report") ||
    name.toLowerCase().includes("ai") ||
    name.toLowerCase().includes("proposal") ||
    name.toLowerCase().includes("portal") ||
    name.toLowerCase().includes("white-label");
  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F] overflow-x-clip">
      <JsonLd schema={getServiceSchema(name, description, pathname)} />
      <JsonLd schema={getFAQSchema(effectiveFaqs)} />
      <Navbar />

      <main id="main-content" className="flex-1 overflow-x-clip">
        {/* Inner Hero */}
        <InnerHero
          breadcrumbs={breadcrumbs}
          badge={badge || "Core Platform Module"}
          eyebrow={eyebrow}
          title={title}
          description={description}
          ctaPrimary={{
            label: "Start 14-Day Free Trial →",
            href: "https://register.eidoncore.com/",
          }}
          ctaSecondary={{
            label: "Explore All Modules",
            href: "/features/",
          }}
        />

        <KeyTakeaways
          items={[
            description,
            ...features.slice(0, 3).map((f) => `${f.title} - ${f.description}`),
          ]}
        />

        {/* Custom Section (e.g. for AI Workspace interactive tab or role matrix) */}
        {customSection}

        {/* Feature Rows (Alternating) */}
        <section className="py-20 md:py-28 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-24 sm:gap-32">
            {features.map((feat, idx) => {
              const isReverse = idx % 2 === 1;

              return (
                <div
                  key={feat.idx}
                  className={`flex flex-col ${
                    isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
                  } items-center gap-12 lg:gap-16`}
                >
                  {/* Left / Text side */}
                  <div className="flex-1 w-full max-w-xl min-w-0">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-7 h-7 rounded-lg bg-[#3F72AF]/10 text-[#2F5F96] font-mono text-xs font-bold flex items-center justify-center border border-[#3F72AF]/20 shrink-0">
                        {feat.idx}
                      </span>
                      <SectionBadge text={feat.eyebrow} className="!mb-0" />
                    </div>

                    <AnimatedHeading
                      as="h2"
                      text={feat.title}
                      className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight"
                    />

                    <p className="mt-4 text-xs sm:text-sm md:text-base text-[#64748B] leading-relaxed">
                      {feat.description}
                    </p>

                    <ul className="mt-6 flex flex-col gap-3">
                      {feat.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <span className="text-xs sm:text-sm text-[#334155] font-medium leading-snug">
                            {pt}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <AnimatedButton
                        as="a"
                        href="https://register.eidoncore.com/"
                        variant="primary"
                        className="text-xs px-5 py-2.5 font-semibold"
                      >
                        Start Free Trial →
                      </AnimatedButton>
                    </div>
                  </div>

                  {/* Right / Visual Preview */}
                  <div className="flex-1 w-full max-w-xl min-w-0">
                    {feat.image ? (
                      isBlended ? (
                        <BlendedFeaturePreview
                          image={feat.image}
                          title={feat.title}
                          isReverse={isReverse}
                          moduleName={name}
                          featureIndex={feat.idx}
                        />
                      ) : (
                        <div className="relative rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 sm:p-5 shadow-xs overflow-hidden group">
                          <div className="flex items-center gap-1.5 pb-3 border-b border-[#E2E8F0] mb-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]" />
                            <div className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]" />
                            <div className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]" />
                            <span className="text-[10px] font-mono text-[#64748B] ml-2">
                              app.eidoncore.com/{name.toLowerCase().replace(/\s+/g, "-")}
                            </span>
                          </div>

                          <AnimatedImage
                            src={feat.image}
                            alt={feat.title}
                            origin={isReverse ? "top-left" : "top-right"}
                            className="rounded-xl border border-[#E2E8F0] bg-white"
                            imgClassName="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                          />
                        </div>
                      )
                    ) : (
                      <ScreenshotComingSoon
                        moduleName={name}
                        featureTitle={feat.title}
                        featureIndex={feat.idx}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Stats Strip */}
        {stats && stats.length > 0 && (
          <section className="py-14 bg-[#F8FAFC] border-b border-[#E7E7EA]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-8">
                {stats.map((st) => (
                  <div key={st.label} className="text-center px-1 py-2.5 sm:p-4 min-w-0">
                    <div className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A] whitespace-nowrap">
                      {st.value}
                      {st.suffix && (
                        <span className="text-[#3F72AF]">{st.suffix}</span>
                      )}
                    </div>
                    <div className="mt-1.5 sm:mt-2 text-[10.5px] sm:text-sm font-medium text-[#64748B] whitespace-nowrap">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* What each plan includes */}
        {planFacts && (
          <section className="py-16 md:py-20 bg-white border-b border-[#E7E7EA]">
            <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                What {name} Includes on Each Plan
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A4E57] leading-relaxed">
                {planFacts.intro}
              </p>
              <div className="mt-8 overflow-x-auto border border-[#E2E8F0] rounded-2xl">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]">
                      <th className="py-3.5 px-3 sm:px-5 font-semibold">Included</th>
                      <th className="py-3.5 px-3 sm:px-5 font-semibold">Free</th>
                      <th className="py-3.5 px-3 sm:px-5 font-semibold text-[#3F72AF]">Pro</th>
                      <th className="py-3.5 px-3 sm:px-5 font-semibold">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                    {planFacts.rows.map((row) => (
                      <tr key={row.label}>
                        <td className="py-3 px-3 sm:px-5 font-medium">{row.label}</td>
                        <td className="py-3 px-3 sm:px-5">{row.free}</td>
                        <td className="py-3 px-3 sm:px-5">{row.pro}</td>
                        <td className="py-3 px-3 sm:px-5">{row.enterprise}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-[#64748B]">
                Every new workspace starts with a 14-day free trial of Pro, with no credit card. See{" "}
                <Link href="/pricing/" className="text-[#3F72AF] underline hover:text-[#2F5F96]">
                  all plan limits and yearly prices
                </Link>
                .
              </p>
            </div>
          </section>
        )}

        {/* Bento Capabilities Grid (uses exact "Platform modules" box styling & 2x slow reveal animation) */}
        {bentoCards && bentoCards.length > 0 && (
          <section className="py-20 md:py-28 bg-white border-b border-[#E7E7EA]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-14">
                <SectionBadge text={bentoEyebrow} />
                <AnimatedHeading
                  as="h2"
                  text={bentoTitle}
                  className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                />
                <p className="mt-3 text-[#64748B] text-sm sm:text-base leading-relaxed">
                  {bentoDescription}
                </p>
              </div>

              <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {bentoCards.map((card) => (
                  <StaggerItem
                    key={card.title}
                    className="group bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between hover:border-[#3F72AF]/40 hover:bg-white hover:shadow-xs transition-[border-color,background-color,box-shadow] duration-200"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-200">
                          {card.icon}
                        </div>
                        {card.tag && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded font-semibold bg-neutral-100 text-neutral-700 border border-neutral-200">
                            {card.tag}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-[#0F172A] tracking-tight group-hover:text-[#3F72AF] transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[13px] text-[#64748B] leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </section>
        )}

        {/* Related Modules & Agency Guides */}
        {(() => {
          const related = MODULE_CROSS_LINKS[name.toLowerCase()] || [
            { label: "All Features", href: "/features/" },
            { label: "Flat Pricing", href: "/pricing/" },
            { label: "Compare Platforms", href: "/compare/" },
            { label: "Agency Playbook Blog", href: "/blog/" },
          ];
          return (
            <section className="py-10 bg-[#F8FAFC] border-b border-[#E7E7EA]">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#64748B] font-semibold">
                    Connected Workflows
                  </p>
                  <p className="text-sm font-bold text-[#0F172A] mt-0.5">
                    Explore related modules &amp; agency guides
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {related.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#0F172A] hover:border-[#3F72AF] hover:text-[#3F72AF] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight size={12} />
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })()}

        {/* Testimonials */}
        <Testimonials />

        {/* FAQ - Matched 1:1 with FAQPage JSON-LD */}
        <FAQSection items={effectiveFaqs} title={`${name} FAQ`} />
        {/* Global CTA */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
