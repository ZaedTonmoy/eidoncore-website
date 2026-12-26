/**
 * Copy that is shared by more than one page. Section copy that only lives in a
 * single component (testimonials, how-it-works, CTA...) stays in that component.
 */
export const siteContent = {
  // 2. HERO
  hero: {
    eyebrow: "AI-Powered Agency Platform",
    eyebrowHref: "#features",
    headline: "Run your AI-powered agency from one platform",
    subheadline:
      "EidonCore is an AI agency management platform that gives digital agencies, design studios, and consulting firms one workspace for client portals, projects, CRM, and invoicing, replacing 6 separate subscriptions.",
    ctaPrimary: {
      label: "Start Free Trial →",
      href: "https://register.eidoncore.com/",
    },
    ctaSecondary: {
      label: "Explore Features",
      href: "#features",
    },
    trustNotes: [
      "14-day free trial",
      "No credit card required",
      "Setup in 2 minutes",
    ],
  },

  // 5. CORE MODULES / FEATURES
  modulesHeading: {
    eyebrow: "Platform modules",
    title: "Everything Your Agency Needs - Now With AI",
    description:
      "From first proposal to final invoice, run the complete client lifecycle seamlessly without stitching together disjointed apps.",
  },
  modules: [
    {
      id: "ai-workspace",
      tag: "NEW",
      title: "AI Workspace",
      description:
        "Connect AI assistants to manage tasks, invoices, and projects via MCP - with role-based access and OAuth 2.1 security.",
      href: "/ai-workspace/",
      color: "indigo",
    },
    {
      id: "proposals",
      tag: "CORE",
      title: "Proposals & Contracts",
      description:
        "Block-based builder, line item pricing, e-signatures, analytics, and one-click conversion to live projects.",
      href: "/proposals/",
      color: "blue",
    },
    {
      id: "projects",
      tag: "CORE",
      title: "Projects & Health Scoring",
      description:
        "Budgets, milestones, real-time health scoring, team assignments, time tracking, and progress monitoring.",
      href: "/projects/",
      color: "blue",
    },
    {
      id: "tasks",
      tag: "CORE",
      title: "Tasks & Kanban Boards",
      description:
        "Interactive Kanban boards, list views, subtasks, checklists, dependencies, labels, and live timers.",
      href: "/tasks/",
      color: "emerald",
    },
    {
      id: "crm",
      tag: "CORE",
      title: "CRM & Client Portals",
      description:
        "Full client lifecycle - deal pipelines, shared deliverables, contact directories, follow-ups, and health metrics.",
      href: "/crm/",
      color: "amber",
    },
    {
      id: "invoicing",
      tag: "FINANCE",
      title: "Smart Invoicing & Billing",
      description:
        "Automated recurring subscriptions, Stripe sync, tax calculations, automatic reminders, and instant payments.",
      href: "/invoicing/",
      color: "violet",
    },
    {
      id: "portal",
      tag: "PORTAL",
      title: "Branded Client Portal",
      description:
        "Dedicated self-serve portal for clients to view work deliverables, approve milestones, and self-serve.",
      href: "/portal/",
      color: "sky",
    },
  ],

  // 8. COMPARE
  compare: {
    eyebrow: "Consolidate",
    title: "Replace Your Entire Tool Stack",
    description:
      "EidonCore replaces 6 separate SaaS tools, Asana, HubSpot, QuickBooks, PandaDoc, Notion, and Zendesk, with one unified agency platform starting at $0 per month.",
    savingsNote: "Estimated agency savings: $200+/month",
    rows: [
      { need: "Project Management", traditional: "Asana / Monday.com", eidoncore: "Built-in" },
      { need: "Task Boards", traditional: "Trello / ClickUp", eidoncore: "Built-in" },
      { need: "CRM & Client Pipeline", traditional: "HubSpot / Pipedrive", eidoncore: "Built-in" },
      { need: "Invoicing & Billing", traditional: "QuickBooks / FreshBooks", eidoncore: "Built-in" },
      { need: "Client Portal", traditional: "Custom build / Notion", eidoncore: "Built-in" },
      { need: "Proposals & E-Signatures", traditional: "PandaDoc / Better Proposals", eidoncore: "Built-in" },
      { need: "Client Support & Ticketing", traditional: "Zendesk / Freshdesk", eidoncore: "Built-in" },
      { need: "AI Assistants & Workspace", traditional: "Custom GPTs / Plugins", eidoncore: "Built-in" },
    ],
  },

  // 9. PRICING
  pricing: {
    eyebrow: "Pricing",
    title: "Simple, Transparent Pricing",
    description:
      "EidonCore offers three transparent plans: Free ($0/month for 2 team members and 3 clients), Pro ($79/month for 15 team members and 50 clients), and Enterprise ($199/month for unlimited seats and full white-labeling), all backed by a 14-day free Pro trial.",
    tiers: [
      {
        name: "Free",
        monthlyPrice: 0,
        annualPrice: 0,
        annualTotal: 0,
        desc: "For freelancers getting started",
        features: [
          "2 Team Members",
          "3 Clients",
          "5 Active Projects",
          "3 Offerings / Services",
          "500 MB Storage",
          "Basic Reports",
          "In-App Reminders",
        ],
        cta: "Get Started Free",
        href: "https://register.eidoncore.com/",
        featured: false,
      },
      {
        name: "Pro",
        monthlyPrice: 79,
        annualPrice: 67,
        annualTotal: 799,
        desc: "For growing agencies",
        popularBadge: "Most Popular",
        features: [
          "15 Team Members",
          "50 Clients",
          "100 Active Projects",
          "30 Services",
          "20 Automations",
          "10 GB Storage",
          "AI Workspace (Read + Task Updates)",
          "Advanced Reports",
          "Custom Roles & Permissions",
          "Branded Emails & Client Portal",
        ],
        cta: "Start 14-Day Free Trial",
        href: "https://register.eidoncore.com/",
        featured: true,
      },
      {
        name: "Enterprise",
        monthlyPrice: 199,
        annualPrice: 150,
        annualTotal: 1799,
        desc: "For established agencies",
        features: [
          "Unlimited Everything",
          "AI Workspace (Full Write Access)",
          "Custom SMTP & Custom Domain",
          "Full White-Label Removal",
          "Advanced Security & Audit Logs",
          "100 GB Cloud Storage",
        ],
        cta: "Contact Sales",
        href: "/contact/",
        featured: false,
      },
    ],
  },

  // 11. FAQ
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Is there a free plan?",
        a: "Yes. EidonCore offers a permanent Free plan at $0 per month that includes 2 team members, 3 clients, 5 active projects, and 500 MB of storage with no credit card required.",
      },
      {
        q: "Can I use my own domain?",
        a: "Yes, on the Enterprise plan. You can map your own custom domain (e.g., portal.youragency.com) to the client portal so clients see only your agency's brand. Pro includes a branded client portal on your EidonCore address.",
      },
      {
        q: "What happens after the 14-day trial?",
        a: "Your workspace automatically downgrades to the Free plan. No data is lost - you can upgrade anytime to restore Pro or Enterprise capabilities.",
      },
      {
        q: "Can I migrate from another tool?",
        a: "Yes. Our team offers free migration assistance for Pro and Enterprise customers. We'll help you import clients, projects, tasks, and historical invoice records.",
      },
      {
        q: "Is my data secure?",
        a: "EidonCore protects every workspace with AES-256 encryption at rest, TLS 1.3 in transit, two-factor authentication, and 5 role-based permission levels with strict multi-tenant isolation.",
      },
      {
        q: "Does EidonCore support AI assistants?",
        a: "Yes. EidonCore connects Claude, Cursor, and Windsurf to 276 live agency tools via the Model Context Protocol (MCP) using OAuth 2.1 PKCE authentication.",
      },
    ],
  },

  // 13. FOOTER
  footer: {
    logo: {
      name: "EidonCore",
      tagline: "The AI-powered platform to manage and scale your client agency.",
    },
    columns: [
      {
        title: "Product",
        links: [
          { label: "Features", href: "/features/" },
          { label: "AI Workspace", href: "/ai-workspace/" },
          { label: "Client Portal", href: "/portal/" },
          { label: "Pricing", href: "/pricing/" },
          { label: "Compare", href: "/compare/" },
        ],
      },
      {
        title: "Modules",
        links: [
          { label: "Projects", href: "/projects/" },
          { label: "Tasks", href: "/tasks/" },
          { label: "Invoicing", href: "/invoicing/" },
          { label: "CRM", href: "/crm/" },
          { label: "Proposals", href: "/proposals/" },
          { label: "Automations", href: "/automations/" },
          { label: "Integrations", href: "/integrations/" },
          { label: "White-Label", href: "/white-label/" },
          { label: "Tickets", href: "/tickets/" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Documentation", href: "/docs/" },
          { label: "Developers", href: "/developers/" },
          { label: "Changelog", href: "/changelog/" },
          { label: "Demo", href: "/demo/" },
          { label: "FAQ", href: "/faq/" },
          { label: "Blog", href: "/blog/" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "/about/" },
          // Hidden until real customer stories are ready:
          // { label: "Customers", href: "/customers/" },
          { label: "Use Cases", href: "/use-cases/" },
          { label: "Partners", href: "/partners/" },
          { label: "Contact", href: "/contact/" },
        ],
      },
    ],
    legal: {
      copyright: `© ${new Date().getFullYear()} EidonCore All rights reserved.`,
      badges: ["TLS & Encrypted Storage", "Tenant Isolated", "Privacy-First"],
      links: [
        { label: "Privacy Policy", href: "/privacy/" },
        { label: "Terms of Service", href: "/terms/" },
        { label: "Security", href: "/security/" },
      ],
    },
  },
};
