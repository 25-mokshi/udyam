"use client";

import React, { useState } from "react";
import { Bookmark, CheckCircle2, Lock, MapPin, ShieldCheck } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function ParticipantOpportunitiesPage() {
  const { opportunities, portfolio, toggleBookmarkOpportunity } = useUdyam();
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const approvedProofs = portfolio.length;

  return (
    <DashboardShell
      roleScope="participant"
      pageTitle="Verified Opportunity Directory"
      pageSubtitle={`You currently hold ${approvedProofs} reviewer-approved proof(s). Unlock partner apprenticeships and micro-contracts below.`}
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {opportunities.map((opp) => {
          const unlocked = approvedProofs >= opp.requiredProofCount;
          const isApplied = appliedIds.includes(opp.id);

          return (
            <Card key={opp.id} surface="dark" className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#7955D9]/20 px-2.5 py-1 text-xs font-semibold text-[#B9A5F5]">
                    {opp.type}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleBookmarkOpportunity(opp.id)}
                    aria-label={opp.isBookmarked ? "Remove bookmark" : "Bookmark opportunity"}
                    className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                      opp.isBookmarked
                        ? "bg-[#7955D9]/25 text-[#B9A5F5]"
                        : "text-zinc-400 hover:bg-white/10"
                    }`}
                  >
                    <Bookmark className="h-4 w-4" />
                  </button>
                </div>

                <h2 className="mt-4 text-lg font-bold text-white">{opp.title}</h2>
                <p className="mt-1 text-xs text-zinc-400">{opp.organization}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-zinc-300">
                  <MapPin className="h-3.5 w-3.5 text-[#B9A5F5]" />
                  {opp.location} · {opp.workMode}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{opp.summary}</p>
                <p className="mt-3 text-xs font-medium text-[#B9A5F5]">{opp.compensation}</p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">
                    Requires {opp.requiredProofCount} approved proof(s)
                  </span>
                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Unlocked
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-amber-300">
                      <Lock className="h-3.5 w-3.5" />
                      Needs {opp.requiredProofCount - approvedProofs} more
                    </span>
                  )}
                </div>

                <Button
                  variant={isApplied ? "secondary" : "primary"}
                  surface="dark"
                  size="sm"
                  disabled={!unlocked || isApplied}
                  onClick={() => setAppliedIds((prev) => [...prev, opp.id])}
                  className="w-full"
                >
                  {isApplied ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Interest Registered (Synthetic)
                    </>
                  ) : unlocked ? (
                    "Apply with Verified Proof"
                  ) : (
                    "Complete More Proofs to Unlock"
                  )}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </DashboardShell>
  );
}
