"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  FolderGit2,
  MessageSquareText,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, ProgressBar, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function ParticipantDashboardPage() {
  const {
    activeUser,
    projects,
    milestones,
    reviews,
    portfolio,
    briefs,
    opportunities,
  } = useUdyam();

  const myProjects = projects.filter(
    (p) => p.participantIds.includes(activeUser.id) || activeUser.role !== "participant"
  );
  const displayProjects = myProjects.length > 0 ? myProjects : projects;
  const myMilestones = milestones.filter((m) =>
    displayProjects.some((p) => p.id === m.projectId)
  );
  const approvedMilestones = myMilestones.filter((m) => m.status === "approved").length;
  const pendingConsentCount = portfolio.filter(
    (p) => p.consentStatus === "pending_consent"
  ).length;
  const approvedProofCount = portfolio.length;

  return (
    <DashboardShell
      roleScope="participant"
      pageTitle={`Welcome back, ${activeUser.name.split(" ")[0]}`}
      pageSubtitle="Track your assigned client deliverables, submit milestone evidence, and curate consent-approved portfolio proof."
      headerActions={
        <>
          <Link href="/participant/briefs">
            <Button variant="secondary" surface="dark">
              <Compass className="h-4 w-4" />
              Discover Briefs
            </Button>
          </Link>
          <Link href="/participant/projects">
            <Button variant="primary" surface="dark">
              <FolderGit2 className="h-4 w-4" />
              Submit Evidence
            </Button>
          </Link>
        </>
      }
    >
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Assigned Projects",
            value: displayProjects.length,
            note: `${briefs.filter((b) => b.status === "open").length} open briefs available`,
            icon: FolderGit2,
          },
          {
            label: "Approved Milestones",
            value: `${approvedMilestones}/${myMilestones.length}`,
            note: "Verified by expert reviewers",
            icon: CheckCircle2,
          },
          {
            label: "Portfolio Proofs",
            value: approvedProofCount,
            note:
              pendingConsentCount > 0
                ? `${pendingConsentCount} awaiting consent toggle`
                : "All portfolio items consented",
            icon: Award,
          },
          {
            label: "Unlocked Opportunities",
            value: opportunities.filter((o) => approvedProofCount >= o.requiredProofCount).length,
            note: `Out of ${opportunities.length} verified partners`,
            icon: Compass,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} surface="dark" className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">{stat.label}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7955D9]/20 text-[#B9A5F5]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-xs text-zinc-400">{stat.note}</p>
            </Card>
          );
        })}
      </div>

      {/* Main Two-Column Grid */}
      <div className="mt-7 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Card surface="dark" className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Active Delivery Projects</h2>
              <Link
                href="/participant/projects"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#B9A5F5] hover:text-white"
              >
                Manage milestones <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 space-y-4">
              {displayProjects.map((project) => {
                const projectMilestones = milestones.filter(
                  (m) => m.projectId === project.id
                );
                return (
                  <div
                    key={project.id}
                    className="rounded-xl border border-white/8 bg-[#17151E]/80 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-white">{project.title}</p>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          {project.clientName} · Target {project.targetCompletionDate}
                        </p>
                      </div>
                      <StatusPill status={project.status} surface="dark" />
                    </div>
                    <div className="mt-4">
                      <ProgressBar
                        value={project.progressPercent}
                        label={`${projectMilestones.length} structured milestones`}
                        surface="dark"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card surface="dark" className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Upcoming Milestones</h2>
              <Link
                href="/participant/projects"
                className="text-xs font-medium text-[#B9A5F5] hover:text-white"
              >
                Open tracker →
              </Link>
            </div>
            <div className="mt-4 divide-y divide-white/8">
              {myMilestones.slice(0, 4).map((ms) => (
                <div
                  key={ms.id}
                  className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-medium text-white">
                      M{ms.order}: {ms.title}
                    </p>
                    <p className="mt-0.5 flex items-center gap-2 text-xs text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-[#B9A5F5]" aria-hidden="true" />
                      Due {ms.dueDate} · Weight {ms.weightPercent}%
                    </p>
                  </div>
                  <StatusPill status={ms.status} surface="dark" />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column: Feedback & Portfolio */}
        <div className="space-y-6 lg:col-span-4">
          <Card surface="dark" className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">Recent Reviewer Feedback</h2>
              <MessageSquareText className="h-4 w-4 text-[#B9A5F5]" aria-hidden="true" />
            </div>
            <div className="mt-4 space-y-3">
              {reviews.slice(0, 2).map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-white/8 bg-[#17151E]/80 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#B9A5F5]">
                      {rev.reviewerName}
                    </span>
                    <span className="font-mono text-xs text-emerald-300">{rev.score}/100</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">{rev.strengths}</p>
                </div>
              ))}
            </div>
            <Link href="/participant/feedback" className="mt-4 block">
              <Button variant="secondary" surface="dark" size="sm" className="w-full">
                View All Feedback
              </Button>
            </Link>
          </Card>

          <Card surface="dark" className="p-6">
            <h2 className="text-base font-semibold text-white">Portfolio Readiness</h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300">
              Approved milestone evidence can be published to your UDYAM portfolio once
              client & reviewer consent is confirmed.
            </p>
            <div className="mt-4 space-y-2.5">
              {portfolio.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-[#17151E]/80 px-3 py-2.5"
                >
                  <span className="truncate text-xs font-medium text-white">{item.title}</span>
                  <StatusPill status={item.consentStatus} surface="dark" />
                </div>
              ))}
            </div>
            <Link href="/participant/portfolio" className="mt-4 block">
              <Button variant="primary" surface="dark" size="sm" className="w-full">
                Manage Consent & Portfolio
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
