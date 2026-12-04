"use client";

import React, { useState } from "react";
import { PlusCircle } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, Modal, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import type { BriefDifficulty, BriefStatus } from "@/types/udyam";

export default function OperatorBriefsPage() {
  const { briefs, createBrief, updateBriefStatus } = useUdyam();
  const [createOpen, setCreateOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [sector, setSector] = useState("Rural Enterprise & Livelihoods");
  const [categoryTag, setCategoryTag] = useState("Web App · Operations");
  const [summary, setSummary] = useState("");
  const [scope, setScope] = useState("");
  const [difficulty, setDifficulty] = useState<BriefDifficulty>("intermediate");
  const [durationWeeks, setDurationWeeks] = useState(5);
  const [skillsText, setSkillsText] = useState("TypeScript, React, Accessibility");
  const [deliverablesText, setDeliverablesText] = useState(
    "Responsive workflow prototype\nVerification checklist"
  );
  const [criteriaText, setCriteriaText] = useState(
    "Keyboard accessible core flow\nPasses WCAG AA contrast on mobile"
  );
  const [spotsTotal, setSpotsTotal] = useState(3);
  const [stipendOrCredit, setStipendOrCredit] = useState("₹15,000 Delivery Grant + Proof");
  const [deadline, setDeadline] = useState("2027-02-10");
  const [formError, setFormError] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (title.trim().length < 5 || clientName.trim().length < 3 || summary.trim().length < 15) {
      setFormError(
        "Please provide a brief title (5+ chars), partner name, and clear summary (15+ chars)."
      );
      return;
    }
    const criteriaList = criteriaText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    if (criteriaList.length === 0) {
      setFormError("Add at least one acceptance criterion so reviewers can evaluate evidence.");
      return;
    }

    createBrief({
      title,
      clientName,
      sector,
      categoryTag,
      summary,
      scope: scope || summary,
      difficulty,
      durationWeeks,
      skillsRequired: skillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      deliverables: deliverablesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      acceptanceCriteria: criteriaList,
      spotsTotal,
      stipendOrCredit,
      deadline,
      status: "open",
    });

    setTitle("");
    setClientName("");
    setSummary("");
    setScope("");
    setCreateOpen(false);
  };

  return (
    <DashboardShell
      roleScope="operator"
      pageTitle="Manage Client Briefs"
      pageSubtitle="Author structured partner briefs, define acceptance criteria, and control lifecycle visibility."
      headerActions={
        <Button variant="primary" surface="dark" onClick={() => setCreateOpen(true)}>
          <PlusCircle className="h-4 w-4" />
          New Client Brief
        </Button>
      }
    >
      <div className="space-y-4">
        {briefs.map((brief) => (
          <Card key={brief.id} surface="dark" className="p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#B9A5F5]">
                    {brief.code}
                  </span>
                  <StatusPill status={brief.status} surface="dark" />
                  <span className="text-xs text-zinc-400">{brief.categoryTag}</span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-white">{brief.title}</h2>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {brief.clientName} · {brief.durationWeeks} weeks · {brief.spotsFilled}/
                  {brief.spotsTotal} spots filled
                </p>
                <p className="mt-3 text-sm text-zinc-300">{brief.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {brief.acceptanceCriteria.map((ac) => (
                    <span
                      key={ac.id}
                      className="rounded-lg border border-white/10 bg-[#17151E] px-2.5 py-1 text-xs text-zinc-300"
                    >
                      ✓ {ac.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0">
                <label
                  htmlFor={`status-${brief.id}`}
                  className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Brief Status
                </label>
                <select
                  id={`status-${brief.id}`}
                  value={brief.status}
                  onChange={(e) =>
                    updateBriefStatus(brief.id, e.target.value as BriefStatus)
                  }
                  className="mt-1.5 rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-xs text-white focus:border-[#7955D9] focus:outline-none"
                >
                  <option value="draft">Draft</option>
                  <option value="open">Open for Applications</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Approved Client Brief"
        description="New briefs appear immediately in the participant discovery catalogue."
        surface="dark"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {formError ? (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200"
            >
              {formError}
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="brf-title" className="block text-xs font-semibold text-zinc-200">
                Brief Title
              </label>
              <input
                id="brf-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Cooperative Cold-Storage Telemetry UI"
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="brf-client" className="block text-xs font-semibold text-zinc-200">
                Client / Partner Name
              </label>
              <input
                id="brf-client"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., Konkan Farmer Producer Org"
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="brf-sector" className="block text-xs font-semibold text-zinc-200">
                Sector
              </label>
              <input
                id="brf-sector"
                type="text"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="brf-diff" className="block text-xs font-semibold text-zinc-200">
                Complexity
              </label>
              <select
                id="brf-diff"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as BriefDifficulty)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              >
                <option value="foundational">Foundational</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label htmlFor="brf-category" className="block text-xs font-semibold text-zinc-200">
                Delivery Track Tag
              </label>
              <input
                id="brf-category"
                type="text"
                value={categoryTag}
                onChange={(e) => setCategoryTag(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="brf-summary" className="block text-xs font-semibold text-zinc-200">
              Summary
            </label>
            <textarea
              id="brf-summary"
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="brf-criteria" className="block text-xs font-semibold text-zinc-200">
              Acceptance Criteria (one per line)
            </label>
            <textarea
              id="brf-criteria"
              rows={3}
              value={criteriaText}
              onChange={(e) => setCriteriaText(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="brf-weeks" className="block text-xs font-semibold text-zinc-200">
                Duration (Weeks)
              </label>
              <input
                id="brf-weeks"
                type="number"
                min={1}
                max={24}
                value={durationWeeks}
                onChange={(e) => setDurationWeeks(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="brf-spots" className="block text-xs font-semibold text-zinc-200">
                Team Spots
              </label>
              <input
                id="brf-spots"
                type="number"
                min={1}
                max={12}
                value={spotsTotal}
                onChange={(e) => setSpotsTotal(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="brf-deadline" className="block text-xs font-semibold text-zinc-200">
                Target Deadline
              </label>
              <input
                id="brf-deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="brf-skills" className="block text-xs font-semibold text-zinc-200">
                Skills Required (comma-separated)
              </label>
              <input
                id="brf-skills"
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="brf-stipend" className="block text-xs font-semibold text-zinc-200">
                Stipend / Recognition
              </label>
              <input
                id="brf-stipend"
                type="text"
                value={stipendOrCredit}
                onChange={(e) => setStipendOrCredit(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="brf-deliverables" className="block text-xs font-semibold text-zinc-200">
              Deliverables (one per line)
            </label>
            <textarea
              id="brf-deliverables"
              rows={2}
              value={deliverablesText}
              onChange={(e) => setDeliverablesText(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-white/10 pt-4">
            <Button variant="outline" surface="dark" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" surface="dark">
              Publish Client Brief
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}
