"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, FileText, RotateCcw } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, EmptyState, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import type { ReviewDecision } from "@/types/udyam";

export default function ReviewerQueuePage() {
  const { evidence, briefs, projects, milestones, submitReviewDecision } = useUdyam();

  const pendingItems = useMemo(
    () => evidence.filter((e) => e.status === "pending_review"),
    [evidence]
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeEvidence =
    pendingItems.find((e) => e.id === selectedId) ?? pendingItems[0] ?? null;

  const activeBrief = activeEvidence
    ? briefs.find((b) => b.id === activeEvidence.briefId)
    : undefined;
  const activeProject = activeEvidence
    ? projects.find((p) => p.id === activeEvidence.projectId)
    : undefined;
  const activeMilestone = activeEvidence
    ? milestones.find((m) => m.id === activeEvidence.milestoneId)
    : undefined;

  const [criteriaMetIds, setCriteriaMetIds] = useState<string[]>([]);
  const [score, setScore] = useState(90);
  const [strengths, setStrengths] = useState("");
  const [improvements, setImprovements] = useState("");
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSelectEvidence = (id: string) => {
    setSelectedId(id);
    const target = evidence.find((e) => e.id === id);
    setCriteriaMetIds(target?.checkedCriteriaIds ?? []);
    setNotice(null);
  };

  const effectiveCriteriaIds =
    criteriaMetIds.length > 0
      ? criteriaMetIds
      : activeEvidence?.checkedCriteriaIds ?? [];

  const handleDecision = (decision: ReviewDecision) => {
    if (!activeEvidence) return;
    if (strengths.trim().length < 10) {
      setNotice({
        ok: false,
        text: "Please enter constructive evaluation notes (at least 10 characters).",
      });
      return;
    }
    if (decision === "revision_requested" && improvements.trim().length < 10) {
      setNotice({
        ok: false,
        text: "When requesting a revision, specify actionable improvements (10+ chars).",
      });
      return;
    }

    const res = submitReviewDecision({
      evidenceId: activeEvidence.id,
      decision,
      score,
      strengths,
      improvements:
        improvements ||
        "Approved for portfolio progression pending partner consent.",
      criteriaMetIds: effectiveCriteriaIds,
    });
    setNotice({ ok: res.ok, text: res.message });
    if (res.ok) {
      setStrengths("");
      setImprovements("");
      setSelectedId(null);
    }
  };

  return (
    <DashboardShell
      roleScope="reviewer"
      pageTitle="Evidence Review Queue"
      pageSubtitle="Inspect submitted artifacts against brief acceptance criteria and approve or request revisions."
    >
      {notice ? (
        <div
          role="status"
          className={`mb-5 rounded-xl border px-4 py-3 text-sm ${
            notice.ok
              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
              : "border-rose-500/40 bg-rose-500/15 text-rose-200"
          }`}
        >
          {notice.text}
        </div>
      ) : null}

      {pendingItems.length === 0 ? (
        <EmptyState
          surface="dark"
          title="Review queue is clear"
          description="No evidence submissions are currently waiting for evaluation. Check Review History or wait for participant submissions."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Queue Selector */}
          <div className="space-y-3 lg:col-span-4">
            {pendingItems.map((item) => {
              const isSelected = activeEvidence?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectEvidence(item.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#7955D9] bg-[#272331]"
                      : "border-[#B9A5F5]/12 bg-[#272331]/60 hover:border-[#B9A5F5]/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <StatusPill status={item.status} surface="dark" />
                    <span className="text-[11px] text-zinc-400">
                      {new Date(item.submittedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-xs text-[#B9A5F5]">{item.participantName}</p>
                </button>
              );
            })}
          </div>

          {/* Right Inspection Panel */}
          {activeEvidence ? (
            <Card surface="dark" className="p-6 lg:col-span-8">
              <div className="border-b border-white/10 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#B9A5F5]">
                    {activeBrief?.code} · {activeProject?.title}
                  </span>
                  <StatusPill status={activeEvidence.status} surface="dark" />
                </div>
                <h2 className="mt-2 text-2xl font-bold text-white">{activeEvidence.title}</h2>
                <p className="mt-1 text-xs text-zinc-400">
                  Submitted by {activeEvidence.participantName}
                  {activeMilestone ? ` · Milestone ${activeMilestone.order}: ${activeMilestone.title}` : ""}
                </p>
              </div>

              <div className="mt-5 space-y-5">
                <div className="rounded-xl border border-white/10 bg-[#17151E] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Submitted Artifact & Summary
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    {activeEvidence.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#272331] px-3 py-1.5 font-mono text-xs text-[#B9A5F5]">
                      <FileText className="h-3.5 w-3.5" />
                      {activeEvidence.urlOrFileName}
                      {activeEvidence.fileSizeLabel ? ` (${activeEvidence.fileSizeLabel})` : ""}
                    </span>
                    {activeEvidence.urlOrFileName.startsWith("http") ? (
                      <a
                        href={activeEvidence.urlOrFileName}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#B9A5F5] hover:underline"
                      >
                        Open External Link <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>

                {activeBrief ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A5F5]">
                      Inspect Acceptance Criteria
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {activeBrief.acceptanceCriteria.map((ac) => {
                        const checked = effectiveCriteriaIds.includes(ac.id);
                        return (
                          <label
                            key={ac.id}
                            className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-white/10 bg-[#17151E] p-3 text-xs"
                          >
                            <span className="flex items-start gap-2.5 text-zinc-200">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  setCriteriaMetIds((prev) => {
                                    const base =
                                      prev.length > 0 ? prev : effectiveCriteriaIds;
                                    return base.includes(ac.id)
                                      ? base.filter((x) => x !== ac.id)
                                      : [...base, ac.id];
                                  })
                                }
                                className="mt-0.5 accent-[#7955D9]"
                              />
                              {ac.label}
                            </span>
                            <span className="shrink-0 text-[#B9A5F5]">
                              {ac.required ? "Required" : "Optional"}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="rev-score"
                      className="block text-xs font-semibold text-zinc-200"
                    >
                      Quality Score (0–100)
                    </label>
                    <input
                      id="rev-score"
                      type="number"
                      min={0}
                      max={100}
                      value={score}
                      onChange={(e) => setScore(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rev-strengths"
                      className="block text-xs font-semibold text-zinc-200"
                    >
                      Verified Strengths & Evidence Assessment
                    </label>
                    <input
                      id="rev-strengths"
                      type="text"
                      value={strengths}
                      onChange={(e) => setStrengths(e.target.value)}
                      placeholder="What criteria were met well in this submission?"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rev-improvements"
                    className="block text-xs font-semibold text-zinc-200"
                  >
                    Revision Guidance / Next-Milestone Notes
                  </label>
                  <textarea
                    id="rev-improvements"
                    rows={3}
                    value={improvements}
                    onChange={(e) => setImprovements(e.target.value)}
                    placeholder="Provide concrete guidance if requesting revisions, or handoff notes if approving..."
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#17151E] px-3.5 py-2.5 text-sm text-white focus:border-[#7955D9] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 pt-4">
                  <Button
                    variant="outline"
                    surface="dark"
                    onClick={() => handleDecision("revision_requested")}
                  >
                    <RotateCcw className="h-4 w-4 text-rose-300" />
                    Request Revision
                  </Button>
                  <Button
                    variant="primary"
                    surface="dark"
                    onClick={() => handleDecision("approved")}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Approve for Portfolio
                  </Button>
                </div>
              </div>
            </Card>
          ) : null}
        </div>
      )}
    </DashboardShell>
  );
}
