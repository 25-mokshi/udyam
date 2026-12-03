"use client";

import React from "react";
import { Check, UserCheck, XCircle } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, EmptyState, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function OperatorAssignmentsPage() {
  const { applications, briefs, projects, users, updateApplicationStatus } = useUdyam();

  return (
    <DashboardShell
      roleScope="operator"
      pageTitle="Applications & Work Assignments"
      pageSubtitle="Evaluate participant pitches and assign qualified learners to active project teams."
    >
      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">
            Incoming Brief Applications ({applications.length})
          </h2>

          {applications.length === 0 ? (
            <EmptyState
              surface="dark"
              title="No applications queued"
              description="Applications submitted by participants on open client briefs will appear here."
            />
          ) : (
            <div className="space-y-4">
              {applications.map((app) => {
                const brief = briefs.find((b) => b.id === app.briefId);
                return (
                  <Card key={app.id} surface="dark" className="p-5">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                      <div className="max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-base font-bold text-white">
                            {app.participantName}
                          </span>
                          <StatusPill status={app.status} surface="dark" />
                          <span className="text-xs text-zinc-400">
                            {app.participantOrg} · {app.submittedAt}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-[#B9A5F5]">
                          Brief: {brief?.title ?? app.briefId} ({brief?.code})
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                          {app.motivationNote}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {app.relevantSkills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-white/10 bg-[#17151E] px-2.5 py-0.5 text-xs text-zinc-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {app.status !== "shortlisted" && app.status !== "assigned" ? (
                          <Button
                            variant="secondary"
                            surface="dark"
                            size="sm"
                            onClick={() => updateApplicationStatus(app.id, "shortlisted")}
                          >
                            <Check className="h-3.5 w-3.5" />
                            Shortlist
                          </Button>
                        ) : null}

                        {app.status !== "assigned" ? (
                          <Button
                            variant="primary"
                            surface="dark"
                            size="sm"
                            onClick={() => updateApplicationStatus(app.id, "assigned")}
                          >
                            <UserCheck className="h-3.5 w-3.5" />
                            Assign to Project
                          </Button>
                        ) : null}

                        {app.status !== "declined" && app.status !== "assigned" ? (
                          <Button
                            variant="outline"
                            surface="dark"
                            size="sm"
                            onClick={() => updateApplicationStatus(app.id, "declined")}
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Decline
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-white">Active Team Rosters</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((proj) => {
              const assignedMembers = users.filter((u) => proj.participantIds.includes(u.id));
              return (
                <Card key={proj.id} surface="dark" className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-white">{proj.title}</h3>
                    <StatusPill status={proj.status} surface="dark" />
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{proj.clientName}</p>
                  <div className="mt-4 space-y-2">
                    {assignedMembers.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between rounded-xl border border-white/8 bg-[#17151E] px-3 py-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#7955D9]/25 text-xs font-bold text-[#B9A5F5]">
                            {member.avatarInitials}
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-white">{member.name}</p>
                            <p className="text-[11px] text-zinc-400">{member.organization}</p>
                          </div>
                        </div>
                        <span className="text-[11px] text-[#B9A5F5]">Participant</span>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
