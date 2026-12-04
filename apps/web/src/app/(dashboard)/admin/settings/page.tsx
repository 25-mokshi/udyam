"use client";

import React, { useState } from "react";
import { Save } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import { API_CONFIG } from "@/services/api-client";

export default function AdminSettingsPage() {
  const { settings, updatePlatformSettings } = useUdyam();
  const [slaHours, setSlaHours] = useState(settings.reviewSlaHours);
  const [passRate, setPassRate] = useState(settings.minEvidenceCriteriaPassRate);
  const [requireConsent, setRequireConsent] = useState(
    settings.requireClientConsentForPortfolio
  );
  const [publicBrowsing, setPublicBrowsing] = useState(
    settings.allowPublicOpportunityBrowsing
  );
  const [impactEnabled, setImpactEnabled] = useState(settings.impactTaggingEnabled);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePlatformSettings({
      reviewSlaHours: slaHours,
      minEvidenceCriteriaPassRate: passRate,
      requireClientConsentForPortfolio: requireConsent,
      allowPublicOpportunityBrowsing: publicBrowsing,
      impactTaggingEnabled: impactEnabled,
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <DashboardShell
      roleScope="admin"
      pageTitle="Platform Configuration"
      pageSubtitle="Configure review SLA thresholds, portfolio consent enforcement, and NestJS API integration status."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Card surface="dark" className="p-6 lg:col-span-7">
          <h2 className="text-lg font-semibold text-white">Governance & Review Policies</h2>
          {savedBanner ? (
            <div
              role="status"
              className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-xs text-emerald-200"
            >
              Platform settings updated for this active session.
            </div>
          ) : null}

          <form onSubmit={handleSave} className="mt-5 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cfg-sla" className="block text-xs font-semibold text-zinc-200">
                  Reviewer SLA Target (Hours)
                </label>
                <input
                  id="cfg-sla"
                  type="number"
                  min={12}
                  max={168}
                  value={slaHours}
                  onChange={(e) => setSlaHours(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#17151E] px-3.5 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="cfg-pass" className="block text-xs font-semibold text-zinc-200">
                  Min Criteria Pass Rate (%)
                </label>
                <input
                  id="cfg-pass"
                  type="number"
                  min={50}
                  max={100}
                  value={passRate}
                  onChange={(e) => setPassRate(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#17151E] px-3.5 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#17151E] p-4">
                <input
                  type="checkbox"
                  checked={requireConsent}
                  onChange={(e) => setRequireConsent(e.target.checked)}
                  className="mt-0.5 accent-[#7955D9]"
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Enforce Partner Consent for Portfolio Publishing
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Prevents participants from making approved client artifacts public until
                    consentStatus is granted.
                  </p>
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#17151E] p-4">
                <input
                  type="checkbox"
                  checked={publicBrowsing}
                  onChange={(e) => setPublicBrowsing(e.target.checked)}
                  className="mt-0.5 accent-[#7955D9]"
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Allow Public Opportunity Directory Browsing
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Exposes verified opportunities and non-confidential brief summaries on the
                    light public website.
                  </p>
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#17151E] p-4">
                <input
                  type="checkbox"
                  checked={impactEnabled}
                  onChange={(e) => setImpactEnabled(e.target.checked)}
                  className="mt-0.5 accent-[#7955D9]"
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Enable Delivery Track Tagging
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Requires category and track metadata on all new client briefs.
                  </p>
                </div>
              </label>
            </div>

            <Button type="submit" variant="primary" surface="dark">
              <Save className="h-4 w-4" />
              Save Configuration
            </Button>
          </form>
        </Card>

        <Card surface="dark" className="p-6 lg:col-span-5">
          <h2 className="text-lg font-semibold text-white">NestJS Backend Integration Status</h2>
          <p className="mt-2 text-xs leading-relaxed text-zinc-300">
            The frontend isolates all data fetching in{" "}
            <code className="rounded bg-[#17151E] px-1.5 py-0.5 text-[#B9A5F5]">
              src/services/udyam-service.ts
            </code>{" "}
            and{" "}
            <code className="rounded bg-[#17151E] px-1.5 py-0.5 text-[#B9A5F5]">
              src/services/api-client.ts
            </code>
            .
          </p>

          <div className="mt-5 space-y-3 rounded-xl border border-white/10 bg-[#17151E] p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-400">NEXT_PUBLIC_API_URL</span>
              <span className="font-mono text-[#B9A5F5]">
                {API_CONFIG.baseUrl || "Not set (Synthetic Mock Mode)"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Expected Backend Stack</span>
              <span className="text-white">NestJS · TypeScript · PostgreSQL</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Auth Enforcement</span>
              <span className="text-amber-300">Pending Backend RBAC Guards</span>
            </div>
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
