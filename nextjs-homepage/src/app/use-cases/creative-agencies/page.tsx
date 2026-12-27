"use client";

import React from "react";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";
import UseCaseFeatureRows from "@/components/UseCaseFeatureRows";
import ResearchSection from "@/components/ResearchSection";
import type { ResearchChartProps } from "@/components/ResearchChart";
import { CreativeJobDoodle, RoundsDoodle } from "@/components/doodles/CreativeDoodles";

// Figures read on the linked pages on December 26, 2026.
const RESEARCH: ResearchChartProps[] = [
  {
    title: "Clients Rate Their Briefs Far Higher Than Agencies Do",
    groups: [
      {
        statement: "Say the briefs are good",
        bars: [
          { label: "Marketers", value: 80, tone: "other" },
          { label: "Creative agencies", value: 10 },
        ],
      },
      {
        statement: "Say they give clear strategic direction",
        bars: [
          { label: "Marketers", value: 78, tone: "other" },
          { label: "Creative agencies", value: 5 },
        ],
      },
    ],
    takeaway: "an intake form asks every client the same questions before the work starts.",
    source: {
      name: "BetterBriefs Project, reported by the IPA",
      year: 2021,
      href: "https://ipa.co.uk/news/betterbriefs",
      detail: "Survey of more than 1,700 marketers and agency staff in over 70 countries.",
    },
  },
  {
    title: "Agencies Are Less Happy With How Work Gets Approved",
    groups: [
      {
        statement: "Say the approval process works well",
        bars: [
          { label: "Marketers", value: 56, tone: "other" },
          { label: "Agencies", value: 23 },
        ],
      },
      {
        statement: "Say the right people sign off",
        bars: [
          { label: "Marketers", value: 62, tone: "other" },
          { label: "Agencies", value: 43 },
        ],
      },
    ],
    takeaway: "each milestone goes to the client's approver, who approves it or asks for changes.",
    source: {
      name: "BetterIdeas Project, reported by the IPA",
      year: 2025,
      href: "https://ipa.co.uk/news/betterbriefs-creative-ideas/",
      detail: "Survey of 1,034 agency, marketer and in-house people in 54 countries.",
    },
  },
  {
    title: "Unbilled Work Costs Agencies Thousands a Month",
    groups: [
      {
        statement: "What US agencies say it costs them",
        bars: [
          { label: "$1,000 to $5,000 a month", value: 57 },
          { label: "More than $5,000 a month", value: 30 },
        ],
      },
      {
        statement: "When a client asks for work outside the scope",
        bars: [{ label: "Rarely or only sometimes charge for it", value: 78 }],
      },
    ],
    takeaway: "unbilled hours go onto a draft invoice, and extra retainer hours are billed at your overtime rate.",
    source: {
      name: "Ignition",
      year: 2025,
      href: "https://www.ignitionapp.com/news/2025-agency-pricing-cashflow-report",
      detail: "Survey of 273 agency managers and executives. Ignition sells billing software.",
    },
  },
];

