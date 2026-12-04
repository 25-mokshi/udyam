"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Clock, Search, Send } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, EmptyState, Modal, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import type { ClientBrief } from "@/types/udyam";

export default function ParticipantBriefsPage() {
  const { briefs, applications, activeUser, applyToBrief } = useUdyam();
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<string>("all");
  const [selectedBrief, setSelectedBrief] = useState<ClientBrief | null>(null);
  const [motivation, setMotivation] = useState("");
  const [feedbackBanner, setFeedbackBanner] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return briefs.filter((b) => {
      const matchesDiff = difficulty === "all" || b.difficulty === difficulty;
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.clientName.toLowerCase().includes(q) ||
        b.skillsRequired.some((s) => s.toLowerCase().includes(q));
      return matchesDiff && matchesQuery && b.status !== "archived" && b.status !== "draft";
    });
  }, [briefs, difficulty, query]);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBrief) return;
    if (motivation.trim().length < 20) {
      setFeedbackBanner({
        ok: false,
        text: "Please write at least 20 characters explaining how your skills fit this brief.",
      });
      return;
    }
    const res = applyToBrief(selectedBrief.id, motivation);
    setFeedbackBanner({ ok: res.ok, text: res.message });
    if (res.ok) {
      setMotivation("");
    }
  };

  return (
    <DashboardShell
      roleScope="participant"
      pageTitle="Discover Client Briefs"
      pageSubtitle="Inspect verified client scopes, deliverables, and acceptance criteria before applying."
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search briefs, partners, skills..."
            aria-label="Search client briefs"
            className="w-full rounded-xl border border-[#B9A5F5]/15 bg-[#272331] py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-zinc-400 focus:border-[#7955D9] focus:outline-none"
          />
        </div>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          aria-label="Filter by difficulty"
          className="rounded-xl border border-[#B9A5F5]/15 bg-[#272331] px-3.5 py-2.5 text-sm text-white focus:border-[#7955D9] focus:outline-none"
        >
          <option value="all">All Complexity Levels</option>
          <option value="foundational">Foundational</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          surface="dark"
          title="No briefs match your filters"
          description="Adjust your search keyword or complexity filter to view available briefs."
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((brief) => {
            const hasApplied = applications.some(
              (a) => a.briefId === brief.id && a.participantId === activeUser.id
            );
            return (
              <Card key={brief.id} surface="dark" interactive className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#B9A5F5]">
                      {brief.code} · {brief.categoryTag}
                    </span>
                    <StatusPill status={brief.status} surface="dark" />
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-white">{brief.title}</h2>
                  <p className="mt-1 text-xs text-zinc-400">
                    {brief.clientName} · {brief.sector}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{brief.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {brief.skillsRequired.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-[#17151E] px-2.5 py-1 text-xs text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-4 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#B9A5F5]" />
                      {brief.durationWeeks} weeks
                    </span>
                    <span>
                      {brief.spotsFilled}/{brief.spotsTotal} assigned
                    </span>
                  </div>
                  <Button
                    variant={hasApplied ? "secondary" : "primary"}
                    surface="dark"
                    size="sm"
                    onClick={() => {
                      setSelectedBrief(brief);
                      setFeedbackBanner(null);
                    }}
                  >
                    {hasApplied ? "View Criteria (Applied)" : "Inspect & Apply"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(selectedBrief)}
        onClose={() => setSelectedBrief(null)}
        title={selectedBrief?.title ?? ""}
        description={
          selectedBrief
            ? `${selectedBrief.code} · ${selectedBrief.clientName} · ${selectedBrief.stipendOrCredit}`
            : undefined
        }
        surface="dark"
      >
        {selectedBrief ? (
          <div className="space-y-5">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B9A5F5]">
                Scope & Deliverables
              </h3>
              <p className="mt-2 text-sm text-zinc-300">{selectedBrief.scope}</p>
              <ul className="mt-3 space-y-1.5">
                {selectedBrief.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-xs text-zinc-200">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#B9A5F5]" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B9A5F5]">
                Reviewer Acceptance Criteria
              </h3>
              <div className="mt-2 space-y-2">
                {selectedBrief.acceptanceCriteria.map((ac) => (
                  <div
                    key={ac.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#17151E] px-3.5 py-2 text-xs"
                  >
                    <span className="text-zinc-200">{ac.label}</span>
                    <span className="shrink-0 text-[#B9A5F5]">
                      {ac.required ? "Required" : "Optional"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {feedbackBanner ? (
              <div
                role="status"
                className={`rounded-xl border px-4 py-3 text-xs ${
                  feedbackBanner.ok
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
                    : "border-rose-500/40 bg-rose-500/15 text-rose-200"
                }`}
              >
                {feedbackBanner.text}
              </div>
            ) : null}

            <form onSubmit={handleApply} className="space-y-3 border-t border-white/10 pt-4">
              <label htmlFor="brief-motivation" className="block text-xs font-semibold text-white">
                Application Pitch / Relevant Proof Approach
              </label>
              <textarea
                id="brief-motivation"
                rows={3}
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                placeholder="Explain how you will satisfy the acceptance criteria above..."
                className="w-full rounded-xl border border-white/15 bg-[#17151E] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#7955D9] focus:outline-none"
              />
              <div className="flex justify-end gap-2">
                <Button variant="outline" surface="dark" onClick={() => setSelectedBrief(null)}>
                  Close
                </Button>
                <Button type="submit" variant="primary" surface="dark">
                  <Send className="h-4 w-4" />
                  Submit Application
                </Button>
              </div>
            </form>
          </div>
        ) : null}
      </Modal>
    </DashboardShell>
  );
}
