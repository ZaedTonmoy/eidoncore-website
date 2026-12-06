import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function ConsultingFirmsPage() {
  return (
    <UseCasePageTemplate
      slug="consulting-firms"
      eyebrow="Consulting Firms"
      title="Consulting Firms Need Clarity, Not Complexity"
      description="Manage client engagements, track billable hours across consultants, generate executive reports, and automate recurring invoicing, all from one platform your entire firm can use."
      takeaways={[
        "Consulting firms formalize SOWs, deliverables, and change requests to prevent scope creep across engagements.",
        "Each client organization gets a dedicated portal with engagement progress, shared documents, and invoices.",
        "Retainer and timesheet billing automations turn tracked consultant hours into itemized monthly invoices.",
      ]}
      cardsHeading="Built for Advisory & Consulting Teams"
      cardsSubheading="Keep engagements, consultant utilization, and client reporting clear from kickoff to renewal."
      cards={[
        {
          title: "Engagement Scoping",
          description: "Define SOW deliverables, timelines, and budgets, and track scope changes formally.",
        },
        {
          title: "Multi-Client Portals",
          description: "Give every client organization a branded portal for engagement updates, documents, and invoices.",
        },
        {
          title: "Billing Automations",
          description: "Automate recurring retainer invoices and generate monthly bills from logged consultant hours.",
        },
        {
          title: "Executive Reporting",
          description: "Monitor billable utilization, engagement health, and revenue KPIs in real time.",
        },
        {
          title: "Access & Audit Controls",
          description: "Enforce role-based permissions, tenant isolation, and activity logs across client engagements.",
        },
        {
          title: "E-Signature Proposals",
          description: "Send scoped proposals with line-item pricing and convert signed deals into active engagements.",
        },
      ]}
      relatedModules={[
        { label: "Proposals & SOWs", href: "/proposals/", description: "Close engagements with e-signatures and auto-project spinup." },
        { label: "Projects", href: "/projects/", description: "Monitor engagement budgets and milestones." },
        { label: "Security", href: "/security/", description: "Review encryption, RBAC, and tenant isolation." },
      ]}
    />
  );
}
