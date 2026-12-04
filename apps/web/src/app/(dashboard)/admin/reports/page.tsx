"use client";

import React from "react";
import { Download } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, ProgressBar } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function AdminReportsPage() {
  const { briefs, applications, projects, milestones, evidence, reviews, portfolio } = useUdyam();

  const funnel = [
    { label: "Client Briefs", count: briefs.length, pct: briefs.length ? 100 : 0 },
    { label: "Applications", count: applications.length, pct: briefs.length ? Math.min(100, Math.round(applications.length / briefs.length * 100)) : 0 },
    { label: "Projects", count: projects.length, pct: briefs.length ? Math.min(100, Math.round(projects.length / briefs.length * 100)) : 0 },
    { label: "Approved Milestones", count: milestones.filter((m) => m.status === "approved").length, pct: milestones.length ? Math.round(milestones.filter((m) => m.status === "approved").length / milestones.length * 100) : 0 },
    { label: "Published Portfolio Items", count: portfolio.filter((p) => p.isPubliclyVisible).length, pct: portfolio.length ? Math.round(portfolio.filter((p) => p.isPubliclyVisible).length / portfolio.length * 100) : 0 },
  ];

  const handleExportCsv = () => {
    const rows = [
      ["Metric", "Value"],
      ["Client Briefs", String(briefs.length)],
      ["Applications", String(applications.length)],
      ["Projects", String(projects.length)],
      ["Evidence Submissions", String(evidence.length)],
      ["Reviews Recorded", String(reviews.length)],
      ["Published Portfolio Items", String(portfolio.filter((p) => p.isPubliclyVisible).length)],
    ];
    const csvContent = rows.map((row) => row.map((value) => '"' + value.replace(/"/g, '""') + '"').join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csvContent], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "udyam-platform-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell
      roleScope="admin"
      pageTitle="Platform Reports"
      pageSubtitle="A clear overview of projects, applications, reviews, and portfolio activity."
      headerActions={<Button variant="primary" surface="dark" onClick={handleExportCsv}><Download className="h-4 w-4" />Export Report</Button>}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Card surface="dark" className="p-6 lg:col-span-8">
          <h2 className="text-lg font-semibold text-white">Platform Activity</h2>
          <p className="mt-1 text-xs text-zinc-400">Track activity from project discovery through completed work.</p>
          <div className="mt-6 space-y-5">
            {funnel.map((stage) => <div key={stage.label}>
              <div className="mb-1.5 flex items-center justify-between text-xs"><span className="font-medium text-zinc-200">{stage.label}</span><span className="font-mono text-[#B9A5F5]">{stage.count} ({stage.pct}%)</span></div>
              <ProgressBar value={stage.pct} surface="dark" />
            </div>)}
          </div>
        </Card>
        <Card surface="dark" className="p-6 lg:col-span-4">
          <h2 className="text-lg font-semibold text-white">Activity Summary</h2>
          <div className="mt-5 space-y-4">
            {[
              ["Applications received", applications.length],
              ["Evidence submitted", evidence.length],
              ["Reviews completed", reviews.length],
              ["Portfolio items", portfolio.length],
            ].map(([label, value]) => <div key={label} className="flex items-center justify-between border-b border-white/8 pb-3 text-sm"><span className="text-zinc-400">{label}</span><strong className="text-white">{value}</strong></div>)}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
