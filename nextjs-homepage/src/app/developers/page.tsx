import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function DevelopersPage() {
  return (
    <UseCasePageTemplate
      slug="/developers/"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Developers" },
      ]}
      eyebrow="Developers & Integrations"
      title="Build On EidonCore"
      description="Connect AI assistants via MCP with OAuth 2.1, Stripe Connect, and custom SMTP today, and follow our REST API and webhook roadmap."
      takeaways={[
        "Available today: Model Context Protocol (MCP) AI Workspace with OAuth 2.1 PKCE, Stripe Connect billing, and custom SMTP email routing.",
        "AI assistants like Claude Desktop, Cursor, and Windsurf connect securely with role-scoped workspace permissions.",
        "On our roadmap: Public REST API endpoints, outbound HMAC-signed webhooks, CLI tools, and official SDKs.",
      ]}
      cardsHeading="What Works Today vs. On Our Roadmap"
      cardsSubheading="Clear status of EidonCore's live integration protocols and upcoming developer platform."
      cards={[
        {
          title: "MCP AI Workspace (OAuth 2.1)",
          description: "Connect Claude, Cursor, Windsurf, and MCP clients to live agency tools with PKCE and role-based access.",
          badge: "Live",
        },
        {
          title: "Stripe Connect Billing",
          description: "Process direct client payments, recurring retainers, and multi-currency payouts in your own Stripe account.",
          badge: "Live",
        },
        {
          title: "Custom SMTP & Slack Alerts",
          description: "Route transactional client emails through your own SMTP server and post workspace alerts to Slack channels.",
          badge: "Live",
        },
        {
          title: "Public REST API",
          description: "Programmatic CRUD endpoints for projects, tasks, clients, invoices, and team records with token auth.",
          badge: "Roadmap",
        },
        {
          title: "Developer CLI Tools",
          description: "Command-line utilities to manage workspaces, automate workflows, and export agency data.",
          badge: "Roadmap",
        },
        {
          title: "Official SDK Libraries",
          description: "Typed JavaScript and Python SDKs for building custom internal tools on top of EidonCore.",
          badge: "Roadmap",
        },
      ]}
      relatedModules={[
        { label: "AI Workspace (MCP)", href: "/ai-workspace/", description: "Connect MCP clients with OAuth 2.1 PKCE today." },
        { label: "Integrations", href: "/integrations/", description: "See Stripe, Slack, and custom SMTP integrations." },
        { label: "Documentation", href: "/docs/", description: "Read setup guides for MCP, SMTP, and billing." },
      ]}
    />
  );
}
