"use client";

import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function WebDesignAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="use-cases/web-design-agencies"
      eyebrow="Web Design & WordPress Agencies"
      title="From Discovery Intake to Staging Sign-Off & Maintenance Retainers"
      description="Manage WordPress, Webflow, and custom web builds with structured client onboarding forms, milestone invoicing, revision tracking, and care-plan retainers."
      takeaways={[
        "Capture site goals, domain access, and brand assets upfront with conditional intake forms.",
        "Bill 50/50 or 3-stage build milestones automatically as wireframe, staging, and launch phases complete.",
        "Track post-launch WordPress/site care plans with SLA support tickets and recurring monthly billing.",
        "Keep staging links, QA bug lists, and client sign-offs in one custom-domain portal."
]}
      cardsHeading="Built for Discovery, Staging QA & Care-Plan Retainers"
      cardsSubheading="Standardize website builds from intake form to post-launch WordPress maintenance."
      cards={[
        {
                "title": "Onboarding & Content Intake",
                "description": "Collect logos, copy, hosting credentials, and sitemap preferences automatically before kickoff."
        },
        {
                "title": "Milestone Release Billing",
                "description": "Link discovery, design, development, and launch milestones directly to Stripe Connect invoices."
        },
        {
                "title": "Staging QA & Support Tickets",
                "description": "Turn post-launch client change requests into tracked SLA support tickets instead of ad-hoc emails."
        },
        {
                "title": "Recurring Care Plans",
                "description": "Sell monthly WordPress maintenance, security updates, and hosting retainers with automated billing."
        }
]}
      relatedModules={[
        {
                "label": "Intake Forms",
                "href": "/intake-forms/",
                "description": "Capture client onboarding details and assets before kickoff."
        },
        {
                "label": "Support Tickets",
                "href": "/tickets/",
                "description": "Manage post-launch client requests with SLA response tracking."
        },
        {
                "label": "Invoicing",
                "href": "/invoicing/",
                "description": "Automate recurring retainers, milestone billing, and Stripe Connect payouts."
        },
        {
                "label": "Projects",
                "href": "/projects/",
                "description": "Track project milestones, live budget burndowns, and delivery timelines."
        }
]}
    />
  );
}
