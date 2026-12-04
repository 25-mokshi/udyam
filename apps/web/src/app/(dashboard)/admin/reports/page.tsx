"use client";

import React from "react";
import { Download } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, ProgressBar } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function AdminReportsPage() {
  const { briefs, applications, projects, milestones, evidence, reviews, portfolio } =
    useUdyam();

  const funnel = [
    { label: "Verified Client Briefs", count: briefs.length, pct: 100 },
    {
      label: "Brief Applications",
      count: applications.length,
      pct: Math.min(100, applications.length * 25),
    },
    {
      label: "Active / Completed Projects",
      count: projects.length,
      pct: briefs.length ? Math.round((projects.length / briefs.length) * 100) : 0,
    },
    {
      label: "Approved Milestones",
      count: milestones.filter((m) => m.status === "approved").length,
      pct: milestones.length
        ? Math.round(
            (milestones.filter((m) => m.status === "approved").length / milestones.length) *
              100
          )
        : 0,
    },
    {
      label: "Consent-Published Portfolio Proofs",
      count: portfolio.filter((p) => p.isPubliclyVisible).length,
      pct: portfolio.length
        ? Math.round(
            (portfolio.filter((p) => p.isPubliclyVisible).length / portfolio.length) * 100
          )
        : 0,
    },
  ];

  const handleExportCsv = () => {
    const rows = [
      ["Metric", "Value", "Notes"],
      ["Total Synthetic Briefs", String(briefs.length), "Client Brief Catalog"],
      ["Total Projects", String(projects.length), "Assigned Cohorts"],
      ["Total Evidence Submissions", String(evidence.length), "Proof Artifacts"],
      ["Total Reviews Recorded", String(reviews.length), "Reviewer Decisions"],
      [
        "Public Portfolio Proofs",
        String(portfolio.filter((p) => p.isPubliclyVisible).length),
        "Consent Granted",
      ],
    ];
    const csvContent = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "udyam-synthetic-delivery-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell
      roleScope="admin"
      pageTitle="Platform Oversight & Reporting"
      pageSubtitle="Track delivery funnel conversion from brief discovery to consent-approved portfolio proofs (synthetic development metrics)."
      headerActions={
        <Button variant="primary" surface="dark" onClick={handleExportCsv}>
          <Download className="h-4 w-4" />
          Export Synthetic CSV
        </Button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Card surface="dark" className="p-6 lg:col-span-7">
          <h2 className="text-lg font-semibold text-white">
            Skills → Review → Portfolio Funnel
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            Live state computed from the current synthetic dataset and in-session actions.
          </p>
          <div className="mt-6 space-y-5">
            {funnel.map((stage) => (
              <div key={stage.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-200">{stage.label}</span>
                  <span className="font-mono text-[#B9A5F5]">
                    {stage.count} ({stage.pct}%)
                  </span>
                </div>
                <ProgressBar value={stage.pct} surface="dark" />
              </div>
            ))}
          </div>
        </Card>

        <Card surface="dark" className="p-6 lg:col-span-5">
          <h2 className="text-lg font-semibold text-white">Brief Category Breakdown</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Distribution of client briefs across sectors and delivery tracks.
          </p>
          <div className="mt-5 space-y-3">
            {briefs.map((brief) => (
              <div
                key={brief.id}
                className="rounded-xl border border-white/8 bg-[#17151E] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#B9A5F5]">{brief.code}</span>
                  <span className="text-[11px] text-zinc-400">{brief.sector}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-white">{brief.title}</p>
                <p className="mt-1 text-xs text-emerald-300">{brief.categoryTag}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
