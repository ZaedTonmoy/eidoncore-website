"use client";

import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function BrandingAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="use-cases/branding-agencies"
      eyebrow="Branding & Identity Agencies"
      title="Deliver Brand Strategy, Identity Concepts & Final Guidelines Without Chaos"
      description="Guide clients smoothly from brand discovery workshops and interactive SOW proposals through concept rounds, approvals, and final brand-book handoff."
      takeaways={[
        "Send interactive brand-package proposals with optional add-ons (naming, packaging, web UI) and e-signatures.",
        "Structure discovery, concept presentation, and revision rounds as clear project milestones.",
        "Deliver final logo suites, typography licenses, and brand guidelines via tracked download links.",
        "Maintain a high-craft, white-labeled client experience from first proposal to final handoff."
]}
      cardsHeading="Built for Brand Strategy, Revisions & Final Asset Handoff"
      cardsSubheading="Guide clients from interactive SOW proposals through final logo and guideline delivery."
      cards={[
        {
                "title": "Interactive Scope Proposals",
                "description": "Let clients toggle optional brand collateral add-ons and sign your SOW digitally in minutes."
        },
        {
                "title": "Revision-Controlled Milestones",
                "description": "Keep Round 1, Round 2, and Final Polish organized so scope creep stays visible and billable."
        },
        {
                "title": "Branded Asset Handoff",
                "description": "Deliver final SVG/EPS logo kits and brand books in organized folders with download tracking."
        },
        {
                "title": "Unified Client CRM",
                "description": "Track every stakeholder, workshop note, and upsell opportunity in one account timeline."
        }
]}
      relatedModules={[
        {
                "label": "Proposals & E-Sign",
                "href": "/proposals/",
                "description": "Send interactive proposals with add-on toggles and e-signatures."
        },
        {
                "label": "File Delivery",
                "href": "/files/",
                "description": "Deliver final assets securely with expiring links and download tracking."
        },
        {
                "label": "CRM & Clients",
                "href": "/crm/",
                "description": "Track client deals, account health, and communication timelines."
        },
        {
                "label": "White-Label",
                "href": "/white-label/",
                "description": "Run your agency portal with your own branding, and on your own domain with Enterprise."
        }
]}
    />
  );
}
