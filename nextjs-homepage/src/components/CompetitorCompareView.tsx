"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InnerHero from "@/components/InnerHero";
import CTA from "@/components/CTA";
import Testimonials from "@/components/Testimonials";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedButton from "@/components/AnimatedButton";
import SectionBadge from "@/components/SectionBadge";
import JsonLd from "@/components/JsonLd";
import { getArticleSchema } from "@/lib/schema";
import KeyTakeaways from "@/components/KeyTakeaways";
import Link from "next/link";
import { Check, X, ArrowRight } from "lucide-react";

export interface CompetitorData {
  name: string;
  tagline: string;
  lastChecked: string;
  competitorStartingPrice: string;
  competitorPricingUrl: string;
  summary: string;
  eidoncoreAdvantage: string;
  bestForEidoncore: string;
  bestForCompetitor: string;
  pricingComparison: string;
  features: Array<{
    name: string;
    eidoncore: boolean | string;
    competitor: boolean | string;
  }>;
}

export const COMPETITORS: Record<string, CompetitorData> = {
  agencyhandy: {
    name: "AgencyHandy",
    tagline: "More Power, AI Integration & Transparent Flat Pricing",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $49/mo",
    competitorPricingUrl: "https://www.agencyhandy.com/pricing/",
    summary:
      "While AgencyHandy covers basic client portals and invoicing, EidonCore gives you the full AI Workspace (276+ MCP tools), native proposals with e-signatures, and zero per-seat fees.",
    eidoncoreAdvantage:
      "Save $1,200+/year on team seats while unlocking autonomous AI agent orchestration.",
    bestForEidoncore:
      "Choose EidonCore if you want a permanent free plan, flat workspace pricing ($79/mo Pro for 15 seats), built-in proposals with e-signatures, and native Claude/Cursor MCP workflows.",
    bestForCompetitor:
      "Choose AgencyHandy if you only need a lightweight productized service checkout and simple client order tracking without CRM pipelines or AI agent tooling.",
    pricingComparison:
      "AgencyHandy starts at $49/month with no permanent free tier. EidonCore offers a permanent Free plan ($0), Pro at $79/month (15 members), and Enterprise at $199/month (unlimited members).",
    features: [
      { name: "Native AI Workspace (276+ MCP Tools)", eidoncore: true, competitor: false },
      { name: "White-Label CNAME Custom Domain", eidoncore: true, competitor: true },
      { name: "Proposals with Digital E-Signatures", eidoncore: true, competitor: false },
      { name: "Kanban Task Boards & Subtasks", eidoncore: true, competitor: true },
      { name: "Project Health & Margin Analytics", eidoncore: true, competitor: false },
      { name: "Flat Pricing (No Per-Seat Fee)", eidoncore: true, competitor: false },
      { name: "14-Day Free Pro Trial", eidoncore: true, competitor: true },
    ],
  },
  bonsai: {
    name: "Bonsai",
    tagline: "Built for Growing Agencies, Not Just Solo Freelancers",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $15–$25/user/mo",
    competitorPricingUrl: "https://www.hellobonsai.com/pricing",
    summary:
      "Bonsai was designed primarily for solo freelancers and contractors. EidonCore is engineered from day one for multi-person agencies with complex client rosters, portals, and team permissions.",
    eidoncoreAdvantage:
      "Granular team role permissions, project budget burndowns, and native Claude/Cursor MCP integration.",
    bestForEidoncore:
      "Choose EidonCore if you manage multiple team members and clients and want flat workspace pricing, a branded client portal on all paid tiers, and MCP AI automation.",
    bestForCompetitor:
      "Choose Bonsai if you are a solo US-based freelancer primarily looking for lightweight contracts, tax/expense bookkeeping, and basic time tracking.",
    pricingComparison:
      "Bonsai charges per user ($15–$25+/user/month) with agency features gated on higher tiers. EidonCore Pro is $79/month flat for up to 15 team members.",
    features: [
      { name: "Multi-Member Team Permissions", eidoncore: true, competitor: "Limited" },
      { name: "AI Workspace with Model Context Protocol", eidoncore: true, competitor: false },
      { name: "100% White-Label Client Portal", eidoncore: true, competitor: "Higher tiers" },
      { name: "Real-Time Project Communication", eidoncore: true, competitor: false },
      { name: "Automated Recurring Retainer Billing", eidoncore: true, competitor: true },
      { name: "Hourly Budget Burndown Alerts", eidoncore: true, competitor: false },
      { name: "Zero Platform Markup Fees", eidoncore: true, competitor: true },
    ],
  },
  honeybook: {
    name: "HoneyBook",
    tagline: "True Agency Delivery, Sprints & White-Label Portals",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $19/mo",
    competitorPricingUrl: "https://www.honeybook.com/pricing",
    summary:
      "HoneyBook is popular with event planners and wedding photographers. For digital agencies delivering sprints, code, and marketing campaigns, EidonCore offers full project delivery and white-label portals.",
    eidoncoreAdvantage:
      "Real agile Kanban boards, client support tickets, and complete agency domain white-labeling.",
    bestForEidoncore:
      "Choose EidonCore if you run a digital, design, dev, or marketing agency that needs Kanban sprint delivery, support ticketing, custom-domain portals, and MCP AI workflows.",
    bestForCompetitor:
      "Choose HoneyBook if you are a photographer, event planner, or solo creative service provider centered around session booking, schedulers, and smart files.",
    pricingComparison:
      "HoneyBook starts at $19/month (Starter) and scales to $79/month for team seats. EidonCore includes a $0 Free tier, $79/month Pro (15 members), and $199/month Enterprise (unlimited members).",
    features: [
      { name: "Agile Sprint Kanban Boards", eidoncore: true, competitor: false },
      { name: "White-Label Portal (Your Own Domain)", eidoncore: true, competitor: false },
      { name: "MCP Protocol for AI Development", eidoncore: true, competitor: false },
      { name: "Integrated Time Tracking & Timers", eidoncore: true, competitor: true },
      { name: "Milestone Release Invoicing", eidoncore: true, competitor: "Manual" },
      { name: "Stripe Connect Direct Payouts", eidoncore: true, competitor: true },
      { name: "SLA Support Ticketing", eidoncore: true, competitor: false },
    ],
  },
  kitchen: {
    name: "Kitchen.co",
    tagline: "Comprehensive Agency Operating System With Financials",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $29/mo",
    competitorPricingUrl: "https://kitchen.co/pricing",
    summary:
      "Kitchen.co focuses mainly on conversation channels and file sharing. EidonCore integrates your entire financial ledger - recurring billing, proposals, CRM, and AI automations in one suite.",
    eidoncoreAdvantage:
      "Full recurring billing, proposal contracts, and autonomous AI agents in addition to real-time chat.",
    bestForEidoncore:
      "Choose EidonCore if you want client messaging connected directly to CRM deals, e-signature proposals, recurring Stripe billing, SLA tickets, and MCP AI tools.",
    bestForCompetitor:
      "Choose Kitchen.co if you already have separate CRM and invoicing tools and only want a clean inbox-style portal for client requests and file approvals.",
    pricingComparison:
      "Kitchen.co starts at $29/month for basic portal workflows. EidonCore Pro is $79/month flat for 15 members and includes CRM, proposals, invoicing, projects, and AI Workspace.",
    features: [
      { name: "Recurring Retainer Invoicing via Stripe", eidoncore: true, competitor: "Basic" },
      { name: "Interactive Proposals & Contracts", eidoncore: true, competitor: false },
      { name: "AI Workspace (Claude & Cursor)", eidoncore: true, competitor: false },
      { name: "Project-Linked Chat Channels", eidoncore: true, competitor: true },
      { name: "Customer Health Scoring", eidoncore: true, competitor: false },
      { name: "SLA Support Ticket Helpdesk", eidoncore: true, competitor: false },
      { name: "Flat Monthly Agency Tiers", eidoncore: true, competitor: true },
    ],
  },
  moxie: {
    name: "Moxie",
    tagline: "Scale From 2 to 50+ Members Without Penalty",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $16–$25/mo",
    competitorPricingUrl: "https://www.withmoxie.com/pricing",
    summary:
      "Moxie works well for solopreneurs, but scaling a multi-person agency team quickly hits collaboration limits. EidonCore provides role security, workload capacity planning, and full AI automation.",
    eidoncoreAdvantage:
      "Team workload capacity cockpit, tenant-isolated security, and autonomous AI workflows.",
    bestForEidoncore:
      "Choose EidonCore if you are growing beyond a solo practice and need multi-member permissions, team capacity planning, SLA ticketing, and MCP AI workflows.",
    bestForCompetitor:
      "Choose Moxie if you are a solo freelancer who wants a simple personal CRM, meeting scheduler, and basic client portal at a low solo price.",
    pricingComparison:
      "Moxie starts around $16–$25/month for solo plans with extra fees for team collaboration. EidonCore offers a permanent Free plan ($0) and $79/month Pro for 15 team members.",
    features: [
      { name: "Team Workload & Capacity Planning", eidoncore: true, competitor: false },
      { name: "Model Context Protocol (MCP) Tools", eidoncore: true, competitor: false },
      { name: "Client Portal Custom CNAME Domain", eidoncore: true, competitor: true },
      { name: "Trigger-Action Automation Engine", eidoncore: true, competitor: "Basic" },
      { name: "Digital Product Downloads Storefront", eidoncore: true, competitor: false },
      { name: "Strict Multi-Tenant Isolation", eidoncore: true, competitor: false },
      { name: "Flat Pricing for Growing Agencies", eidoncore: true, competitor: false },
    ],
  },
  productive: {
    name: "Productive",
    tagline: "Flat Agency Pricing + Native White-Label Portal vs. Per-Seat PSA",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $11/user/mo (3-seat min)",
    competitorPricingUrl: "https://productive.io/pricing/",
    summary:
      "Productive is a strong agency PSA platform for resource forecasting and multi-subsidiary finance, priced per user with a 3-seat minimum. EidonCore unifies projects, CRM, proposals, recurring Stripe billing, a white-label client portal, and a 276+ tool MCP AI Workspace on flat tier pricing.",
    eidoncoreAdvantage:
      "Predictable flat pricing ($0 Free, $79/mo Pro for 15 members, $199/mo Enterprise for unlimited members) with built-in white-label portals and proposals.",
    bestForEidoncore:
      "Choose EidonCore if you want flat pricing without per-seat fees, a custom-domain client portal, interactive proposals, and native MCP AI workflows.",
    bestForCompetitor:
      "Choose Productive if you are a larger consultancy needing multi-entity subsidiary accounting, complex rate-card forecasting, and dedicated resource scheduling.",
    pricingComparison:
      "Productive charges per user ($11–$25+/user/month billed annually, 3-seat minimum) plus custom Ultimate pricing. EidonCore offers a permanent Free plan ($0), Pro at $79/mo flat (15 members), and Enterprise at $199/mo flat (unlimited members).",
    features: [
      { name: "Flat Team Pricing (No Per-Seat Fee)", eidoncore: true, competitor: false },
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "White-Label Client Portal (Custom CNAME)", eidoncore: true, competitor: "Limited" },
      { name: "Project Budgets & Milestone Tracking", eidoncore: true, competitor: true },
      { name: "Interactive Proposals & E-Signatures", eidoncore: true, competitor: "Quotes / Docs" },
      { name: "Multi-Subsidiary Revenue Forecasting", eidoncore: false, competitor: true },
      { name: "Native MCP AI Workspace (276+ Tools)", eidoncore: true, competitor: "Ultimate / Add-on" },
    ],
  },
  scoro: {
    name: "Scoro",
    tagline: "Fast Agency Deployment & Flat Pricing vs. Heavy Quote-to-Cash ERP",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $26/user/mo (5-seat min)",
    competitorPricingUrl: "https://www.scoro.com/pricing/",
    summary:
      "Scoro is an enterprise-oriented quote-to-cash work management suite with a 5-seat minimum. EidonCore gives modern digital agencies client portals, projects, Kanban tasks, CRM, proposals, recurring Stripe invoicing, and AI workflows without a 5-seat minimum.",
    eidoncoreAdvantage:
      "Zero per-seat minimums, faster team onboarding, and an integrated white-label client portal + MCP AI Workspace.",
    bestForEidoncore:
      "Choose EidonCore if you want all-in-one project delivery, client portal, billing, and AI automation with predictable flat pricing and zero seat minimums.",
    bestForCompetitor:
      "Choose Scoro if you are an established professional services firm needing deep quote-to-cash ERP controls, multi-currency financial governance, and two-way QuickBooks/Xero accounting.",
    pricingComparison:
      "Scoro requires a 5-user minimum across paid plans (starting around $26+/user/month). EidonCore starts at $0/mo (2 members), $79/mo Pro (15 members), and $199/mo Enterprise (unlimited members).",
    features: [
      { name: "No Minimum Paid Seat Requirement", eidoncore: true, competitor: false },
      { name: "White-Label Custom Domain Client Portal", eidoncore: true, competitor: "Add-on / Limited" },
      { name: "Project Budgets, Tasks & Time Tracking", eidoncore: true, competitor: true },
      { name: "CRM Pipelines & Interactive Proposals", eidoncore: true, competitor: true },
      { name: "Two-Way Accounting ERP (Xero / QuickBooks)", eidoncore: false, competitor: true },
      { name: "Native MCP AI Workspace (Claude / Cursor)", eidoncore: true, competitor: false },
      { name: "Flat Monthly Agency Tiers", eidoncore: true, competitor: false },
    ],
  },
  teamwork: {
    name: "Teamwork.com",
    tagline: "All-in-One Agency Ops & White-Label Portal vs. Per-Seat Project Delivery",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $10.99/user/mo (3-seat min)",
    competitorPricingUrl: "https://www.teamwork.com/pricing/",
    summary:
      "Teamwork.com excels at client-facing task delivery, Gantt views, and time tracking, with paid plans priced per user and 3–5 seat minimums. EidonCore combines project delivery with CRM pipelines, proposals, recurring Stripe billing, support tickets, white-label portals, and MCP AI workflows under flat pricing.",
    eidoncoreAdvantage:
      "Includes native CRM, interactive e-signature proposals, productized service storefronts, and flat team pricing without 3-to-5 seat minimums.",
    bestForEidoncore:
      "Choose EidonCore if you are consolidating project management, client portals, CRM, proposals, invoicing, and AI workflows into one flat-priced platform.",
    bestForCompetitor:
      "Choose Teamwork.com if you prioritize classic Gantt charts, granular task dependencies, and native HubSpot, Salesforce, or QuickBooks integrations.",
    pricingComparison:
      "Teamwork.com charges per user per month with 3-to-5 seat minimums on paid tiers. EidonCore Pro costs $79/month for 15 team members, and Enterprise costs $199/month for unlimited team members.",
    features: [
      { name: "Flat Pricing (Up to 15 or Unlimited Seats)", eidoncore: true, competitor: false },
      { name: "White-Label Custom Domain Portal", eidoncore: true, competitor: "Higher Tiers" },
      { name: "Kanban Task Boards & Time Tracking", eidoncore: true, competitor: true },
      { name: "Native CRM & Interactive Proposals", eidoncore: true, competitor: false },
      { name: "Productized Services & Digital Storefront", eidoncore: true, competitor: false },
      { name: "Gantt Charts & Role Resource Scheduling", eidoncore: "Milestones", competitor: true },
      { name: "Native MCP AI Workspace (276+ Tools)", eidoncore: true, competitor: false },
    ],
  },
  suitedash: {
    name: "SuiteDash",
    tagline: "Modern UI & Native MCP AI vs. Legacy All-in-One Portals",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $19/mo",
    competitorPricingUrl: "https://suitedash.com/pricing/",
    summary:
      "SuiteDash packs many white-label portal, CRM, and billing features into flat tiers, but agencies often struggle with its dated interface and steep configuration curve. EidonCore delivers a clean, fast modern workspace with native MCP AI orchestration.",
    eidoncoreAdvantage:
      "Fast, modern client experience clients actually enjoy using, plus 276+ MCP AI tools and instant onboarding.",
    bestForEidoncore:
      "Choose EidonCore if you want a modern, high-speed client portal that looks great out of the box alongside native Claude/Cursor MCP automation.",
    bestForCompetitor:
      "Choose SuiteDash if you want deeply customizable legacy form/LMS portals and don't mind spending weeks configuring complex conditional logic.",
    pricingComparison:
      "SuiteDash starts at $19/month (Start) up to $99/month (Pinnacle). EidonCore offers a $0 Free tier, $79/month Pro (15 members), and $199/month Enterprise (unlimited members).",
    features: [
      { name: "Modern, Fast Agency & Client UI", eidoncore: true, competitor: false },
      { name: "Native AI Workspace (276+ MCP Tools)", eidoncore: true, competitor: false },
      { name: "White-Label Custom CNAME Domain", eidoncore: true, competitor: true },
      { name: "Interactive Proposals & E-Signatures", eidoncore: true, competitor: true },
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Built-In LMS / Course Builder", eidoncore: false, competitor: true },
      { name: "Flat Workspace Pricing", eidoncore: true, competitor: true },
    ],
  },
  plutio: {
    name: "Plutio",
    tagline: "Scale With Flat Team Pricing & AI Workflows",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $19/mo",
    competitorPricingUrl: "https://www.plutio.com/pricing",
    summary:
      "Plutio is a popular all-in-one workspace for freelancers and small studios, with team seats and white-labeling gated behind higher tiers or add-ons. EidonCore includes 15 team members on Pro ($79/mo) plus native MCP AI workflows.",
    eidoncoreAdvantage:
      "More team capacity per dollar, built-in SLA support ticketing, and native Model Context Protocol (MCP) AI integration.",
    bestForEidoncore:
      "Choose EidonCore if you are a multi-person agency needing 15+ seats on flat pricing, SLA ticketing, productized service storefronts, and MCP AI automation.",
    bestForCompetitor:
      "Choose Plutio if you are a solo creative or micro-studio wanting a drag-and-drop dashboard builder with simple freelance invoicing.",
    pricingComparison:
      "Plutio starts at $19/month for solo use and charges extra for team seats and white-label add-ons. EidonCore Pro is $79/month flat for 15 members with a branded client portal included, and full white-labeling comes with Enterprise.",
    features: [
      { name: "15 Team Members Included on Pro", eidoncore: true, competitor: false },
      { name: "Native AI Workspace (276+ MCP Tools)", eidoncore: true, competitor: false },
      { name: "White-Label Custom CNAME Domain", eidoncore: true, competitor: "Add-on" },
      { name: "Proposals, Contracts & Invoicing", eidoncore: true, competitor: true },
      { name: "SLA Support Ticketing System", eidoncore: true, competitor: false },
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Flat Workspace Pricing", eidoncore: true, competitor: false },
    ],
  },
  agiled: {
    name: "Agiled",
    tagline: "Focused Agency Delivery, Portals & Native MCP AI",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $15/mo",
    competitorPricingUrl: "https://agiled.app/pricing/",
    summary:
      "Agiled bundles CRM, HR, payroll, and client portals into one suite, which can feel cluttered for client-facing delivery. EidonCore stays laser-focused on agency operations, portals, projects, CRM, billing, and MCP AI agents.",
    eidoncoreAdvantage:
      "Cleaner client experience, real-time project messaging, and native Claude/Cursor MCP orchestration.",
    bestForEidoncore:
      "Choose EidonCore if you want a focused agency operating system with fast client portals, recurring Stripe retainers, and MCP AI workflows.",
    bestForCompetitor:
      "Choose Agiled if you specifically need built-in internal HR, employee attendance, and payroll tracking inside the same tool.",
    pricingComparison:
      "Agiled starts at $15/month (Basic) up to $79+/month for agency plans. EidonCore offers Free ($0), Pro ($79/mo for 15 members), and Enterprise ($199/mo unlimited).",
    features: [
      { name: "Native AI Workspace (276+ MCP Tools)", eidoncore: true, competitor: false },
      { name: "White-Label Custom CNAME Portal", eidoncore: true, competitor: true },
      { name: "Productized Services Storefront", eidoncore: true, competitor: false },
      { name: "CRM, Proposals & Recurring Billing", eidoncore: true, competitor: true },
      { name: "Real-Time Client & Team Chat", eidoncore: true, competitor: "Basic" },
      { name: "Internal HR & Payroll Module", eidoncore: false, competitor: true },
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: true },
    ],
  },
  nifty: {
    name: "Nifty",
    tagline: "Client Portals, Billing & CRM Built In - Not Bolted On",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $7/member/mo",
    competitorPricingUrl: "https://niftypm.com/pricing",
    summary:
      "Nifty is a strong project and milestone collaboration tool, but agencies still have to bolt on external CRM, proposal, invoicing, and client portal software. EidonCore unifies delivery and client revenue in one workspace.",
    eidoncoreAdvantage:
      "Replaces Nifty plus your separate CRM, proposal, invoicing, and client portal subscriptions.",
    bestForEidoncore:
      "Choose EidonCore if you want client portals, e-signature proposals, recurring Stripe billing, CRM, and project delivery in one flat-priced platform.",
    bestForCompetitor:
      "Choose Nifty if you only need internal product/engineering roadmaps, docs, and milestone discussions without billing or client portals.",
    pricingComparison:
      "Nifty charges per member ($7–$16+/member/month on paid tiers). EidonCore Pro is $79/month flat for up to 15 team members, and Enterprise is $199/month for unlimited members.",
    features: [
      { name: "Flat Pricing (No Per-Seat Fee)", eidoncore: true, competitor: false },
      { name: "White-Label Client Portal (CNAME)", eidoncore: true, competitor: false },
      { name: "Native CRM & E-Signature Proposals", eidoncore: true, competitor: false },
      { name: "Recurring Stripe Invoicing & Retainers", eidoncore: true, competitor: false },
      { name: "Milestones, Kanban & Team Chat", eidoncore: true, competitor: true },
      { name: "Native AI Workspace (276+ MCP Tools)", eidoncore: true, competitor: false },
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: true },
    ],
  },
  clickup: {
    name: "ClickUp",
    tagline: "Purpose-Built Agency Portal & Billing vs. Generic Task Tool",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $7/user/mo",
    competitorPricingUrl: "https://clickup.com/pricing",
    summary:
      "ClickUp is a flexible general-purpose task manager, but turning it into a client-facing agency system requires heavy setup plus separate tools for invoicing, proposals, and white-label portals. EidonCore works for agencies out of the box.",
    eidoncoreAdvantage:
      "Zero-config white-label client portal, native proposals, Stripe invoicing, and flat team pricing.",
    bestForEidoncore:
      "Choose EidonCore if you want a turnkey agency OS with a branded client portal, CRM, proposals, and recurring billing without per-seat fees.",
    bestForCompetitor:
      "Choose ClickUp if you want an endlessly customizable internal wiki and task database and already have separate tools for billing and client portals.",
    pricingComparison:
      "ClickUp charges $7–$12+/user/month per seat (meaning 15 members costs $105–$180/month). EidonCore Pro is $79/month flat for 15 members.",
    features: [
      { name: "White-Label Custom Domain Portal", eidoncore: true, competitor: false },
      { name: "Native Proposals & E-Signatures", eidoncore: true, competitor: false },
      { name: "Recurring Stripe Retainer Billing", eidoncore: true, competitor: false },
      { name: "Flat Team Pricing (No Per-Seat Fee)", eidoncore: true, competitor: false },
      { name: "Kanban Tasks, Lists & Time Tracking", eidoncore: true, competitor: true },
      { name: "Native MCP AI Workspace (276+ Tools)", eidoncore: true, competitor: false },
      { name: "Custom Docs & Whiteboard Views", eidoncore: "Projects & Files", competitor: true },
    ],
  },
  monday: {
    name: "Monday.com",
    tagline: "Agency Client Portals & Billing Without Per-Seat Bloat",
    lastChecked: "December 2026",
    competitorStartingPrice: "From $9/seat/mo (3-seat min)",
    competitorPricingUrl: "https://monday.com/pricing",
    summary:
      "Monday.com offers colorful spreadsheets and workflows, but per-seat pricing escalates quickly and white-label client portals, proposals, and recurring Stripe invoicing aren't native. EidonCore is built specifically for agencies.",
    eidoncoreAdvantage:
      "Save hundreds per month on seats while getting native white-label client portals, CRM, proposals, and invoicing.",
    bestForEidoncore:
      "Choose EidonCore if you run a client-facing agency and want flat pricing, branded client portals, e-signature proposals, and MCP AI workflows.",
    bestForCompetitor:
      "Choose Monday.com if you are an internal operations or enterprise cross-functional team building custom spreadsheet-style trackers.",
    pricingComparison:
      "Monday.com charges $9–$19+/seat/month (3-seat minimum; 15 seats costs $135–$285+/month). EidonCore Pro is $79/month flat for 15 members.",
    features: [
      { name: "Flat Team Pricing (No Per-Seat Fee)", eidoncore: true, competitor: false },
      { name: "White-Label Custom Domain Portal", eidoncore: true, competitor: false },
      { name: "Native Proposals & Stripe Invoicing", eidoncore: true, competitor: false },
      { name: "SLA Support Ticketing & Chat", eidoncore: true, competitor: "Add-on" },
      { name: "Kanban Boards & Project Tracking", eidoncore: true, competitor: true },
      { name: "Native MCP AI Workspace (276+ Tools)", eidoncore: true, competitor: false },
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: "2 seats max" },
    ],
  },
};

