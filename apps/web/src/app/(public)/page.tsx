"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  FolderKanban,
  Globe2,
  Layers,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Button, Card, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Discover Brief",
    detail: "Browse verified client briefs tagged with UN SDG 08 outcomes and required skills.",
  },
  {
    step: "02",
    title: "Inspect Criteria",
    detail: "Review exact deliverables, acceptance criteria, timelines, and evaluation rubrics.",
  },
  {
    step: "03",
    title: "Plan & Assign",
    detail: "Authorized operators assign cohorts and structure weighted delivery milestones.",
  },
  {
    step: "04",
    title: "Execute Work",
    detail: "Participants deliver practical tasks and update permitted milestone progress.",
  },
  {
    step: "05",
    title: "Submit Evidence",
    detail: "Upload repository links, staging builds, design files, or structured documents.",
  },
  {
    step: "06",
    title: "Expert Review",
    detail: "Reviewers verify acceptance criteria, score submissions, and give actionable feedback.",
  },
  {
    step: "07",
    title: "Approve or Revise",
    detail: "Submissions are either approved or returned with clear revision guidance.",
  },
  {
    step: "08",
    title: "Consent Portfolio",
    detail: "Approved work enters your verified portfolio only with explicit partner consent.",
  },
];

const ROLE_CARDS = [
  {
    role: "Public & Learner",
    route: "/opportunities",
    cta: "Browse Opportunities",
    summary:
      "Explore verified client briefs and SDG 08 opportunities, inspect scope, and onboard into active delivery.",
    highlights: ["Transparent brief criteria", "Verified employer pathways", "Clear onboarding"],
  },
  {
    role: "Participant",
    route: "/participant",
    cta: "Open Participant Demo",
    summary:
      "Deliver real-world milestones, submit verifiable evidence, iterate on reviewer feedback, and curate your portfolio.",
    highlights: ["Milestone tracker", "Link & file evidence", "Consent-gated portfolio"],
  },
  {
    role: "Operator",
    route: "/operator",
    cta: "Open Operator Demo",
    summary:
      "Author structured client briefs, review applications, assign teams, and govern milestone plans.",
    highlights: ["Brief authoring", "Application triage", "Project plan & milestone weights"],
  },
  {
    role: "Reviewer",
    route: "/reviewer",
    cta: "Open Reviewer Demo",
    summary:
      "Inspect submitted evidence against acceptance criteria, provide structured feedback, and approve or request revisions.",
    highlights: ["Criteria checklist", "Approve / Request Revision", "Review audit history"],
  },
  {
    role: "Administrator",
    route: "/admin",
    cta: "Open Admin Demo",
    summary:
      "Oversee user roles, consent governance, SDG 08 reporting telemetry, and platform configuration.",
    highlights: ["Role & account governance", "SDG 08 reporting", "Consent policy controls"],
  },
];

