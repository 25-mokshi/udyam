"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FolderKanban,
  Layers,
  Lock,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Button, Card, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

const SIMPLE_STEPS = [
  {
    step: "01",
    icon: Compass,
    title: "Pick a Brief",
    text: "Choose a real project that fits your skills.",
  },
  {
    step: "02",
    icon: Layers,
    title: "Hit Milestones",
    text: "Build deliverables and upload your work.",
  },
  {
    step: "03",
    icon: BadgeCheck,
    title: "Get Reviewed",
    text: "Receive clear scores and expert tips.",
  },
  {
    step: "04",
    icon: Award,
    title: "Share Proof",
    text: "Publish approved work with consent.",
  },
];

const WORKSPACE_ROLES = [
  {
    icon: Rocket,
    role: "Participant",
    tagline: "Deliver briefs, submit proof & grow your portfolio.",
    route: "/participant",
  },
  {
    icon: FolderKanban,
    role: "Operator",
    tagline: "Create briefs, match teams & plan milestones.",
    route: "/operator",
  },
  {
    icon: ClipboardCheck,
    role: "Reviewer",
    tagline: "Check criteria, score work & guide revisions.",
    route: "/reviewer",
  },
  {
    icon: Users,
    role: "Administrator",
    tagline: "Manage roles, consent rules & platform health.",
    route: "/admin",
  },
];

const HERO_METRICS = [
  { label: "Client Briefs", pct: 84, stat: "12 Active · 94% On-Time", color: "bg-[#7955D9]" },
  { label: "Milestones", pct: 91, stat: "28 Done · 4 In Review", color: "bg-[#5C3BB8]" },
  { label: "Portfolio Proofs", pct: 72, stat: "19 Verified · Consent Ready", color: "bg-[#17151E]" },
];

