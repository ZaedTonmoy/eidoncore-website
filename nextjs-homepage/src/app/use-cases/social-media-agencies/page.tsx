"use client";

import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function SocialMediaAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="use-cases/social-media-agencies"
      eyebrow="Social Media & Content Agencies"
      title="Streamline Content Calendars, Client Approvals & Multi-Brand Retainers"
      description="Replace scattered Google Docs, Slack threads, and spreadsheets with structured content approval workflows, retainer billing, and dedicated client channels."
      takeaways={[
        "Keep each client brand isolated in its own white-label portal with dedicated messaging channels.",
        "Manage weekly reels, carousels, and ad copy pipelines with clear internal review and client sign-off stages.",
        "Bundle monthly content packages and ad-management retainers with zero per-seat fees for editors and strategists.",
        "Store approved brand assets, templates, and raw media in organized client file folders."
]}
      cardsHeading="Built for Content Calendars & Multi-Brand Approvals"
      cardsSubheading="Keep creative pipelines, client feedback, and recurring retainers in one branded workspace."
      cards={[
        {
                "title": "Structured Post Approvals",
                "description": "Move drafts from Writing and Design to Client Approval so nothing goes live without explicit sign-off."
        },
        {
                "title": "Multi-Brand Client Channels",
                "description": "Keep feedback per campaign organized in project-linked chat threads instead of lost WhatsApp or Slack DMs."
        },
        {
                "title": "Productized Content Packages",
                "description": "Sell monthly reel, UGC, or community management retainers online via your branded service catalog."
        },
        {
                "title": "Asset & Template Library",
                "description": "Share approved creative packs, captions, and monthly performance recaps in secure client folders."
        }
]}
      relatedModules={[
        {
                "label": "Client Portal",
                "href": "/portal/",
                "description": "Give clients a custom-domain portal for approvals, files, and invoices."
        },
        {
                "label": "Messaging & Chat",
                "href": "/messaging/",
                "description": "Centralize client and team conversations in project-linked channels."
        },
        {
                "label": "Services Catalog",
                "href": "/services/",
                "description": "Sell productized agency packages online with one-click checkout."
        },
        {
                "label": "File Management",
                "href": "/files/",
                "description": "Deliver final assets securely with expiring links and download tracking."
        }
]}
    />
  );
}
