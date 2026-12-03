"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, Clock, History } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function ReviewerDashboardPage() {
  const { evidence, reviews, settings, briefs } = useUdyam();

  const pendingQueue = evidence.filter((e) => e.status === "pending_review");
  const approvedCount = reviews.filter((r) => r.decision === "approved").length;
  const approvalRate =
    reviews.length > 0 ? Math.round((approvedCount / reviews.length) * 100) : 100;

  return (
    <DashboardShell
      roleScope="reviewer"
      pageTitle="Reviewer Quality Console"
      pageSubtitle="Evaluate participant evidence against acceptance criteria, provide constructive feedback, and verify portfolio readiness."
      headerActions={
        <Link href="/reviewer/queue">
          <Button variant="primary" surface="dark">
            <ClipboardCheck className="h-4 w-4" />
            Open Review Queue ({pendingQueue.length})
          </Button>
        </Link>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Pending Submissions",
            value: pendingQueue.length,
            note: "Awaiting criteria verification",
            icon: ClipboardCheck,
          },
          {
            label: "Reviews Completed",
            value: reviews.length,
            note: "Recorded with full audit trail",
            icon: History,
          },
          {
            label: "Approval Rate",
            value: `${approvalRate}%`,
            note: "Submissions passing all mandatory criteria",
            icon: CheckCircle2,
          },
          {
            label: "Review SLA Target",
            value: `${settings.reviewSlaHours}h`,
            note: "Configured platform turnaround",
            icon: Clock,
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
            <h2 className="text-lg font-semibold text-white">Awaiting Your Evaluation</h2>
            <Link
              href="/reviewer/queue"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#B9A5F5] hover:text-white"
            >
              Inspect queue <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {pendingQueue.length === 0 ? (
              <p className="rounded-xl border border-white/8 bg-[#17151E]/60 p-6 text-center text-sm text-zinc-400">
                All submitted evidence has been reviewed.
              </p>
            ) : (
              pendingQueue.map((item) => {
                const brief = briefs.find((b) => b.id === item.briefId);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-white/8 bg-[#17151E]/85 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <StatusPill status={item.status} surface="dark" />
                        <span className="font-mono text-xs text-[#B9A5F5]">{brief?.code}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-white">{item.title}</p>
                      <p className="text-xs text-zinc-400">
                        Submitted by {item.participantName} · {item.urlOrFileName}
                      </p>
                    </div>
                    <Link href="/reviewer/queue">
                      <Button variant="primary" surface="dark" size="sm">
                        Evaluate
                      </Button>
                    </Link>
                  </div>
                );
              })
            )}
          </div>
        </Card>

        <Card surface="dark" className="p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent Decisions</h2>
            <Link
              href="/reviewer/history"
              className="text-xs font-medium text-[#B9A5F5] hover:text-white"
            >
              Full history →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {reviews.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl border border-white/8 bg-[#17151E]/85 p-3.5"
              >
                <div className="flex items-center justify-between">
                  <StatusPill status={rev.decision} surface="dark" />
                  <span className="font-mono text-xs text-[#B9A5F5]">{rev.score}/100</span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs text-zinc-300">{rev.strengths}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
