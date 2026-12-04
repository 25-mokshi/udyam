"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Button, Card, EmptyState, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function OpportunityDetailPage() {
  const params = useParams<{ id: string }>();
  const { opportunities, briefs } = useUdyam();

  const opp = opportunities.find((o) => o.id === params.id);
  const brief = briefs.find((b) => b.id === params.id);

  if (!opp && !brief) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <EmptyState
          surface="light"
          title="Listing Not Found"
          description="The requested opportunity or client brief does not exist in this synthetic dataset."
          action={
            <Link href="/opportunities">
              <Button variant="primary" surface="light">
                Back to Directory
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="bg-[#F7F6FA] py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/opportunities"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#686873] hover:text-[#111111]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Directory
        </Link>

        {opp ? (
          <Card surface="light" className="mt-5 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-[#7955D9]/10 px-3 py-1 text-xs font-semibold text-[#5C3BB8]">
                {opp.type} · {opp.trackLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-4 w-4" />
                Verified Partner (Synthetic Sample)
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold text-[#111111]">{opp.title}</h1>
            <p className="mt-1.5 text-sm font-medium text-[#686873]">{opp.organization}</p>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#686873]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#7955D9]" />
                {opp.location} ({opp.workMode})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#7955D9]" />
                Application Deadline: {opp.deadline}
              </span>
            </div>

            <div className="mt-6 rounded-2xl bg-[#F7F6FA] p-5">
              <h2 className="text-sm font-semibold text-[#111111]">Role & Proof Requirement</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#686873]">{opp.summary}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#686873]">Compensation</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111111]">{opp.compensation}</p>
                </div>
                <div>
                  <p className="text-xs text-[#686873]">Minimum Approved Brief Proofs</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#7955D9]">
                    {opp.requiredProofCount} verified submission(s)
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-sm font-semibold text-[#111111]">Skills Evaluated</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {opp.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-[#111111]/10 bg-white px-3 py-1 text-xs font-medium text-[#111111]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/8 pt-6">
              <p className="text-xs text-[#686873]">
                Sign in or register as a Participant to link your verified portfolio proofs.
              </p>
              <div className="flex gap-3">
                <Link href="/participant/opportunities">
                  <Button variant="outline" surface="light">
                    Preview in Participant Portal
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary" surface="light">
                    Register to Unlock
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ) : brief ? (
          <Card surface="light" className="mt-5 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold text-[#7955D9]">
                {brief.code} · {brief.categoryTag}
              </span>
              <StatusPill status={brief.status} surface="light" />
            </div>

            <h1 className="mt-4 text-3xl font-bold text-[#111111]">{brief.title}</h1>
            <p className="mt-1 text-sm font-medium text-[#686873]">
              {brief.clientName} · {brief.sector}
            </p>

            <div className="mt-6 grid gap-4 rounded-2xl bg-[#F7F6FA] p-5 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#686873]">Duration</p>
                <p className="mt-0.5 text-sm font-semibold text-[#111111]">
                  {brief.durationWeeks} weeks
                </p>
              </div>
              <div>
                <p className="text-xs text-[#686873]">Recognition</p>
                <p className="mt-0.5 text-sm font-semibold text-[#111111]">
                  {brief.stipendOrCredit}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#686873]">Team Capacity</p>
                <p className="mt-0.5 text-sm font-semibold text-[#111111]">
                  {brief.spotsFilled} / {brief.spotsTotal} filled
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h2 className="text-sm font-semibold text-[#111111]">Brief Summary & Scope</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#686873]">{brief.summary}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#686873]">{brief.scope}</p>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-[#111111]">Expected Deliverables</h2>
                <ul className="mt-2 space-y-2">
                  {brief.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-[#686873]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7955D9]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-[#111111]">Acceptance Criteria</h2>
                <ul className="mt-2 space-y-2">
                  {brief.acceptanceCriteria.map((ac) => (
                    <li
                      key={ac.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-[#111111]/8 bg-[#F7F6FA] px-4 py-2.5 text-sm"
                    >
                      <span className="text-[#111111]">{ac.label}</span>
                      <span className="shrink-0 text-xs font-medium text-[#7955D9]">
                        {ac.required ? "Required" : "Bonus"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/8 pt-6">
              <p className="text-xs text-[#686873]">
                Deadline: {brief.deadline} · Synthetic brief sample for UDYAM evaluation
              </p>
              <div className="flex gap-3">
                <Link href="/participant/briefs">
                  <Button variant="primary" surface="light">
                    Apply in Participant Portal
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
