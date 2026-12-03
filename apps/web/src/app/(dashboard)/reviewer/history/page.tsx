"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, EmptyState, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function ReviewerHistoryPage() {
  const { reviews, evidence } = useUdyam();
  const [filter, setFilter] = useState<"all" | "approved" | "revision_requested">("all");

  const filtered = reviews.filter((r) => filter === "all" || r.decision === filter);

  return (
    <DashboardShell
      roleScope="reviewer"
      pageTitle="Review History"
      pageSubtitle="Complete audit trail of past evidence evaluations, scores, and portfolio approvals."
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {(
          [
            { key: "all", label: `All (${reviews.length})` },
            {
              key: "approved",
              label: `Approved (${reviews.filter((r) => r.decision === "approved").length})`,
            },
            {
              key: "revision_requested",
              label: `Revision Requested (${
                reviews.filter((r) => r.decision === "revision_requested").length
              })`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              filter === tab.key
                ? "bg-[#7955D9] text-white"
                : "border border-[#B9A5F5]/15 bg-[#272331] text-zinc-300 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          surface="dark"
          title="No matching review records"
          description="Switch filter tabs or evaluate submissions in the Review Queue."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((rev) => {
            const ev = evidence.find((e) => e.id === rev.evidenceId);
            return (
              <Card key={rev.id} surface="dark" className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <StatusPill status={rev.decision} surface="dark" />
                    <span className="font-mono text-xs text-[#B9A5F5]">
                      Score {rev.score}/100
                    </span>
                  </div>
                  <span className="text-xs text-zinc-400">
                    {new Date(rev.createdAt).toLocaleString()}
                  </span>
                </div>
                <h2 className="mt-2.5 text-lg font-bold text-white">
                  {ev?.title ?? rev.evidenceId}
                </h2>
                <p className="mt-1 text-xs text-zinc-400">
                  Participant: {ev?.participantName ?? "—"} · Reviewer: {rev.reviewerName}
                </p>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl bg-[#17151E] p-3 text-xs text-zinc-300">
                    <strong className="text-emerald-300">Strengths: </strong>
                    {rev.strengths}
                  </div>
                  <div className="rounded-xl bg-[#17151E] p-3 text-xs text-zinc-300">
                    <strong className="text-[#B9A5F5]">Notes / Revisions: </strong>
                    {rev.improvements}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </DashboardShell>
  );
}
