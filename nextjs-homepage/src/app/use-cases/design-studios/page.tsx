import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export default function DesignStudiosPage() {
  return (
    <UseCasePageTemplate
      slug="design-studios"
      eyebrow="Design Studios"
      title="Design Studios Deserve Better Tools"
      description="Stop managing creative projects in spreadsheets and chat threads. EidonCore gives your design studio a dedicated workspace for every project, client, and deliverable."
      takeaways={[
        "Design studios scope deliverables, track revision rounds, and compare estimated vs. actual hours per project.",
        "Productized design offerings let clients browse and order fixed-scope packages like brand identity or web design.",
        "Branded client portals centralize asset previews, feedback, and milestone invoicing in one place.",
      ]}
      cardsHeading="Designed for Creative Teams"
      cardsSubheading="Keep client feedback, revision rounds, and milestone billing organized without slowing down design work."
      cards={[
        {
          title: "Project Scoping",
          description: "Define deliverables, timelines, and hour estimates before kickoff, and compare actual vs. estimated effort.",
        },
        {
          title: "Productized Offerings",
          description: "Build a catalog of standardized design packages, logo design, brand identity, or UI sprints, with fixed pricing.",
        },
        {
          title: "Utilization Reports",
          description: "See how designers' time is split across active projects to spot overload and open studio capacity.",
        },
        {
          title: "Revision & Task Tracking",
          description: "Organize design sprints with Kanban boards, subtasks, and clear revision checklists.",
        },
        {
          title: "Branded File Galleries",
          description: "Deliver mockups and final assets directly inside your studio's custom-domain client portal.",
        },
        {
          title: "Milestone Invoicing",
          description: "Tie invoice generation to approved design milestones and collect Stripe payments online.",
        },
      ]}
      relatedModules={[
        { label: "Productized Services", href: "/services/", description: "Sell standardized design packages with self-serve checkout." },
        { label: "File Management", href: "/files/", description: "Share clean asset galleries without messy Drive links." },
        { label: "Invoicing", href: "/invoicing/", description: "Bill per milestone or monthly design retainer." },
      ]}
    />
  );
}