export default function CompetitorCompareView({ slug }: { slug: string }) {
  const comp = COMPETITORS[slug] || COMPETITORS.agencyhandy;

  return (
    <div className="min-h-screen bg-white text-[#0B0B0F] flex flex-col antialiased selection:bg-[#3F72AF]/15 selection:text-[#0B0B0F]">
      <JsonLd
        schema={getArticleSchema({
          title: `EidonCore vs ${comp.name}`,
          description: comp.tagline,
          path: `/compare/${slug}/`,
          datePublished: "2026-07-01",
          dateModified: "2026-12-07",
        })}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Inner Hero */}
        <InnerHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Compare", href: "/compare/" },
            { label: comp.name },
          ]}
          eyebrow={`Head-to-Head Comparison · Last checked ${comp.lastChecked}`}
          title={`EidonCore vs ${comp.name}`}
          description={comp.summary}
          ctaPrimary={{
            label: "Start Free Trial →",
            href: "https://register.eidoncore.com/",
          }}
          ctaSecondary={{
            label: "View All Competitors",
            href: "/compare/",
          }}
        />

        <KeyTakeaways
          items={[
            comp.summary,
            `EidonCore advantage: ${comp.eidoncoreAdvantage}`,
            comp.bestForEidoncore,
            comp.pricingComparison,
          ]}
        />

        {/* Feature Comparison Table */}
        <section className="py-20 md:py-28 bg-[#F8FAFC] border-b border-[#E7E7EA]">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-10 shadow-xs">
              <div className="mb-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <SectionBadge text="Feature Breakdown" />
                  <span className="text-[11px] font-mono text-[#64748B]">
                    Last checked: {comp.lastChecked} · {comp.name} starting price:{" "}
                    <a
                      href={comp.competitorPricingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#3F72AF] underline hover:text-[#2F5F96]"
                    >
                      {comp.competitorStartingPrice}
                    </a>
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] mt-2">
                  How EidonCore Compares to {comp.name}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#64748B]">
                  {comp.summary}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#E2E8F0]">
                      <th className="py-4 px-4 font-semibold text-[#64748B]">Capability</th>
                      <th className="py-4 px-4 font-bold text-[#3F72AF] text-center bg-[#3F72AF]/5 rounded-t-xl">
                        EidonCore
                      </th>
                      <th className="py-4 px-4 font-semibold text-[#64748B] text-center">
                        {comp.name}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {comp.features.map((feat) => (
                      <tr key={feat.name} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="py-3.5 px-4 font-medium text-[#334155]">{feat.name}</td>
                        <td className="py-3.5 px-4 text-center font-bold text-[#3F72AF] bg-[#3F72AF]/5">
                          {typeof feat.eidoncore === "boolean" ? (
                            feat.eidoncore ? (
                              <Check size={16} className="text-emerald-600 inline" strokeWidth={2.5} />
                            ) : (
                              <X size={16} className="text-[#CBD5E1] inline" />
                            )
                          ) : (
                            <span>{feat.eidoncore}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-center text-[#64748B]">
                          {typeof feat.competitor === "boolean" ? (
                            feat.competitor ? (
                              <Check size={16} className="text-emerald-600 inline" strokeWidth={2.5} />
                            ) : (
                              <X size={16} className="text-[#CBD5E1] inline" />
                            )
                          ) : (
                            <span className="font-mono text-xs">{feat.competitor}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-[#0F172A] block">
                    The EidonCore Difference
                  </span>
                  <span className="text-xs text-[#64748B]">{comp.eidoncoreAdvantage}</span>
                </div>
                <AnimatedButton
                  as="a"
                  href="https://register.eidoncore.com/"
                  variant="primary"
                  className="text-xs px-5 py-2.5 font-semibold shrink-0"
                >
                  Start 14-Day Free Trial →
                </AnimatedButton>
              </div>

              {(comp.bestForEidoncore || comp.pricingComparison) && (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {comp.bestForEidoncore && (
                    <div className="p-5 rounded-2xl border border-[#3F72AF]/20 bg-[#3F72AF]/5">
                      <h3 className="text-sm font-bold text-[#0F172A]">Choose EidonCore if...</h3>
                      <p className="mt-1.5 text-xs text-[#4A4E57] leading-relaxed">
                        {comp.bestForEidoncore}
                      </p>
                    </div>
                  )}
                  {comp.bestForCompetitor && (
                    <div className="p-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
                      <h3 className="text-sm font-bold text-[#0F172A]">Choose {comp.name} if...</h3>
                      <p className="mt-1.5 text-xs text-[#4A4E57] leading-relaxed">
                        {comp.bestForCompetitor}
                      </p>
                    </div>
                  )}
                  {comp.pricingComparison && (
                    <div className="md:col-span-2 p-5 rounded-2xl border border-[#E2E8F0] bg-white">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#0F172A]">Pricing Comparison</h3>
                        <a
                          href={comp.competitorPricingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-[#3F72AF] hover:underline"
                        >
                          {comp.name} pricing ({comp.competitorStartingPrice}) ↗
                        </a>
                      </div>
                      <p className="mt-1.5 text-xs text-[#4A4E57] leading-relaxed">
                        {comp.pricingComparison}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-4 text-xs font-medium text-[#3F72AF]">
                <span className="inline-flex items-center gap-1">
                  <Link href="/pricing/" className="hover:underline">
                    View Flat Pricing
                  </Link>
                  <ArrowRight size={12} />
                </span>
                <span className="inline-flex items-center gap-1">
                  <Link href="/portal/" className="hover:underline">
                    White-Label Client Portal
                  </Link>
                  <ArrowRight size={12} />
                </span>
                <span className="inline-flex items-center gap-1">
                  <Link href="/projects/" className="hover:underline">
                    Project Management
                  </Link>
                  <ArrowRight size={12} />
                </span>
                <span className="inline-flex items-center gap-1">
                  <Link href="/ai-workspace/" className="hover:underline">
                    AI Workspace (MCP)
                  </Link>
                  <ArrowRight size={12} />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />

        {/* Unified FAQ */}
        {/* Global CTA */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