export default function LandingPage() {
  const { opportunities, portfolio } = useUdyam();
  const featuredOpportunities = opportunities.slice(0, 3);
  const publicShowcase = portfolio.filter((p) => p.isPubliclyVisible);

  return (
    <div className="bg-white text-[#111111]">
      {/* Hero Section — Centered, Atmospheric, Visual-First */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F7F6FA] to-[#E6DFFA] pt-14 pb-0 sm:pt-20">
        {/* Soft ambient horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(121,85,217,0.22),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#111111]/10 bg-white/90 px-4 py-1.5 text-xs font-medium text-[#111111] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#7955D9]" aria-hidden="true" />
            <span>Skills to Verified Proof</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-[#111111] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.12]">
            Your Skills Deserve{" "}
            <span className="font-serif font-normal italic text-[#7955D9]">
              Real Proof,
            </span>
            <br className="hidden sm:inline" /> Not Just Certificates
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#686873] sm:text-lg">
            Pick a client brief, deliver milestones, get expert feedback, and share a
            portfolio backed by real outcomes.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/register">
              <Button
                variant="primary"
                surface="light"
                size="lg"
                className="rounded-xl bg-[#7955D9] px-6 py-3 text-sm font-semibold shadow-md hover:bg-[#6744C6]"
              >
                Start Building Proof
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/opportunities">
              <Button
                variant="outline"
                surface="light"
                size="lg"
                className="rounded-xl border-[#111111]/10 bg-white/95 px-6 py-3 text-sm font-semibold text-[#111111] shadow-xs hover:bg-white"
              >
                Explore Briefs
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Centerpiece Mockup (Phone Bezel + Floating Progress & Donut Cards) */}
          <div className="relative mx-auto mt-14 max-w-5xl pt-4">
            <div className="relative flex flex-col items-center justify-center gap-5 lg:block lg:h-[360px]">
              {/* Left Floating Progress Card */}
              <div className="z-20 w-full max-w-xs rounded-2xl border border-[#111111]/8 bg-white/95 p-5 text-left shadow-[0_20px_50px_rgba(23,21,30,0.12)] backdrop-blur-sm lg:absolute lg:bottom-8 lg:left-2">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111]">
                    <TrendingUp className="h-3.5 w-3.5 text-[#7955D9]" />
                    Delivery Pulse
                  </span>
                  <span className="rounded-full bg-[#F7F6FA] px-2 py-0.5 text-[10px] font-medium text-[#7955D9]">
                    Sample View
                  </span>
                </div>
                <div className="space-y-3.5">
                  {HERO_METRICS.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#111111]">{item.label}</span>
                        <span className="font-mono text-[11px] text-[#686873]">{item.pct}%</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F7F6FA]">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[10px] text-[#686873]">{item.stat}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Center Sleek Device Frame */}
              <div className="relative z-10 mx-auto w-full max-w-[330px] rounded-t-[2.6rem] border-[7px] border-b-0 border-[#17151E] bg-[#17151E] p-2.5 pb-0 shadow-2xl lg:h-[355px]">
                {/* Dynamic Island Notch */}
                <div className="mx-auto mb-2.5 h-4 w-24 rounded-full bg-black" />
                <div className="relative flex h-[280px] flex-col justify-between overflow-hidden rounded-t-[1.85rem] bg-gradient-to-b from-[#272331] via-[#3A2E5C] to-[#7955D9] p-5 text-left text-white lg:h-[315px]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#B9A5F5]">
                      <Zap className="h-3 w-3" />
                      Active Brief
                    </span>
                    <span className="font-mono text-[11px] text-white/75">UDY-014</span>
                  </div>

                  {/* Clean Stylized Visual Accent Inside Phone */}
                  <div className="my-auto py-3">
                    <p className="text-xs text-[#B9A5F5]">Artisan Wage Ledger</p>
                    <p className="mt-1 text-lg font-bold leading-snug text-white">
                      Milestone 2 Ready for Review
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-white/85">
                      <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                      <span>3 / 3 Criteria Checked</span>
                    </div>
                  </div>

                  {/* Floating Mini Badge Inside Phone Bottom */}
                  <div className="rounded-xl border border-white/15 bg-white/95 p-3 text-[#111111] shadow-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#686873]">
                        Reviewer Score
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        <ShieldCheck className="h-3 w-3" />
                        Verified
                      </span>
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-[#111111]">96/100</span>
                      <span className="text-[11px] font-medium text-[#7955D9]">
                        Consent Ready
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Floating Donut Card */}
              <div className="z-20 w-full max-w-xs rounded-2xl border border-[#111111]/8 bg-white/95 p-5 text-left shadow-[0_20px_50px_rgba(23,21,30,0.12)] backdrop-blur-sm lg:absolute lg:bottom-8 lg:right-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#111111]">Proof Mix</p>
                    <p className="text-[10px] text-[#686873]">Verified Outcomes</p>
                  </div>
                  <span className="rounded-lg border border-[#111111]/10 bg-[#F7F6FA] px-2 py-1 text-[10px] font-medium text-[#111111]">
                    All Skills
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  {/* Crisp SVG Donut Chart */}
                  <svg width="96" height="96" viewBox="0 0 100 100" aria-hidden="true" className="shrink-0">
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#EFEBFB"
                      strokeWidth="18"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#17151E"
                      strokeWidth="18"
                      strokeDasharray="124 226"
                      strokeDashoffset="0"
                      transform="rotate(-90 50 50)"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#7955D9"
                      strokeWidth="18"
                      strokeDasharray="57 226"
                      strokeDashoffset="-124"
                      transform="rotate(-90 50 50)"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#B9A5F5"
                      strokeWidth="18"
                      strokeDasharray="45 226"
                      strokeDashoffset="-181"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#17151E]" />
                      <span className="font-semibold text-[#111111]">55%</span>
                      <span className="text-[#686873]">UI Builds</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#7955D9]" />
                      <span className="font-semibold text-[#111111]">25%</span>
                      <span className="text-[#686873]">TypeScript</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#B9A5F5]" />
                      <span className="font-semibold text-[#111111]">20%</span>
                      <span className="text-[#686873]">UX Audits</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — Clean 4-Step Icon Strip */}
      <section id="how-it-works" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
              Simple Workflow
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
              From skill to verified proof in 4 steps
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SIMPLE_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.step} surface="light" interactive className="p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F6FA] text-[#7955D9]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-mono text-[11px] font-semibold text-[#7955D9]">
                    STEP {item.step}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#111111]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#686873]">{item.text}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workspaces — Friendly Role Cards */}
      <section id="roles" className="border-y border-[#111111]/6 bg-[#F7F6FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
                Role Workspaces
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
                One friendly home for every role
              </h2>
            </div>
            <Link href="/login">
              <Button variant="outline" surface="light" size="sm" className="rounded-xl">
                Switch Roles Anytime
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKSPACE_ROLES.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.role} surface="light" interactive className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7955D9]/10 text-[#7955D9]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#111111]">{item.role}</h3>
                    <p className="mt-1.5 text-sm text-[#686873]">{item.tagline}</p>
                  </div>
                  <div className="mt-5 pt-3">
                    <Link
                      href={item.route}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#7955D9] hover:text-[#6744C6]"
                    >
                      Open Workspace
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Opportunities Preview — Clean & Scannable */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
                Opportunity Directory
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
                Unlock real roles with verified work
              </h2>
            </div>
            <Link href="/opportunities">
              <Button variant="primary" surface="light" className="rounded-xl">
                View All Opportunities
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredOpportunities.map((opp) => (
              <Card key={opp.id} surface="light" interactive className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7955D9]/10 px-3 py-1 text-xs font-semibold text-[#5C3BB8]">
                      <Briefcase className="h-3 w-3" />
                      {opp.type}
                    </span>
                    <span className="text-xs font-medium text-[#686873]">{opp.workMode}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#111111]">{opp.title}</h3>
                  <p className="mt-1 text-xs text-[#686873]">{opp.organization}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {opp.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-[#F7F6FA] px-2.5 py-1 text-xs font-medium text-[#111111]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#111111]/8 pt-4">
                  <span className="text-xs font-medium text-[#686873]">
                    {opp.requiredProofCount} proof required
                  </span>
                  <Link
                    href={`/opportunities/${opp.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#7955D9] hover:underline"
                  >
                    View <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Proof Showcase */}
      <section id="portfolio-showcase" className="border-t border-[#111111]/6 bg-[#F7F6FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
              Proof Showcase
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
              Consent-approved work you can stand behind
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {publicShowcase.map((item) => (
              <Card key={item.id} surface="light" interactive className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {item.reviewerBadge}
                  </span>
                  <StatusPill status={item.consentStatus} surface="light" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#111111]">{item.title}</h3>
                <p className="mt-1 text-xs text-[#686873]">{item.clientName}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.verifiedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-[#F7F6FA] px-2.5 py-1 text-xs font-medium text-[#111111]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}

            <Card surface="light" className="flex flex-col justify-between bg-white p-6">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7955D9] text-white">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#111111]">
                  You stay in control of visibility
                </h3>
                <p className="mt-2 text-sm text-[#686873]">
                  Only reviewer-approved work with partner consent goes public.
                </p>
              </div>
              <div className="mt-6">
                <Link href="/participant/portfolio">
                  <Button variant="primary" surface="light" size="sm" className="rounded-xl">
                    Open Portfolio Controls
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Final Minimal CTA */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-[#17151E] px-8 py-12 text-white sm:flex-row sm:items-center sm:px-12">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to build proof that speaks for itself?
            </h2>
            <p className="mt-2 text-sm text-zinc-300">
              Jump in as a participant, operator, or reviewer in seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/register">
              <Button variant="primary" surface="dark" size="lg" className="rounded-xl">
                Get Started
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" surface="dark" size="lg" className="rounded-xl">
                Try Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
