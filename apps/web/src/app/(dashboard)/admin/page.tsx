"use client";

import React from "react";
import Link from "next/link";
import { BarChart3, Settings, ShieldCheck, Users } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, ProgressBar, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function AdminDashboardPage() {
  const { users, briefs, evidence, portfolio, settings, dataSource } = useUdyam();

  const activeUsers = users.filter((u) => u.status === "active").length;
  const approvedEvidence = evidence.filter((e) => e.status === "approved").length;
  const consentedPortfolio = portfolio.filter((p) => p.consentStatus === "granted").length;
  const consentRate =
    portfolio.length > 0 ? Math.round((consentedPortfolio / portfolio.length) * 100) : 0;

  return (
    <DashboardShell
      roleScope="admin"
      pageTitle="Platform Administration & Oversight"
      pageSubtitle="Govern user roles, verify consent policies, and monitor UN SDG 08 delivery telemetry."
      headerActions={
        <>
          <Link href="/admin/users">
            <Button variant="secondary" surface="dark">
              <Users className="h-4 w-4" />
              Manage Users
            </Button>
          </Link>
          <Link href="/admin/reports">
            <Button variant="primary" surface="dark">
              <BarChart3 className="h-4 w-4" />
              View Reports
            </Button>
          </Link>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Registered Accounts",
            value: users.length,
            note: `${activeUsers} active across 4 dashboard roles`,
            icon: Users,
          },
          {
            label: "Client Briefs",
            value: briefs.length,
            note: `${briefs.filter((b) => b.status === "open").length} open for onboarding`,
            icon: ShieldCheck,
          },
          {
            label: "Approved Proofs",
            value: approvedEvidence,
            note: `${evidence.length} total evidence submissions`,
            icon: BarChart3,
          },
          {
            label: "API Integration Mode",
            value: dataSource === "nestjs-api" ? "NestJS Live" : "Synthetic",
            note: `Review SLA: ${settings.reviewSlaHours}h`,
            icon: Settings,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} surface="dark" className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">{stat.label}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7955D9]/20 text-[#B9A5F5]">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-xs text-zinc-400">{stat.note}</p>
            </Card>
          );
        })}
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-12">
        <Card surface="dark" className="p-6 lg:col-span-7">
          <h2 className="text-lg font-semibold text-white">Role & Security Posture</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Frontend navigation scopes workspaces visually; authoritative RBAC enforcement
            will run inside NestJS guards and PostgreSQL row policies.
          </p>
          <div className="mt-5 space-y-3">
            {users.slice(0, 5).map((u) => (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#17151E]/85 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{u.name}</p>
                  <p className="text-xs text-zinc-400">
                    {u.email} · {u.organization}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-[#7955D9]/20 px-2.5 py-1 text-xs font-medium capitalize text-[#B9A5F5]">
                    {u.role}
                  </span>
                  <StatusPill status={u.status} surface="dark" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card surface="dark" className="p-6 lg:col-span-5">
          <h2 className="text-lg font-semibold text-white">Governance Health</h2>
          <div className="mt-5 space-y-5">
            <ProgressBar
              value={consentRate}
              label="Portfolio Partner Consent Coverage"
              surface="dark"
            />
            <div className="rounded-xl border border-white/8 bg-[#17151E] p-4 text-xs text-zinc-300 space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-400">Require Client Consent</span>
                <span className="font-semibold text-white">
                  {settings.requireClientConsentForPortfolio ? "Enabled" : "Disabled"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Minimum Criteria Pass Rate</span>
                <span className="font-semibold text-white">
                  {settings.minEvidenceCriteriaPassRate}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Public Opportunity Browsing</span>
                <span className="font-semibold text-white">
                  {settings.allowPublicOpportunityBrowsing ? "Public" : "Restricted"}
                </span>
              </div>
            </div>
            <Link href="/admin/settings" className="block">
              <Button variant="secondary" surface="dark" className="w-full">
                Configure Platform Rules
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
