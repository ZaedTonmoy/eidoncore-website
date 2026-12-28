export interface LeaderProfile {
  slug: "zaed" | "sakib";
  name: string;
  shortName: string;
  role: string;
  eyebrow: string;
  bio: string;
  extendedBio: string;
  image: string;
  highlights: string[];
  focusAreas: {
    title: string;
    description: string;
  }[];
  modules: {
    label: string;
    href: string;
  }[];
  otherLeader: {
    name: string;
    role: string;
    href: string;
  };
}

export const TEAM_PROFILES: Record<"zaed" | "sakib", LeaderProfile> = {
  zaed: {
    slug: "zaed",
    name: "Zaed Bin Abedin Tonmoy",
    shortName: "Zaed Tonmoy",
    role: "Founder & CEO",
    eyebrow: "Founder & Chief Executive Officer",
    bio: "Engineer turned founder with 6+ years in tech. Designed, architected, and built EidonCore end-to-end - from database schema to pixel-perfect UI. Also founded Creation Wave LLC.",
    extendedBio:
      "After years of running client delivery and agency operations at Creation Wave LLC across fragmented tools, Zaed architected EidonCore to bring CRM, client portals, project tracking, invoicing, and AI workflows into one cohesive operating system.",
    image: "/images/team-zaed-modern.webp",
    highlights: ["Product Architecture", "UI / UX Systems", "Growth & Strategy", "Agency Ops"],
    focusAreas: [
      {
        title: "End-to-End Product Architecture",
        description:
          "Designed EidonCore from the ground up - unifying 21 agency modules on a single shared data model so proposals, projects, and invoices stay in sync.",
      },
      {
        title: "UI / UX & Design Systems",
        description:
          "Leads interface clarity and white-label portal design so agencies can present a clean, branded workspace to every client.",
      },
      {
        title: "Agency Operations & Growth",
        description:
          "Applies 6+ years of software engineering and agency leadership at Creation Wave LLC to eliminate tool sprawl and manual handoffs.",
      },
    ],
    modules: [
      { label: "Dashboard", href: "/dashboard/" },
      { label: "Client Portal", href: "/portal/" },
      { label: "White-Label", href: "/white-label/" },
      { label: "CRM & Clients", href: "/crm/" },
    ],
    otherLeader: {
      name: "Md Sakib Shahariar Tanoy",
      role: "CTO & Head of Development",
      href: "/about/sakib/",
    },
  },
  sakib: {
    slug: "sakib",
    name: "Md Sakib Shahariar Tanoy",
    shortName: "Sakib Tanoy",
    role: "CTO & Head of Development",
    eyebrow: "Chief Technology Officer",
    bio: "Leading EidonCore's technical architecture and development. Expert in web systems, security protocols, high-concurrency databases, and building resilient infrastructure.",
    extendedBio:
      "As CTO & Head of Development, Sakib oversees EidonCore's core engineering, multi-tenant security boundaries, real-time infrastructure, and Model Context Protocol (MCP) integrations so growing agencies can run mission-critical client work reliably.",
    image: "/images/team-tanoy-modern.webp",
    highlights: ["Distributed Systems", "Database Security", "Real-time Infrastructure", "API Architecture"],
    focusAreas: [
      {
        title: "Scalable Web & API Architecture",
        description:
          "Architects EidonCore's core web systems, payment and Slack integrations, and the 276+ tool MCP AI Workspace.",
      },
      {
        title: "Security & Tenant Isolation",
        description:
          "Enforces workspace-level data separation, OAuth 2.1 PKCE authentication, 2FA, encrypted storage, and role-based access control.",
      },
      {
        title: "High-Concurrency Infrastructure",
        description:
          "Builds resilient database and real-time messaging infrastructure engineered for fast, dependable agency delivery.",
      },
    ],
    modules: [
      { label: "AI Workspace", href: "/ai-workspace/" },
      { label: "Security", href: "/security/" },
      { label: "Integrations", href: "/integrations/" },
      { label: "Automations", href: "/automations/" },
    ],
    otherLeader: {
      name: "Zaed Bin Abedin Tonmoy",
      role: "Founder & CEO",
      href: "/about/zaed/",
    },
  },
};