export default function CreativeAgenciesPage() {
  return (
    <UseCasePageTemplate
      slug="creative-agencies"
      eyebrow="Creative Agencies"
      title="Creative Agency Management Software, From Brief to Invoice"
      description="Creative agencies rarely do just one thing for a client. EidonCore keeps the design, copy, video and campaign work for each client together, along with the approvals, hours and invoices that go with it."
      datePublished="2026-12-27"
      dateModified="2026-12-27"
      takeaways={[
        "Proposals, projects, client approvals, time tracking, retainers and invoices all live in one workspace.",
        "Design, copy, video and web can each have their own task list and statuses inside the same client project.",
        "Clients approve files and milestones, or ask for changes, from their own portal.",
        "You pay a flat price, not a price per person: free for 2 team members, $79 a month for 15, or $199 a month for unlimited.",
      ]}
      introSection={
        <section className="py-16 md:py-20 bg-white border-b border-[#E7E7EA]">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <h2 className="[text-wrap:balance] text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-center">
              One Job, Several Crafts, One Place
            </h2>
            <p className="mt-2 mb-8 text-sm sm:text-base text-[#64748B] text-center">
              A single brief can keep four people busy. The client still wants one answer and one invoice.
            </p>
            <CreativeJobDoodle />
          </div>
        </section>
      }
      cardsHeading="Built for Agencies With More Than One Craft"
      cardsSubheading="When designers, writers and editors all work on the same client, these are the parts that keep everyone on the same page."
      cards={[
        {
          title: "Briefs You Only Ask For Once",
          description: "Send an intake form when a client buys a service. Their answers are pinned to the project, where the whole team can read them.",
        },
        {
          title: "A List for Each Discipline",
          description: "Give design, copy and video their own lists with their own statuses. A script and a logo don't have to follow the same steps.",
        },
        {
          title: "Internal Notes Stay Internal",
          description: "Mark tasks, files and comments as internal or shared. The rough ideas stay with your team, and clients see what you choose to show.",
        },
        {
          title: "Capacity Before You Promise a Date",
          description: "Book people onto projects by the day, look up to four weeks ahead, and see who is already full before you say yes to the next job.",
        },
        {
          title: "A Portal With Your Name on It",
          description: "Clients sign in to one place for approvals, files, messages and invoices. On Enterprise it can run on your own domain.",
        },
        {
          title: "Profit by Client and Project",
          description: "Compare what you billed with the cost of your team's hours and expenses, so you know which work is really paying for itself.",
        },
      ]}
      customSection={
        <>
        <ResearchSection
          heading="Where Creative Jobs Lose Time and Money"
          description={
            <>
              It typically takes five rounds to get to a signed-off idea, up from three in UK research from 2007 (
              <a
                href="https://ipa.co.uk/news/betterbriefs-creative-ideas/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#2F5F96] underline underline-offset-2 hover:text-[#0F172A]"
              >
                IPA, 2025
              </a>
              ). Three surveys show where the trouble starts: the brief, the sign-off and the work nobody bills for.
            </>
          }
          picture={<RoundsDoodle />}
          charts={RESEARCH}
        />
        <UseCaseFeatureRows
          rows={[
            {
              eyebrow: "Winning the Work",
              title: "Quote the Whole Job and Let the Client Pick the Extras",
              description:
                "A brand launch might need a logo, a landing page and a short film. Put all of it in one proposal, mark the extras as optional, and the total follows what the client picks.",
              points: [
                "Images and YouTube, Vimeo or Loom videos to show your past work",
                "Optional items the client can add or leave out",
                "A client signature, and a deposit due on acceptance if you ask for one",
                "A project created for you as soon as the client accepts",
              ],
              screen: {
                moduleName: "Proposals",
                featureIndex: "01",
                title: "Proposal with optional add-ons",
                samples: {
                  proposal: {
                    name: "BRAND LAUNCH PROPOSAL",
                    basePrice: 12000,
                    addOns: [
                      {
                        id: "film",
                        title: "60-Second Launch Film",
                        h3: "Script, one shoot day and the edit",
                        p: "Includes two rounds of changes and three short cuts for social.",
                        price: 4500,
                        selected: true,
                      },
                      {
                        id: "photo",
                        title: "Product Photography Day",
                        h3: "One day in the studio, twenty finished images",
                        p: "Styled to match the new identity and sized for web and print.",
                        price: 1800,
                      },
                      {
                        id: "social",
                        title: "Social Launch Kit",
                        h3: "Templates and copy for the first two weeks",
                        p: "Twelve posts designed, written and ready to schedule.",
                        price: 1200,
                        selected: true,
                      },
                      {
                        id: "packaging",
                        title: "Packaging Design",
                        h3: "One pack design, carried across three sizes",
                        p: "Print-ready artwork and a check with your printer.",
                        price: 3000,
                      },
                    ],
                  },
                },
              },
            },
            {
              eyebrow: "Doing the Work",
              title: "Take Every Round to a Clear Yes",
              description:
                "\"Looks great, just one small thing\" is hard to bill for when it's buried in an email. Split the job into milestones, send each one for approval, and there's a record of what was agreed and when.",
              points: [
                "Send a file or a whole milestone to the client for approval",
                "They approve it or request changes from their portal",
                "See how long a milestone has been waiting, and send a reminder",
                "New versions stay with the file, and you can bring back an earlier one",
              ],
              screen: {
                moduleName: "Projects",
                featureIndex: "02",
                title: "Project milestones",
                samples: {
                  milestones: [
                    { title: "Strategy & Naming", description: "Workshop, positioning and a name shortlist for client review" },
                    { title: "Logo & Visual Identity", description: "Three concepts, two revision rounds and final artwork" },
                    { title: "Launch Film & Campaign", description: "Script, edit, social cuts and final client sign-off" },
                  ],
                },
              },
            },
            {
              eyebrow: "Getting Paid",
              title: "Bill Retainers and One-Off Projects Side by Side",
              description:
                "Most creative agencies have a few clients on a monthly retainer and a few on fixed projects. EidonCore handles both, and the hours your team logs feed straight into the billing.",
              points: [
                "Retainer hours count down as your team logs time",
                "Alerts when a client has used 80% and 100% of the month's hours",
                "Extra hours billed at the overtime rate you set",
                "Unbilled time turned into a draft invoice for you to check",
              ],
              screen: { moduleName: "Invoicing", featureIndex: "01", title: "Recurring retainers" },
            },
          ]}
        />
        </>
      }
      relatedModules={[
        { label: "Proposals & E-Sign", href: "/proposals/", description: "Send proposals with optional extras, signatures and deposits." },
        { label: "Projects & Milestones", href: "/projects/", description: "Plan the work, track the budget and get each stage approved." },
        { label: "Client Portal", href: "/portal/", description: "Give clients one place for approvals, files, messages and invoices." },
        { label: "Team & Capacity", href: "/team/", description: "See who is booked, who has room and who is overloaded." },
        { label: "Invoicing & Retainers", href: "/invoicing/", description: "Bill fixed projects, retainers and logged hours from one place." },
        { label: "Reports", href: "/reports/", description: "Follow profit, billable time and cash collected by client." },
      ]}
      relatedUseCases={{
        heading: "Mostly Do One Kind of Work?",
        description: "These pages go deeper into a single discipline.",
        links: [
          { label: "Design Studios", href: "/use-cases/design-studios/" },
          { label: "Branding Agencies", href: "/use-cases/branding-agencies/" },
          { label: "Video Production Studios", href: "/use-cases/video-production-studios/" },
          { label: "Marketing Agencies", href: "/use-cases/marketing-agencies/" },
          { label: "Web Design & WordPress Agencies", href: "/use-cases/web-design-agencies/" },
        ],
      }}
      faqs={[
        {
          q: "What is creative agency management software?",
          a: "It's one system for running the business side and the project side of a creative agency. Proposals, projects, client approvals, time tracking, retainers and invoices share the same client records, so you don't copy details from one tool to another.",
        },
        {
          q: "How is it different from project management software?",
          a: "Project management software tells you what needs doing and when. Agency management software also connects that work to the client and the money: what you quoted, how many hours it took, what has been approved and what is still to be invoiced.",
        },
        {
          q: "Can clients leave feedback on the designs?",
          a: "Yes. Clients can comment on their tasks, approve a file or milestone, or request changes. EidonCore doesn't place comments on an exact spot in the artwork, so if your team relies on that, keep your proofing tool and use EidonCore for the final approval.",
        },
        {
          q: "Which creative files can we upload?",
          a: "Images, PDFs, Office files, audio, and MP4, MOV or WebM video. Working files such as PSD, AI or INDD go up inside a ZIP. The largest single file is 5 MB on Free, 25 MB on Pro and 50 MB on Enterprise, so share big video masters as a link.",
        },
        {
          q: "What happens when a client goes over their retainer hours?",
          a: "The extra time is recorded as overtime and billed at the overtime rate you set for that service. You also choose what happens to unused hours: they can expire at the end of the period or carry over to the next one.",
        },
        {
          q: "How much does EidonCore cost for a creative agency?",
          a: "The Free plan covers 2 team members, 3 clients and 5 active projects. Pro is $79 a month for 15 team members, 50 clients and 100 active projects. Enterprise is $199 a month with no limit on any of those. Proposals, intake forms, recurring invoices and profit reports start on Pro, and every new workspace gets a 14-day Pro trial with no credit card.",
        },
      ]}
    />
  );
}
