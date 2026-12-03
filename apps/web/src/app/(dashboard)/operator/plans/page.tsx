"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, Modal, ProgressBar, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function OperatorPlansPage() {
  const { projects, milestones, briefs, createMilestone } = useUdyam();
  const [targetProjectId, setTargetProjectId] = useState<string | null>(null);
  const [msTitle, setMsTitle] = useState("");
  const [msDesc, setMsDesc] = useState("");
  const [msDue, setMsDue] = useState("2027-01-15");
  const [msWeight, setMsWeight] = useState(25);

  const selectedProject = projects.find((p) => p.id === targetProjectId);
  const selectedBrief = selectedProject
    ? briefs.find((b) => b.id === selectedProject.briefId)
    : undefined;

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetProjectId || msTitle.trim().length < 3) return;
    createMilestone({
      projectId: targetProjectId,
      title: msTitle,
      description: msDesc || "Deliver verified milestone artifacts.",
      dueDate: msDue,
      weightPercent: msWeight,
      acceptanceCriteriaIds: selectedBrief
        ? selectedBrief.acceptanceCriteria.map((c) => c.id)
        : [],
    });
    setMsTitle("");
    setMsDesc("");
    setTargetProjectId(null);
  };

  return (
    <DashboardShell
      roleScope="operator"
      pageTitle="Project Plans & Milestones"
      pageSubtitle="Structure weighted milestones across assigned projects and monitor submission progress."
    >
      <div className="space-y-6">
        {projects.map((proj) => {
          const projectMilestones = milestones
            .filter((m) => m.projectId === proj.id)
            .sort((a, b) => a.order - b.order);

          return (
            <Card key={proj.id} surface="dark" className="p-6">
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-xl font-bold text-white">{proj.title}</h2>
                    <StatusPill status={proj.status} surface="dark" />
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    {proj.clientName} · Target {proj.targetCompletionDate}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-40">
                    <ProgressBar value={proj.progressPercent} surface="dark" />
                  </div>
                  <Button
                    variant="secondary"
                    surface="dark"
                    size="sm"
                    onClick={() => setTargetProjectId(proj.id)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Milestone
                  </Button>
                </div>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {projectMilestones.map((ms) => (
                  <div
                    key={ms.id}
                    className="rounded-xl border border-white/8 bg-[#17151E]/85 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#B9A5F5]">
                        M{ms.order} · Weight {ms.weightPercent}%
                      </span>
                      <StatusPill status={ms.status} surface="dark" />
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-white">{ms.title}</h3>
                    <p className="mt-1 text-xs text-zinc-400">{ms.description}</p>
                    <p className="mt-2 text-[11px] text-zinc-500">Due {ms.dueDate}</p>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        open={Boolean(targetProjectId)}
        onClose={() => setTargetProjectId(null)}
        title="Add Project Milestone"
        description={selectedProject?.title}
        surface="dark"
      >
        <form onSubmit={handleAddMilestone} className="space-y-4">
          <div>
            <label htmlFor="ms-title" className="block text-xs font-semibold text-zinc-200">
              Milestone Title
            </label>
            <input
              id="ms-title"
              type="text"
              required
              value={msTitle}
              onChange={(e) => setMsTitle(e.target.value)}
              placeholder="e.g., Partner Handoff Documentation"
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="ms-desc" className="block text-xs font-semibold text-zinc-200">
              Deliverable Expectations
            </label>
            <textarea
              id="ms-desc"
              rows={2}
              value={msDesc}
              onChange={(e) => setMsDesc(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ms-due" className="block text-xs font-semibold text-zinc-200">
                Due Date
              </label>
              <input
                id="ms-due"
                type="date"
                value={msDue}
                onChange={(e) => setMsDue(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ms-weight" className="block text-xs font-semibold text-zinc-200">
                Weight (%)
              </label>
              <input
                id="ms-weight"
                type="number"
                min={5}
                max={100}
                value={msWeight}
                onChange={(e) => setMsWeight(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" surface="dark" onClick={() => setTargetProjectId(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" surface="dark">
              Add Milestone
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}
