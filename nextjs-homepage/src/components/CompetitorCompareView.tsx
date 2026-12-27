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
    tagline: "A Free Plan and 15 Team Members for $79 a Month",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "From $29/mo (1 user)",
    competitorPricingUrl: "https://www.agencyhandy.com/pricing/",
    summary:
      "AgencyHandy and EidonCore both cover client portals, proposals, tasks, tickets, time tracking and chat for agencies. EidonCore adds a permanent free plan, e-signatures on proposals and room for 15 team members on its $79 plan.",
    eidoncoreAdvantage:
      "15 team members for $79 a month. AgencyHandy's monthly plan for 10 users is $99.",
    bestForEidoncore:
      "Choose EidonCore if you want to start on a free plan, need clients to e-sign proposals, or have 11 to 15 people and want to pay $79 a month.",
    bestForCompetitor:
      "Choose AgencyHandy if you work alone and $29 a month suits you, or if you want your own domain on a mid-tier plan. EidonCore includes custom domains on Enterprise.",
    pricingComparison:
      "Billed monthly, AgencyHandy costs $29 for 1 user, $99 for 10 users and $199 for 30 users, with a 7-day trial and no free plan. It also sells discounted yearly plans. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Team Members on the Mid Plan", eidoncore: "15 for $79/mo", competitor: "10 for $99/mo" },
      { name: "Free Trial", eidoncore: "14 days", competitor: "7 days" },
      { name: "Proposals", eidoncore: true, competitor: true },
      { name: "E-Signatures on Proposals", eidoncore: true, competitor: "Accept button" },
      { name: "Tasks, Time Tracking & Support Tickets", eidoncore: true, competitor: true },
      { name: "Client & Team Chat", eidoncore: true, competitor: true },
      { name: "Your Own Domain", eidoncore: "Enterprise", competitor: "Team plans" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "About 100 tools" },
    ],
  },
  bonsai: {
    name: "Bonsai",
    tagline: "One Flat Price for 15 People, Not a Price per User",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "From $15/user/mo",
    competitorPricingUrl: "https://www.hellobonsai.com/pricing",
    summary:
      "Bonsai charges per user and puts its client portal, invoices and proposals on the Essentials plan and up. EidonCore charges one flat price per workspace, so a growing agency's bill stays the same as people join.",
    eidoncoreAdvantage:
      "15 team members cost $79 a month on EidonCore Pro and $285 a month on Bonsai Essentials billed yearly.",
    bestForEidoncore:
      "Choose EidonCore if you have several team members, want one flat monthly price, or need support tickets next to your projects and invoices.",
    bestForCompetitor:
      "Choose Bonsai if you work alone or with one other person and mainly need contracts, invoices, scheduling and expense tracking.",
    pricingComparison:
      "Bonsai costs $15 (Basic), $25 (Essentials), $39 (Premium) or $59 (Elite) per user a month, or $9, $19, $29 and $49 billed yearly. It has a 7-day trial and no free plan. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Price for 15 People", eidoncore: "$79/mo", competitor: "$285/mo on Essentials, billed yearly" },
      { name: "Client Portal", eidoncore: true, competitor: "Essentials and up" },
      { name: "Invoices & Proposals", eidoncore: true, competitor: "Essentials and up" },
      { name: "Kanban Task Boards", eidoncore: true, competitor: true },
      { name: "Your Own Domain", eidoncore: "Enterprise", competitor: "Planned" },
      { name: "Support Tickets", eidoncore: true, competitor: "Not listed" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "Beta, 63 tools" },
    ],
  },
  honeybook: {
    name: "HoneyBook",
    tagline: "Projects, Tickets and Portals Built for Agency Teams",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "From $36/mo ($30 billed yearly)",
    competitorPricingUrl: "https://www.honeybook.com/pricing",
    summary:
      "HoneyBook is built around booking clients: lead forms, scheduling, contracts and payments. EidonCore is built around delivering agency work: Kanban projects, support tickets, budgets and a client portal for ongoing retainers.",
    eidoncoreAdvantage:
      "15 team members on EidonCore Pro cost $79 a month. HoneyBook needs its $129 Premium plan for more than 2 team members.",
    bestForEidoncore:
      "Choose EidonCore if you run a design, development or marketing agency with ongoing projects, support tickets and more than 2 people.",
    bestForCompetitor:
      "Choose HoneyBook if you are a photographer, event planner or solo service provider who books clients through a scheduler, contract and payment.",
    pricingComparison:
      "HoneyBook costs $36 (Starter), $59 (Essentials, up to 2 team members) or $129 (Premium, unlimited members) a month, or $30, $38 and $83 billed yearly. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Team Members", eidoncore: "15 for $79/mo", competitor: "2 for $59/mo, unlimited for $129/mo" },
      { name: "Client Portal", eidoncore: true, competitor: true },
      { name: "Contracts with E-Signatures", eidoncore: true, competitor: true },
      { name: "Kanban Project Boards", eidoncore: true, competitor: "Task lists" },
      { name: "Built-In Client Scheduler", eidoncore: "Not included", competitor: "Essentials and up" },
      { name: "Support Tickets", eidoncore: true, competitor: "Not listed" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "Connector for Claude and ChatGPT" },
    ],
  },
  kitchen: {
    name: "Kitchen.co",
    tagline: "Portal, CRM, Proposals and Tickets in One Workspace",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "Free, then $29/user/mo",
    competitorPricingUrl: "https://kitchen.co/pricing",
    summary:
      "Kitchen.co is a white-label client portal with chat, docs, boards, files and invoices. EidonCore also has a client portal, chat, files and invoices, and adds a CRM, e-signature proposals and support tickets.",
    eidoncoreAdvantage:
      "CRM pipelines, e-signature proposals and support tickets alongside the portal, for one flat price.",
    bestForEidoncore:
      "Choose EidonCore if you want deals, proposals, tickets and invoices in the same place as the client portal, or have more than 2 people and don't want to pay per user.",
    bestForCompetitor:
      "Choose Kitchen.co if you mainly need a white-label portal with chat and file feedback, or prefer to pay once for its lifetime plan.",
    pricingComparison:
      "Kitchen.co has a Free plan for up to 2 internal users, a $29 a month plan charged per internal user, and a one-time lifetime plan for 5 internal users. 5 people on its monthly plan cost $145 a month. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: "2 members", competitor: "2 internal users" },
      { name: "Price for 5 People", eidoncore: "$79/mo", competitor: "$145/mo, or one lifetime payment" },
      { name: "Client Portal, Chat & Files", eidoncore: true, competitor: true },
      { name: "Invoices", eidoncore: true, competitor: true },
      { name: "CRM Pipelines", eidoncore: true, competitor: "Not listed" },
      { name: "Proposals with E-Signatures", eidoncore: true, competitor: "Not listed" },
      { name: "Support Tickets", eidoncore: true, competitor: "Not listed" },
      { name: "Your Own Domain", eidoncore: "Enterprise", competitor: "Paid plans" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "Paid plans" },
    ],
  },
  moxie: {
    name: "Moxie",
    tagline: "Room to Grow Past Five Team Members",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "From $12/mo",
    competitorPricingUrl: "https://www.withmoxie.com/pricing",
    summary:
      "Moxie is made for freelancers and covers invoicing, proposals, projects, time tracking and a client portal at a low price. Its Teams plan stops at five team members. EidonCore Pro covers 15, and Enterprise has no limit.",
    eidoncoreAdvantage:
      "15 team members on Pro, or unlimited on Enterprise. Moxie's largest plan includes up to five.",
    bestForEidoncore:
      "Choose EidonCore if you have more than five people, or want a free plan to start with.",
    bestForCompetitor:
      "Choose Moxie if you are a freelancer or a team of up to five and want a low monthly price with accounting and a meeting scheduler included.",
    pricingComparison:
      "Moxie costs $12 (Starter), $25 (Pro) or $40 (Teams, up to five team members) a month, with a 14-day trial and no free plan. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Most Team Members You Can Have", eidoncore: "15 on Pro, unlimited on Enterprise", competitor: "5 on Teams" },
      { name: "Free Trial", eidoncore: "14 days", competitor: "14 days" },
      { name: "White-Label Client Portal", eidoncore: "Enterprise", competitor: "Pro and Teams" },
      { name: "Support Tickets", eidoncore: true, competitor: "Pro and Teams" },
      { name: "Workflow Automations", eidoncore: "Pro and Enterprise", competitor: "Pro and Teams" },
      { name: "Proposals, Invoices & Time Tracking", eidoncore: true, competitor: true },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "Pro and Teams, 234 tools" },
    ],
  },
  productive: {
    name: "Productive",
    tagline: "Flat Agency Pricing vs. a Price per User",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "From $10/user/mo, billed yearly (3-seat min)",
    competitorPricingUrl: "https://productive.io/pricing/",
    summary:
      "Productive is strong at resource planning, budgeting and forecasting, and charges per user with a 3-seat minimum. EidonCore combines projects, CRM, proposals, Stripe invoicing, tickets and a client portal at one flat price.",
    eidoncoreAdvantage:
      "15 team members cost $79 a month on EidonCore Pro. The same team costs $150 a month on Productive Essential and $375 on Professional, billed yearly.",
    bestForEidoncore:
      "Choose EidonCore if you want one flat price, a free plan, and proposals, invoicing and support tickets in the same tool as your projects.",
    bestForCompetitor:
      "Choose Productive if you are a larger consultancy that needs resource planning, rate cards, revenue forecasting or several subsidiaries in one account.",
    pricingComparison:
      "Productive costs $10 (Essential) or $25 (Professional) per user a month billed yearly, with a 3-seat minimum and custom pricing for Ultimate. Client users are free. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Price for 15 People", eidoncore: "$79/mo", competitor: "$150 to $375/mo, billed yearly" },
      { name: "Minimum Paid Seats", eidoncore: "None", competitor: "3" },
      { name: "Projects, Tasks, Budgets & Time Tracking", eidoncore: true, competitor: true },
      { name: "Support Tickets", eidoncore: true, competitor: "Not listed" },
      { name: "Revenue Forecasting", eidoncore: "Not included", competitor: "Ultimate" },
      { name: "Multiple Subsidiaries", eidoncore: "Not included", competitor: "Ultimate" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "Listed on its plans" },
    ],
  },
  scoro: {
    name: "Scoro",
    tagline: "Start With 1 Person or 15, With No Five-User Minimum",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "From $17/user/mo (5-user min)",
    competitorPricingUrl: "https://www.scoro.com/pricing/",
    summary:
      "Scoro sells apps for project work, estimates, invoicing and resource planning, priced per user with a five-user minimum. EidonCore puts projects, CRM, proposals, invoicing, tickets and a client portal in one flat-priced workspace.",
    eidoncoreAdvantage:
      "No seat minimum. Scoro's five-user minimum means at least $85 a month for its $17 combination.",
    bestForEidoncore:
      "Choose EidonCore if you have fewer than five people, want a client portal included, or prefer one flat price as the team grows.",
    bestForCompetitor:
      "Choose Scoro if you are an established services firm that needs detailed estimates, resource planning and labor cost tracking.",
    pricingComparison:
      "Scoro's ready-made combinations cost $17, $29 or $57 per user a month with a minimum of 5 users and a 14-day trial, so 15 people cost at least $255 a month. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Minimum Paid Seats", eidoncore: "None", competitor: "5" },
      { name: "Price for 15 People", eidoncore: "$79/mo", competitor: "From $255/mo" },
      { name: "Client Portal", eidoncore: true, competitor: "Paid add-on" },
      { name: "Projects, Tasks & Time Tracking", eidoncore: true, competitor: true },
      { name: "CRM, Quotes & Invoicing", eidoncore: true, competitor: true },
      { name: "Free Trial", eidoncore: "14 days", competitor: "14 days" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: true },
    ],
  },
  teamwork: {
    name: "Teamwork.com",
    tagline: "CRM, Proposals and Billing Included at One Flat Price",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "Free for 5 users, then $9.99/user/mo billed yearly",
    competitorPricingUrl: "https://www.teamwork.com/pricing/",
    summary:
      "Teamwork.com is strong at project delivery, time tracking and resource scheduling, and charges per user. EidonCore combines project delivery with CRM pipelines, e-signature proposals, Stripe billing and support tickets at a flat price.",
    eidoncoreAdvantage:
      "15 team members cost $79 a month on EidonCore Pro. The same team costs about $375 a month on Teamwork.com Accelerate, billed yearly.",
    bestForEidoncore:
      "Choose EidonCore if you want CRM, proposals, invoicing, tickets and a client portal in the same flat-priced tool as your projects.",
    bestForCompetitor:
      "Choose Teamwork.com if you need resource scheduling by role, timesheet approvals, or built-in Salesforce and NetSuite connections.",
    pricingComparison:
      "Teamwork.com is free for up to 5 users, then $9.99 (Basics) or $24.99 (Accelerate) per user a month billed yearly, with 3-seat and 5-seat minimums. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: "2 members", competitor: "5 users" },
      { name: "Price for 15 People", eidoncore: "$79/mo", competitor: "About $150 to $375/mo, billed yearly" },
      { name: "Tasks & Time Tracking", eidoncore: true, competitor: true },
      { name: "Client Invoices", eidoncore: true, competitor: "Accelerate and up" },
      { name: "Quotes or Proposals", eidoncore: true, competitor: "Optimize" },
      { name: "Your Own Domain", eidoncore: "Enterprise", competitor: "Accelerate and up" },
      { name: "Resource Scheduling by Role", eidoncore: "Not included", competitor: "Optimize" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "All plans" },
    ],
  },
  suitedash: {
    name: "SuiteDash",
    tagline: "A Free Plan, With Proposals and Tickets Before the Top Tier",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "From $19/mo",
    competitorPricingUrl: "https://suitedash.com/pricing/",
    summary:
      "SuiteDash and EidonCore both charge a flat price instead of a price per user, and both include a client portal and CRM. SuiteDash gives every plan unlimited staff and clients. EidonCore has a permanent free plan and includes proposals and support tickets before the top tier.",
    eidoncoreAdvantage:
      "Proposals and support tickets are on EidonCore Pro at $79 a month. SuiteDash needs its $99 Pinnacle plan for both.",
    bestForEidoncore:
      "Choose EidonCore if you want to start free, need proposals and support tickets without buying the top plan, or want 276+ AI tools for Claude and Cursor.",
    bestForCompetitor:
      "Choose SuiteDash if you want unlimited staff and clients from $19 a month, or need to host courses with its learning management tools.",
    pricingComparison:
      "SuiteDash costs $19 (Start), $49 (Thrive) or $99 (Pinnacle) a month, or $180, $480 and $960 a year, with a 30-day trial. Proposals start on Thrive and support tickets are on Pinnacle, so a team that needs both pays $99 a month. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Proposals", eidoncore: "Pro and up ($79/mo)", competitor: "Thrive and up ($49/mo)" },
      { name: "Support Tickets", eidoncore: "Every plan, including Free", competitor: "Pinnacle ($99/mo)" },
      { name: "Unlimited Staff", eidoncore: "Enterprise ($199/mo)", competitor: "All plans" },
      { name: "Unlimited Clients", eidoncore: "Enterprise ($199/mo)", competitor: "All plans" },
      { name: "Flat Price, Not per User", eidoncore: true, competitor: true },
      { name: "Course Hosting (LMS)", eidoncore: "Not included", competitor: "Pinnacle ($99/mo)" },
      { name: "Free Trial", eidoncore: "14 days", competitor: "30 days" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "About 160 tools" },
    ],
  },
  plutio: {
    name: "Plutio",
    tagline: "A Free Plan, Support Tickets and an AI Connector",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "From $19/mo (1 person)",
    competitorPricingUrl: "https://www.plutio.com/pricing",
    summary:
      "Plutio covers projects, invoices, proposals, contracts, scheduling and a client portal on every plan. EidonCore covers most of the same work and adds a permanent free plan, support tickets and an MCP server for Claude and Cursor.",
    eidoncoreAdvantage:
      "A permanent free plan, support tickets, and 276+ MCP tools for AI assistants.",
    bestForEidoncore:
      "Choose EidonCore if you want to start free, handle client support tickets next to projects, or connect Claude or Cursor to your agency data.",
    bestForCompetitor:
      "Choose Plutio if you want up to 30 contributors for $49 a month, a built-in meeting scheduler, or white-labeling as a $9 add-on.",
    pricingComparison:
      "Plutio costs $19 (Core, solo), $49 (Pro, up to 30 contributors) or $199 (Max, unlimited contributors) a month, with a 7-day trial and no free plan. White-labeling is $9 a month on Core and Pro and included on Max. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Team Members", eidoncore: "15 for $79/mo", competitor: "30 for $49/mo" },
      { name: "Free Trial", eidoncore: "14 days", competitor: "7 days" },
      { name: "Client Portal", eidoncore: true, competitor: true },
      { name: "Proposals & Contracts with E-Signatures", eidoncore: true, competitor: true },
      { name: "Support Tickets", eidoncore: true, competitor: "Not listed" },
      { name: "White-Labeling", eidoncore: "Enterprise", competitor: "$9/mo add-on, or Max" },
      { name: "Built-In Client Scheduler", eidoncore: "Not included", competitor: true },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "Not listed" },
    ],
  },
  agiled: {
    name: "Agiled",
    tagline: "15 Team Members for $79 a Month, With a Free Plan",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "From $24/mo billed yearly (1 seat)",
    competitorPricingUrl: "https://agiled.app/pricing/",
    summary:
      "Agiled combines CRM, projects, invoices, documents and HR tools, with a set number of seats on each plan. EidonCore focuses on client work: projects, CRM, proposals, Stripe billing, tickets, chat and a client portal.",
    eidoncoreAdvantage:
      "15 team members on EidonCore Pro cost $79 a month. Agiled includes 15 seats on its $199 Scale plan, billed yearly.",
    bestForEidoncore:
      "Choose EidonCore if you have more than a few people, want a permanent free plan, or want support tickets from the start.",
    bestForCompetitor:
      "Choose Agiled if you want HR tools, or built-in AI workers, in the same product as your CRM and projects.",
    pricingComparison:
      "Billed yearly, Agiled costs $24 (1 seat), $59 (3 seats), $99 (7 seats) or $199 (15 seats) a month, with extra seats at $20 a month and a 14-day trial. It has no permanent free plan. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: false },
      { name: "Price for 15 People", eidoncore: "$79/mo", competitor: "$199/mo, billed yearly" },
      { name: "Free Trial", eidoncore: "14 days", competitor: "14 days" },
      { name: "CRM, Projects & Invoices", eidoncore: true, competitor: true },
      { name: "Support Tickets", eidoncore: true, competitor: "Pro and up" },
      { name: "Your Own Domain", eidoncore: "Enterprise", competitor: "Business and up, or $19/mo add-on" },
      { name: "HR Tools", eidoncore: "Not included", competitor: true },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "Not listed" },
    ],
  },
  nifty: {
    name: "Nifty",
    tagline: "CRM, Proposals and Billing Next to Your Projects",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "Free, then $99/mo for 10 members",
    competitorPricingUrl: "https://niftypm.com/pricing/",
    summary:
      "Nifty is a project tool with tasks, milestones, docs and chat, and it sells both flat-rate and per-member plans. EidonCore covers projects and chat too, and adds CRM, e-signature proposals, Stripe invoicing and support tickets for client work.",
    eidoncoreAdvantage:
      "CRM, proposals, invoicing and support tickets in the same workspace as projects, for 15 members at $79 a month.",
    bestForEidoncore:
      "Choose EidonCore if you want to sell, deliver and bill client work in one tool, or have 11 to 15 people and want to pay $79 a month.",
    bestForCompetitor:
      "Choose Nifty if you mainly need project roadmaps, docs and team chat, or want unlimited members on a free plan with 2 projects.",
    pricingComparison:
      "Nifty has a Free plan with 2 active projects. Its flat-rate plans cost $99 a month for up to 10 members, $149 for up to 30 and $499 for unlimited, or $79, $124 and $399 billed yearly. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: "5 projects, 2 members", competitor: "2 projects, unlimited members" },
      { name: "Flat-Rate Price", eidoncore: "15 members for $79/mo", competitor: "10 members for $99/mo" },
      { name: "Tasks, Milestones & Team Chat", eidoncore: true, competitor: true },
      { name: "Time Tracking", eidoncore: true, competitor: "Pro and up" },
      { name: "CRM & Proposals", eidoncore: true, competitor: "Not listed" },
      { name: "Client Invoicing", eidoncore: true, competitor: "Not listed" },
      { name: "Your Own Domain", eidoncore: "Enterprise", competitor: "Business and up" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: true },
    ],
  },
  clickup: {
    name: "ClickUp",
    tagline: "Client Portal, Proposals and Billing vs. a General Task Tool",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "Free, then $12/user/mo",
    competitorPricingUrl: "https://clickup.com/pricing",
    summary:
      "ClickUp is a flexible task and docs tool for any kind of team, priced per user. EidonCore is made for agencies: it has a client portal, CRM, e-signature proposals, Stripe invoicing and support tickets next to your projects.",
    eidoncoreAdvantage:
      "15 team members cost $79 a month on EidonCore Pro. The same team costs $180 a month on ClickUp Core, or $135 billed yearly.",
    bestForEidoncore:
      "Choose EidonCore if you bill clients and want the portal, proposals, invoices and tickets set up in one flat-priced tool.",
    bestForCompetitor:
      "Choose ClickUp if you want deeply customizable tasks, docs and automations for internal work and already have tools for billing and proposals.",
    pricingComparison:
      "ClickUp has a free plan, then costs $12 (Core) or $25 (Business) per user a month, or $9 and $17 billed yearly. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: true, competitor: true },
      { name: "Price for 15 People", eidoncore: "$79/mo", competitor: "$180/mo on Core, $375/mo on Business" },
      { name: "Tasks & Time Tracking", eidoncore: true, competitor: true },
      { name: "Client Invoicing", eidoncore: true, competitor: "Not listed" },
      { name: "Proposals with E-Signatures", eidoncore: true, competitor: "Not listed" },
      { name: "White-Labeling", eidoncore: "Enterprise", competitor: "Enterprise" },
      { name: "Whiteboards", eidoncore: "Not included", competitor: true },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "All plans" },
    ],
  },
  monday: {
    name: "Monday.com",
    tagline: "Built for Client Work, at One Flat Price",
    lastChecked: "December 28, 2026",
    competitorStartingPrice: "Free for 2 seats, then $9/seat/mo billed yearly (3-seat min)",
    competitorPricingUrl: "https://monday.com/pricing",
    summary:
      "Monday.com gives any team customizable boards, dashboards and automations, priced per seat. EidonCore is made for agencies, with a client portal, e-signature proposals, Stripe invoicing and support tickets next to your projects.",
    eidoncoreAdvantage:
      "15 team members cost $79 a month on EidonCore Pro. The same team costs $135 to $285 a month on Monday.com, billed yearly.",
    bestForEidoncore:
      "Choose EidonCore if you run client projects and want the portal, proposals, invoices and tickets in one flat-priced tool.",
    bestForCompetitor:
      "Choose Monday.com if you are building custom boards and workflows for internal teams across a larger company.",
    pricingComparison:
      "Monday.com is free for up to 2 seats, then costs $9 (Basic), $12 (Standard) or $19 (Pro) per seat a month billed yearly, with a 3-seat minimum. EidonCore has a permanent $0 Free plan (2 members), Pro at $79 a month (15 members) and Enterprise at $199 a month (unlimited members).",
    features: [
      { name: "Permanent Free Plan ($0/mo)", eidoncore: "2 members", competitor: "2 seats" },
      { name: "Price for 15 People", eidoncore: "$79/mo", competitor: "$135 to $285/mo, billed yearly" },
      { name: "Minimum Paid Seats", eidoncore: "None", competitor: "3" },
      { name: "Boards & Project Tracking", eidoncore: true, competitor: true },
      { name: "Client Invoicing", eidoncore: true, competitor: "Not listed" },
      { name: "Proposals with E-Signatures", eidoncore: true, competitor: "Not listed" },
      { name: "Support Tickets", eidoncore: true, competitor: "Not listed" },
      { name: "MCP Server for AI Assistants", eidoncore: "276+ tools", competitor: "All accounts" },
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
          dateModified: "2026-12-28",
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
          eyebrow="Head-to-Head Comparison"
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
              <p className="mt-3 text-[11px] text-[#64748B]">
                &ldquo;Not listed&rdquo; means we didn&apos;t find it on {comp.name}&apos;s own pricing page when we last checked.
              </p>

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