export default function LandingPage() {
  const { opportunities, briefs, portfolio } = useUdyam();

  const featuredOpportunities = opportunities.slice(0, 3);
  const featuredBriefs = briefs.slice(0, 2);
  const publicShowcase = portfolio.filter((p) => p.isPubliclyVisible);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#111111]/8 bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7955D9]/25 bg-[#F7F6FA] px-3.5 py-1.5 text-xs font-semibold text-[#5C3BB8]">
              <Globe2 className="h-3.5 w-3.5 text-[#7955D9]" aria-hidden="true" />
              <span>Aligned with UN SDG 08 · Decent Work & Economic Growth</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              Your skills deserve more than a certificate.{" "}
              <span className="text-[#7955D9]">They deserve proof.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#686873]">
              Discover meaningful work, demonstrate your abilities, receive expert feedback,
              and build a portfolio backed by real outcomes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/register">
                <Button variant="primary" surface="light" size="lg">
                  Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/opportunities">
                <Button variant="outline" surface="light" size="lg">
                  Discover Opportunities
                </Button>
              </Link>
              <Link href="/participant">
                <Button variant="ghost" surface="light" size="lg">
                  Try Interactive Dashboard
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#111111]/8 pt-8 sm:max-w-lg">
              <div>
                <p className="text-2xl font-bold text-[#111111]">5 Roles</p>
                <p className="mt-0.5 text-xs text-[#686873]">End-to-end delivery</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#111111]">Criteria-Led</p>
                <p className="mt-0.5 text-xs text-[#686873]">Expert review rubric</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#111111]">Consent-First</p>
                <p className="mt-0.5 text-xs text-[#686873]">Verified portfolio proof</p>
              </div>
            </div>
          </div>

          {/* Interactive Proof-of-Work Visual Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#111111]/10 bg-[#17151E] p-6 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#B9A5F5]">UDYAM Delivery Chain</p>
                  <p className="mt-0.5 text-sm font-semibold">
                    Skills → Review → Portfolio Proof
                  </p>
                </div>
                <span className="rounded-full bg-[#7955D9]/25 px-2.5 py-1 text-[11px] font-semibold text-[#B9A5F5]">
                  Synthetic Preview
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    icon: Compass,
                    label: "1. Client Brief Selected",
                    sub: "UDY-2026-014 · Artisan Fair-Wage Ledger",
                    status: "Active",
                  },
                  {
                    icon: FolderKanban,
                    label: "2. Milestone Evidence Submitted",
                    sub: "Staging build + accessibility audit",
                    status: "Pending Review",
                  },
                  {
                    icon: ClipboardCheck,
                    label: "3. Reviewer Criteria Evaluation",
                    sub: "3 / 3 mandatory criteria verified",
                    status: "Score 96/100",
                  },
                  {
                    icon: Award,
                    label: "4. Approved Proof of Work",
                    sub: "Consent granted · Published to portfolio",
                    status: "Verified",
                  },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#B9A5F5]/14 bg-[#272331] p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7955D9]/20 text-[#B9A5F5]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-white">{row.label}</p>
                          <p className="text-[11px] text-zinc-400">{row.sub}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#B9A5F5]/25 bg-[#17151E] px-2.5 py-0.5 text-[11px] font-medium text-[#B9A5F5]">
                        {row.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Introduction */}
      <section className="border-b border-[#111111]/8 bg-[#F7F6FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
                Why UDYAM Exists
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
                Bridging the gap between learning and decent work.
              </h2>
            </div>
            <div className="lg:col-span-2">
              <p className="text-base leading-relaxed text-[#686873]">
                Employers rarely trust generic completion certificates on their own, while
                learners struggle to access structured, real-world briefs with fair guidance.
                UDYAM turns practical client delivery into an auditable chain of milestones,
                evidence submissions, expert reviewer evaluations, and consent-approved
                portfolio items—supporting UN Sustainable Development Goal 08.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    icon: FileCheck2,
                    title: "Structured Briefs",
                    text: "Clear scope, deliverables, and acceptance criteria from day one.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Expert Verification",
                    text: "Independent reviewers score evidence and guide meaningful revisions.",
                  },
                  {
                    icon: LockKeyhole,
                    title: "Consent Governance",
                    text: "Approved artifacts enter public portfolios only when consent is granted.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#111111]/8 bg-white p-4"
                    >
                      <Icon className="h-5 w-5 text-[#7955D9]" aria-hidden="true" />
                      <h3 className="mt-3 text-sm font-semibold text-[#111111]">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#686873]">{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How UDYAM Works (8-step Central Workflow) */}
      <section id="how-it-works" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
              Central Workflow
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
              How UDYAM turns work into trusted proof
            </h2>
            <p className="mt-3 text-base text-[#686873]">
              Every client brief follows a transparent, eight-stage lifecycle connecting
              learners, operators, and reviewers.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <Card key={item.step} surface="light" interactive className="p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#7955D9]">
                    STEP {item.step}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-[#7955D9]/60" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-semibold text-[#111111]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#686873]">{item.detail}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="border-y border-[#111111]/8 bg-[#F7F6FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
                Platform Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
                Built for real client delivery, not passive browsing
              </h2>
            </div>
            <Link href="/opportunities">
              <Button variant="outline" surface="light">
                Explore Live Directory
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: "8 Integrated Delivery Modules",
                text: "Brief catalogue, team assignment, milestone weights, evidence uploads, reviewer feedback, portfolio consent, opportunity directory, and governance reporting.",
              },
              {
                icon: Users,
                title: "Clear Role Accountability",
                text: "Participants never self-approve work; operators manage plans while independent reviewers evaluate acceptance criteria.",
              },
              {
                icon: Sparkles,
                title: "Ready for Employer Discovery",
                text: "Approved proofs unlock verified apprenticeships, micro-contracts, and placement interviews in the opportunity directory.",
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <Card key={feat.title} surface="light" interactive className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7955D9]/10 text-[#7955D9]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#111111]">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#686873]">{feat.text}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role-Based Platform Explanation */}
      <section id="roles" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
              Five Role Experiences
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
              Dedicated workspaces for every contributor
            </h2>
            <p className="mt-3 text-base text-[#686873]">
              Explore any role workspace directly in this interactive frontend preview.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ROLE_CARDS.map((item) => (
              <Card key={item.role} surface="light" interactive className="flex flex-col justify-between p-6">
                <div>
                  <span className="inline-block rounded-full bg-[#F7F6FA] px-3 py-1 text-xs font-semibold text-[#5C3BB8]">
                    {item.role}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[#686873]">{item.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs font-medium text-[#111111]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#7955D9]" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 border-t border-[#111111]/8 pt-4">
                  <Link href={item.route} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7955D9] hover:text-[#6744C6]">
                    {item.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunity & Brief Previews */}
      <section className="border-y border-[#111111]/8 bg-[#F7F6FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
                Synthetic Sample Directory
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
                Preview Verified Opportunities & Client Briefs
              </h2>
            </div>
            <Link href="/opportunities">
              <Button variant="primary" surface="light">
                View All Opportunities
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredOpportunities.map((opp) => (
              <Card key={opp.id} surface="light" interactive className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#7955D9]/10 px-2.5 py-1 text-xs font-semibold text-[#5C3BB8]">
                      {opp.type}
                    </span>
                    <span className="text-xs text-[#686873]">{opp.workMode}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#111111]">{opp.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[#686873]">{opp.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#686873]">{opp.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {opp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-[#F7F6FA] px-2 py-0.5 text-xs text-[#111111]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#111111]/8 pt-4">
                  <span className="text-xs font-medium text-[#5C3BB8]">{opp.sdgAlignment}</span>
                  <Link
                    href={`/opportunities/${opp.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#7955D9] hover:underline"
                  >
                    Inspect Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {featuredBriefs.map((brief) => (
              <Card key={brief.id} surface="light" className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#7955D9]">
                    {brief.code}
                  </span>
                  <StatusPill status={brief.status} surface="light" />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#111111]">{brief.title}</h3>
                <p className="mt-1 text-xs text-[#686873]">
                  {brief.clientName} · {brief.durationWeeks} weeks
                </p>
                <p className="mt-3 text-sm text-[#686873]">{brief.summary}</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#111111]">
                    {brief.acceptanceCriteria.length} acceptance criteria
                  </span>
                  <Link
                    href={`/opportunities/${brief.id}`}
                    className="font-semibold text-[#7955D9] hover:underline"
                  >
                    View Brief Scope →
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio & Evidence Showcase */}
      <section id="portfolio-showcase" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
              Consent-Approved Evidence
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
              Portfolio Showcase Backed by Reviewer Sign-Off
            </h2>
            <p className="mt-3 text-base text-[#686873]">
              Only submissions that pass acceptance criteria and receive partner consent
              appear in public proof-of-work portfolios.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {publicShowcase.map((item) => (
              <Card key={item.id} surface="light" interactive className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.reviewerBadge}
                  </span>
                  <StatusPill status={item.consentStatus} surface="light" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#111111]">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-[#686873]">
                  {item.clientName} · {item.sector}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#686873]">
                  {item.outcomeSummary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.verifiedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#111111]/10 bg-[#F7F6FA] px-2.5 py-1 text-xs font-medium text-[#111111]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}

            <Card surface="light" className="flex flex-col justify-between bg-[#F7F6FA] p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7955D9] text-white">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#111111]">
                  Why Consent Matters
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#686873]">
                  Client partners may share sensitive operational workflows. UDYAM enforces
                  explicit consent states (`pending_consent`, `granted`, `restricted`) before
                  any approved artifact becomes publicly discoverable.
                </p>
              </div>
              <div className="mt-6">
                <Link href="/participant/portfolio">
                  <Button variant="primary" surface="light">
                    Inspect Portfolio Controls
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#17151E] px-6 py-14 text-white sm:px-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B9A5F5]">
                Start Delivering Outcome-Backed Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to turn verified tasks into your strongest career asset?
              </h2>
              <p className="mt-3 text-base text-zinc-300">
                Join UDYAM as a learner, delivery operator, or domain reviewer.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register">
                <Button variant="primary" surface="dark" size="lg">
                  Register Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" surface="dark" size="lg">
                  Preview Dashboards
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
