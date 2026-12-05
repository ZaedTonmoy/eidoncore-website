"use client";

import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function SeoAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="use-cases/seo-agencies"
      eyebrow="SEO & Organic Growth Agencies"
      title="Built for SEO Agencies Managing Retainers, Audits & Monthly Reporting"
      description="Run technical audits, content production sprints, link-building retainers, and automated monthly client reporting inside one white-label SEO agency portal."
      takeaways={[
        "Productize recurring SEO retainers (Technical, Local, Content) with automated Stripe monthly billing.",
        "Track keyword deliverables, content briefs, and technical fix sprints in client-visible Kanban boards.",
        "Centralize monthly traffic/ROI reports and client approvals in a custom-domain portal.",
        "Use MCP AI tools to turn audit checklists into prioritized client tasks in seconds."
]}
      cardsHeading="Built for SEO Retainers, Audits & Client Reporting"
      cardsSubheading="Everything an SEO agency needs to run monthly campaigns without scattered spreadsheets."
      cards={[
        {
                "title": "Recurring Retainer Billing",
                "description": "Automate monthly SEO retainer invoices, add-on link packages, and Stripe Connect payouts without chasing renewals."
        },
        {
                "title": "Technical & Content Sprints",
                "description": "Organize crawl fixes, schema updates, and editorial calendars with subtasks, due dates, and time tracking."
        },
        {
                "title": "Client-Ready Reporting Hub",
                "description": "Publish monthly ranking, traffic, and deliverable summaries directly inside portal.youragency.com."
        },
        {
                "title": "AI-Assisted Audit Triage",
                "description": "Connect Claude or Cursor via MCP to convert technical SEO findings into assigned sprint tasks."
        }
]}
      relatedModules={[
        {
                "label": "Recurring Invoicing",
                "href": "/invoicing/",
                "description": "Automate recurring retainers, milestone billing, and Stripe Connect payouts."
        },
        {
                "label": "Projects & Milestones",
                "href": "/projects/",
                "description": "Track project milestones, live budget burndowns, and delivery timelines."
        },
        {
                "label": "White-Label Portal",
                "href": "/portal/",
                "description": "Give clients a custom-domain portal for approvals, files, and invoices."
        },
        {
                "label": "AI Workspace (MCP)",
                "href": "/ai-workspace/",
                "description": "Connect Claude, Cursor, and custom AI agents via 111+ MCP tools."
        }
]}
    />
  );
}
