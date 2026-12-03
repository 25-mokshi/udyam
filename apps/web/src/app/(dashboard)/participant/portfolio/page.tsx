"use client";

import React, { useState } from "react";
import { Award, Eye, Lock, ShieldCheck } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, EmptyState, Modal, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import type { ConsentStatus } from "@/types/udyam";

export default function ParticipantPortfolioPage() {
  const { portfolio, settings, updatePortfolioConsent } = useUdyam();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const publicItems = portfolio.filter((item) => item.isPubliclyVisible);

  const handleConsentChange = (
    id: string,
    nextConsent: ConsentStatus,
    nextPublic: boolean
  ) => {
    const res = updatePortfolioConsent(id, nextConsent, nextPublic);
    setNotice({ ok: res.ok, text: res.message });
  };

  return (
    <DashboardShell
      roleScope="participant"
      pageTitle="Proof-of-Work Portfolio"
      pageSubtitle="Approved evidence enters your portfolio here. Publishing publicly requires partner consent."
      headerActions={
        <Button variant="primary" surface="dark" onClick={() => setPreviewOpen(true)}>
          <Eye className="h-4 w-4" />
          Preview Public Portfolio ({publicItems.length})
        </Button>
      }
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

      <div className="mb-6 rounded-2xl border border-[#B9A5F5]/20 bg-[#272331] p-4 text-xs text-zinc-300">
        <div className="flex items-center gap-2 font-semibold text-[#B9A5F5]">
          <Lock className="h-4 w-4" />
          <span>
            Consent Governance Policy:{" "}
            {settings.requireClientConsentForPortfolio
              ? "Required before public visibility"
              : "Optional"}
          </span>
        </div>
        <p className="mt-1 text-zinc-400">
          Only reviewer-approved submissions appear below. Toggle consent status to simulate
          partner sign-off and control whether an item appears on your public showcase.
        </p>
      </div>

      {portfolio.length === 0 ? (
        <EmptyState
          surface="dark"
          title="No approved portfolio artifacts yet"
          description="Once a reviewer approves your milestone evidence, it automatically enters your portfolio staging list."
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {portfolio.map((item) => (
            <Card key={item.id} surface="dark" className="flex flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {item.reviewerBadge}
                  </span>
                  <StatusPill status={item.consentStatus} surface="dark" />
                </div>

                <h2 className="mt-4 text-xl font-bold text-white">{item.title}</h2>
                <p className="mt-1 text-xs text-zinc-400">
                  {item.clientName} · {item.sector} · Completed {item.completedAt}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {item.outcomeSummary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.verifiedSkills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-white/10 bg-[#17151E] px-2.5 py-1 text-xs text-zinc-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-3 truncate font-mono text-xs text-[#B9A5F5]">
                  Artifact: {item.artifactUrl}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor={`consent-${item.id}`}
                    className="text-xs font-medium text-zinc-300"
                  >
                    Partner Consent State
                  </label>
                  <select
                    id={`consent-${item.id}`}
                    value={item.consentStatus}
                    onChange={(e) => {
                      const next = e.target.value as ConsentStatus;
                      handleConsentChange(
                        item.id,
                        next,
                        next === "granted" ? item.isPubliclyVisible : false
                      );
                    }}
                    className="rounded-xl border border-white/15 bg-[#17151E] px-3 py-1.5 text-xs text-white focus:border-[#7955D9] focus:outline-none"
                  >
                    <option value="pending_consent">Awaiting Consent</option>
                    <option value="granted">Consent Granted</option>
                    <option value="restricted">Restricted (Private Proof Only)</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-400">
                    Public Showcase:{" "}
                    <strong className="text-white">
                      {item.isPubliclyVisible ? "Published" : "Private"}
                    </strong>
                  </span>
                  <Button
                    variant={item.isPubliclyVisible ? "outline" : "primary"}
                    surface="dark"
                    size="sm"
                    onClick={() =>
                      handleConsentChange(
                        item.id,
                        item.consentStatus,
                        !item.isPubliclyVisible
                      )
                    }
                  >
                    {item.isPubliclyVisible ? "Unpublish" : "Publish to Portfolio"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Public Portfolio Preview"
        description="Only items with Consent Granted and Published status appear to external employers."
        surface="light"
      >
        {publicItems.length === 0 ? (
          <EmptyState
            surface="light"
            title="No published items yet"
            description="Confirm consent and publish at least one approved portfolio item to preview your public profile."
          />
        ) : (
          <div className="space-y-4">
            {publicItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#111111]/10 bg-[#F7F6FA] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <Award className="h-4 w-4" />
                    {item.reviewerBadge}
                  </span>
                  <span className="text-xs text-[#686873]">{item.completedAt}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#111111]">{item.title}</h3>
                <p className="text-xs text-[#686873]">{item.clientName}</p>
                <p className="mt-2 text-sm text-[#111111]">{item.outcomeSummary}</p>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </DashboardShell>
  );
}
