"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquareText, RotateCcw } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, EmptyState, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function ParticipantFeedbackPage() {
  const { reviews, evidence, briefs, projects } = useUdyam();

  return (
    <DashboardShell
      roleScope="participant"
      pageTitle="Reviewer Feedback"
      pageSubtitle="Inspect evaluation scores, criteria sign-offs, strengths, and requested revisions from domain reviewers."
    >
      {reviews.length === 0 ? (
        <EmptyState
          surface="dark"
          title="No reviewer evaluations yet"
          description="Submit milestone evidence from your assigned projects to receive structured reviewer feedback."
          action={
            <Link href="/participant/projects">
              <Button variant="primary" surface="dark">
                Go to My Projects
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => {
            const ev = evidence.find((e) => e.id === rev.evidenceId);
            const proj = projects.find((p) => p.id === rev.projectId);
            const brief = proj ? briefs.find((b) => b.id === proj.briefId) : undefined;
            return (
              <Card key={rev.id} surface="dark" className="p-6">
                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <StatusPill status={rev.decision} surface="dark" />
                      <span className="font-mono text-xs text-[#B9A5F5]">
                        Score: {rev.score}/100
                      </span>
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-white">
                      {ev?.title ?? "Submitted Evidence"}
                    </h2>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Reviewed by {rev.reviewerName} · {new Date(rev.createdAt).toLocaleDateString()}
                      {proj ? ` · ${proj.title}` : ""}
                    </p>
                  </div>

                  {rev.decision === "revision_requested" ? (
                    <Link href="/participant/projects">
                      <Button variant="primary" surface="dark" size="sm">
                        <RotateCcw className="h-3.5 w-3.5" />
                        Submit Revised Evidence
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/participant/portfolio">
                      <Button variant="secondary" surface="dark" size="sm">
                        Check Portfolio Status
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  )}
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-white/8 bg-[#17151E]/80 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified Strengths
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-200">{rev.strengths}</p>
                  </div>

                  <div className="rounded-xl border border-white/8 bg-[#17151E]/80 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#B9A5F5]">
                      <MessageSquareText className="h-3.5 w-3.5" />
                      Guidance & Next Steps
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                      {rev.improvements || "No additional revisions requested."}
                    </p>
                  </div>
                </div>

                {brief ? (
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-zinc-400">
                      Criteria Verified ({rev.criteriaMetIds.length} /{" "}
                      {brief.acceptanceCriteria.length})
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {brief.acceptanceCriteria.map((ac) => {
                        const met = rev.criteriaMetIds.includes(ac.id);
                        return (
                          <span
                            key={ac.id}
                            className={`rounded-lg border px-2.5 py-1 text-xs ${
                              met
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                                : "border-white/10 bg-[#17151E] text-zinc-400"
                            }`}
                          >
                            {met ? "✓ " : "○ "}
                            {ac.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </Card>
            );
          })}
        </div>
      )}
    </DashboardShell>
  );
}
