"use client";

import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function VideoProductionStudiosPage() {
  return (
    <UseCasePageTemplate
      slug="use-cases/video-production-studios"
      eyebrow="Video Production & Post-Production Studios"
      title="Coordinate Pre-Production, Cut Approvals & Shoot Budgets in One Studio OS"
      description="Manage creative briefs, shoot schedules, rough-cut to final-cut review cycles, production expenses, and high-res deliverable handoffs for every client."
      takeaways={[
        "Break productions into Pre-Production, Shoot, Rough Cut, Color/Sound, and Final Delivery milestones.",
        "Track gear rentals, crew contractors, and shoot expenses alongside project budgets and margins.",
        "Collect time-stamped revision notes and cut approvals inside dedicated client project threads.",
        "Send 50% deposit and final-delivery invoices automatically via Stripe Connect."
]}
      cardsHeading="Built for Pre-Production, Cut Reviews & Shoot Budgets"
      cardsSubheading="Coordinate crew, contractor editors, cut approvals, and milestone invoicing in one place."
      cards={[
        {
                "title": "Production Phase Tracking",
                "description": "Map scripting, storyboarding, shooting, and post-production on Kanban boards and milestone timelines."
        },
        {
                "title": "Production Expense & Margin Tracking",
                "description": "Log contractor editors, studio rentals, and travel expenses against each project's budget."
        },
        {
                "title": "Cut Review & Client Approvals",
                "description": "Keep rough-cut feedback and final sign-offs centralized per project instead of buried in email chains."
        },
        {
                "title": "Deposit & Final Delivery Billing",
                "description": "Require 50% upfront on proposal signature and trigger final invoices upon master export delivery."
        }
]}
      relatedModules={[
        {
                "label": "Projects & Milestones",
                "href": "/projects/",
                "description": "Track project milestones, live budget burndowns, and delivery timelines."
        },
        {
                "label": "Invoicing & Expenses",
                "href": "/invoicing/",
                "description": "Automate recurring retainers, milestone billing, and Stripe Connect payouts."
        },
        {
                "label": "Team & Contractors",
                "href": "/team/",
                "description": "Manage internal team members, contractors, roles, and capacity."
        },
        {
                "label": "Client Portal",
                "href": "/portal/",
                "description": "Give clients a custom-domain portal for approvals, files, and invoices."
        }
]}
    />
  );
}
