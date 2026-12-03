"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, FilePlus2, FolderKanban, ListChecks, Users } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, ProgressBar, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function OperatorDashboardPage() {
  const { briefs, applications, projects, milestones } = useUdyam();

  const openBriefs = briefs.filter((b) => b.status === "open" || b.status === "in_progress").length;
  const pendingApps = applications.filter((a) => a.status === "pending").length;
  const activeProjects = projects.filter((p) => p.status !== "completed").length;
  const submittedMilestones = milestones.filter((m) => m.status === "submitted").length;

  return (
    <DashboardShell
      roleScope="operator"
      pageTitle="Operator Delivery Console"
      pageSubtitle="Scope verified client briefs, assign participant cohorts, and track milestone execution across active engagements."
      headerActions={
        <>
          <Link href="/operator/assignments">
            <Button variant="secondary" surface="dark">
              <Users className="h-4 w-4" />
              Review Applications ({pendingApps})
            </Button>
          </Link>
          <Link href="/operator/briefs">
            <Button variant="primary" surface="dark">
              <FilePlus2 className="h-4 w-4" />
              Manage Briefs
            </Button>
          </Link>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Active & Open Briefs",
            value: openBriefs,
            note: `${briefs.length} total briefs in catalogue`,
            icon: FilePlus2,
          },
          {
            label: "Pending Applications",
            value: pendingApps,
            note: "Awaiting operator triage",
            icon: Users,
          },
          {
            label: "In-Flight Projects",
            value: activeProjects,
            note: `${projects.length} total cohorts`,
            icon: FolderKanban,
          },
          {
            label: "Milestones in Review",
            value: submittedMilestones,
            note: "Queued for reviewer decision",
            icon: ListChecks,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} surface="dark" className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">{stat.label}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7955D9]/20 text-[#B9A5F5]">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-xs text-zinc-400">{stat.note}</p>
            </Card>
          );
        })}
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-12">
        <Card surface="dark" className="p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Project Delivery Health</h2>
            <Link
              href="/operator/plans"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#B9A5F5] hover:text-white"
            >
              Manage milestone plans <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-5 space-y-4">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-xl border border-white/8 bg-[#17151E]/80 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">{proj.title}</p>
                    <p className="text-xs text-zinc-400">
                      {proj.clientName} · {proj.participantIds.length} assigned participant(s)
                    </p>
                  </div>
                  <StatusPill status={proj.status} surface="dark" />
                </div>
                <div className="mt-3">
                  <ProgressBar
                    value={proj.progressPercent}
                    label={`Target completion ${proj.targetCompletionDate}`}
                    surface="dark"
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card surface="dark" className="p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent Applications</h2>
            <Link
              href="/operator/assignments"
              className="text-xs font-medium text-[#B9A5F5] hover:text-white"
            >
              Triage all →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {applications.slice(0, 4).map((app) => {
              const brief = briefs.find((b) => b.id === app.briefId);
              return (
                <div
                  key={app.id}
                  className="rounded-xl border border-white/8 bg-[#17151E]/80 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white">{app.participantName}</p>
                    <StatusPill status={app.status} surface="dark" />
                  </div>
                  <p className="mt-0.5 text-xs text-[#B9A5F5]">
                    {brief?.title ?? "Client Brief"}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs text-zinc-400">
                    {app.motivationNote}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
