"use client";

import React, { useState } from "react";
import { FileUp, Link2, Play, RotateCcw, UploadCloud } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import {
  Button,
  Card,
  EmptyState,
  Modal,
  ProgressBar,
  StatusPill,
} from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import type { EvidenceType, Milestone } from "@/types/udyam";

export default function ParticipantProjectsPage() {
  const {
    activeUser,
    projects,
    milestones,
    briefs,
    evidence,
    updateParticipantMilestoneStatus,
    submitEvidence,
  } = useUdyam();

  const [activeMilestone, setActiveMilestone] = useState<Milestone | null>(null);
  const [evTitle, setEvTitle] = useState("");
  const [evSummary, setEvSummary] = useState("");
  const [evType, setEvType] = useState<EvidenceType>("live_demo");
  const [evUrl, setEvUrl] = useState("");
  const [evFileLabel, setEvFileLabel] = useState("");
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const myProjects = projects.filter(
    (p) => p.participantIds.includes(activeUser.id) || activeUser.role !== "participant"
  );
  const displayProjects = myProjects.length > 0 ? myProjects : projects;

  const openEvidenceModal = (ms: Milestone) => {
    setActiveMilestone(ms);
    setEvTitle(`${ms.title} — Deliverable Proof`);
    setEvSummary("");
    setEvType("live_demo");
    setEvUrl("");
    setEvFileLabel("");
    setCheckedIds(ms.acceptanceCriteriaIds);
    setNotice(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEvUrl(file.name);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    setEvFileLabel(sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`);
  };

  const handleSubmitEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMilestone) return;
    const parentProject = projects.find((p) => p.id === activeMilestone.projectId);
    if (!parentProject) return;

    if (evTitle.trim().length < 4 || evSummary.trim().length < 15 || !evUrl.trim()) {
      setNotice({
        ok: false,
        text: "Provide a clear title, deliverable summary (15+ chars), and valid link or file.",
      });
      return;
    }

    const res = submitEvidence({
      projectId: parentProject.id,
      milestoneId: activeMilestone.id,
      briefId: parentProject.briefId,
      title: evTitle,
      summary: evSummary,
      type: evType,
      urlOrFileName: evUrl,
      fileSizeLabel: evFileLabel || undefined,
      checkedCriteriaIds: checkedIds,
    });
    setNotice({ ok: res.ok, text: res.message });
    if (res.ok) {
      setTimeout(() => setActiveMilestone(null), 700);
    }
  };

  const selectedProject = activeMilestone
    ? projects.find((p) => p.id === activeMilestone.projectId)
    : undefined;
  const selectedBrief = selectedProject
    ? briefs.find((b) => b.id === selectedProject.briefId)
    : undefined;

  return (
    <DashboardShell
      roleScope="participant"
      pageTitle="Assigned Projects & Milestones"
      pageSubtitle="Update permitted milestone progress and submit verifiable links or files for reviewer evaluation."
    >
      {notice && !activeMilestone ? (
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

      {displayProjects.length === 0 ? (
        <EmptyState
          surface="dark"
          title="No assigned projects yet"
          description="Browse open client briefs and submit an application to get assigned to a project cohort."
        />
      ) : (
        <div className="space-y-6">
          {displayProjects.map((project) => {
            const projectMilestones = milestones
              .filter((m) => m.projectId === project.id)
              .sort((a, b) => a.order - b.order);

            return (
              <Card key={project.id} surface="dark" className="p-6">
                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-xl font-bold text-white">{project.title}</h2>
                      <StatusPill status={project.status} surface="dark" />
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">
                      {project.clientName} · Started {project.startedAt} · Target{" "}
                      {project.targetCompletionDate}
                    </p>
                  </div>
                  <div className="w-full sm:w-56">
                    <ProgressBar
                      value={project.progressPercent}
                      label="Overall Delivery"
                      surface="dark"
                    />
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {projectMilestones.map((ms) => {
                    const latestEvidence = evidence.find((ev) => ev.milestoneId === ms.id);
                    const canToggleProgress =
                      ms.status === "not_started" ||
                      ms.status === "in_progress" ||
                      ms.status === "revision_requested";
                    const canSubmitEvidence = ms.status !== "approved";

                    return (
                      <div
                        key={ms.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-white/8 bg-[#17151E]/85 p-4 lg:flex-row lg:items-center"
                      >
                        <div className="max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-xs font-semibold text-[#B9A5F5]">
                              Milestone {ms.order} · {ms.weightPercent}%
                            </span>
                            <StatusPill status={ms.status} surface="dark" />
                          </div>
                          <h3 className="mt-1.5 text-base font-semibold text-white">{ms.title}</h3>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                            {ms.description}
                          </p>
                          <p className="mt-2 text-[11px] text-zinc-400">
                            Due {ms.dueDate}
                            {latestEvidence
                              ? ` · Latest artifact: ${latestEvidence.urlOrFileName}`
                              : ""}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {canToggleProgress ? (
                            ms.status === "in_progress" ? (
                              <Button
                                variant="outline"
                                surface="dark"
                                size="sm"
                                onClick={() => {
                                  const res = updateParticipantMilestoneStatus(
                                    ms.id,
                                    "not_started"
                                  );
                                  setNotice({ ok: res.ok, text: res.message });
                                }}
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                                Pause
                              </Button>
                            ) : (
                              <Button
                                variant="secondary"
                                surface="dark"
                                size="sm"
                                onClick={() => {
                                  const res = updateParticipantMilestoneStatus(
                                    ms.id,
                                    "in_progress"
                                  );
                                  setNotice({ ok: res.ok, text: res.message });
                                }}
                              >
                                <Play className="h-3.5 w-3.5" />
                                Start Work
                              </Button>
                            )
                          ) : null}

                          {canSubmitEvidence ? (
                            <Button
                              variant="primary"
                              surface="dark"
                              size="sm"
                              onClick={() => openEvidenceModal(ms)}
                            >
                              <UploadCloud className="h-3.5 w-3.5" />
                              {ms.status === "submitted" ? "Resubmit Evidence" : "Submit Evidence"}
                            </Button>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(activeMilestone)}
        onClose={() => setActiveMilestone(null)}
        title="Submit Milestone Evidence"
        description={
          activeMilestone
            ? `Milestone ${activeMilestone.order}: ${activeMilestone.title}`
            : undefined
        }
        surface="dark"
      >
        <form onSubmit={handleSubmitEvidence} className="space-y-4">
          {notice ? (
            <div
              role="alert"
              className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                notice.ok
                  ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
                  : "border-rose-500/40 bg-rose-500/15 text-rose-200"
              }`}
            >
              {notice.text}
            </div>
          ) : null}

          <div>
            <label htmlFor="ev-title" className="block text-xs font-semibold text-zinc-200">
              Evidence Title
            </label>
            <input
              id="ev-title"
              type="text"
              value={evTitle}
              onChange={(e) => setEvTitle(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#17151E] px-3.5 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ev-type" className="block text-xs font-semibold text-zinc-200">
                Evidence Format
              </label>
              <select
                id="ev-type"
                value={evType}
                onChange={(e) => setEvType(e.target.value as EvidenceType)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#17151E] px-3.5 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              >
                <option value="live_demo">Live Demo URL</option>
                <option value="repository_link">Git Repository / PR Link</option>
                <option value="document">PDF / Report Document</option>
                <option value="design_file">Design Prototype / File</option>
              </select>
            </div>

            <div>
              <label htmlFor="ev-url" className="block text-xs font-semibold text-zinc-200">
                {evType === "document" || evType === "design_file"
                  ? "Artifact Filename or URL"
                  : "URL"}
              </label>
              <div className="relative mt-1.5">
                <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  id="ev-url"
                  type="text"
                  value={evUrl}
                  onChange={(e) => setEvUrl(e.target.value)}
                  placeholder="https://... or select file below"
                  className="w-full rounded-xl border border-white/15 bg-[#17151E] py-2 pl-9 pr-3 text-sm text-white focus:border-[#7955D9] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#B9A5F5]/30 bg-[#17151E]/60 px-4 py-3 text-xs text-zinc-300 hover:border-[#B9A5F5]/60">
              <FileUp className="h-4 w-4 text-[#B9A5F5]" />
              <span>
                {evFileLabel
                  ? `Selected: ${evUrl} (${evFileLabel})`
                  : "Optional: attach local file metadata for frontend preview"}
              </span>
              <input type="file" className="hidden" onChange={handleFileChange} />
            </label>
          </div>

          <div>
            <label htmlFor="ev-summary" className="block text-xs font-semibold text-zinc-200">
              Summary of Work & Verification Notes
            </label>
            <textarea
              id="ev-summary"
              rows={3}
              value={evSummary}
              onChange={(e) => setEvSummary(e.target.value)}
              placeholder="Summarize what was built and how reviewers can verify each criterion..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#17151E] px-3.5 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
            />
          </div>

          {selectedBrief ? (
            <div>
              <p className="text-xs font-semibold text-[#B9A5F5]">
                Self-Check Acceptance Criteria
              </p>
              <div className="mt-2 space-y-2">
                {selectedBrief.acceptanceCriteria.map((ac) => {
                  const checked = checkedIds.includes(ac.id);
                  return (
                    <label
                      key={ac.id}
                      className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-white/10 bg-[#17151E] p-3 text-xs text-zinc-200"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setCheckedIds((prev) =>
                            checked ? prev.filter((i) => i !== ac.id) : [...prev, ac.id]
                          )
                        }
                        className="mt-0.5 accent-[#7955D9]"
                      />
                      <span>{ac.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className="flex justify-end gap-2 border-t border-white/10 pt-4">
            <Button variant="outline" surface="dark" onClick={() => setActiveMilestone(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" surface="dark">
              Send to Reviewer Queue
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}
