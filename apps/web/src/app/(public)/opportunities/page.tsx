"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Search, ShieldCheck } from "lucide-react";
import { Button, Card, EmptyState, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function PublicOpportunitiesPage() {
  const { opportunities, briefs, isLoading } = useUdyam();
  const [tab, setTab] = useState<"opportunities" | "briefs">("opportunities");
  const [query, setQuery] = useState("");
  const [workMode, setWorkMode] = useState<string>("all");

  const filteredOpportunities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((opp) => {
      const matchesMode = workMode === "all" || opp.workMode === workMode;
      const matchesQuery =
        !q ||
        opp.title.toLowerCase().includes(q) ||
        opp.organization.toLowerCase().includes(q) ||
        opp.skills.some((s) => s.toLowerCase().includes(q));
      return matchesMode && matchesQuery;
    });
  }, [opportunities, query, workMode]);

  const filteredBriefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return briefs.filter((brief) => {
      const matchesQuery =
        !q ||
        brief.title.toLowerCase().includes(q) ||
        brief.clientName.toLowerCase().includes(q) ||
        brief.skillsRequired.some((s) => s.toLowerCase().includes(q));
      return matchesQuery && brief.status !== "archived";
    });
  }, [briefs, query]);

  return (
    <div className="bg-[#F7F6FA] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#111111]/8 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
                SDG 08 Public Directory · Synthetic Sample Listings
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">
                Verified Opportunities & Client Briefs
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[#686873]">
                Explore outcome-driven client briefs to earn proof of work, or browse
                verified apprenticeships and micro-contracts unlocked by approved submissions.
              </p>
            </div>
            <Link href="/register">
              <Button variant="primary" surface="light">
                Register to Apply
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-[#111111]/8 pt-6 md:flex-row md:items-center md:justify-between">
            <div className="inline-flex rounded-xl bg-[#F7F6FA] p-1">
              <button
                type="button"
                onClick={() => setTab("opportunities")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  tab === "opportunities"
                    ? "bg-white text-[#111111] shadow-xs"
                    : "text-[#686873] hover:text-[#111111]"
                }`}
              >
                Verified Opportunities ({opportunities.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("briefs")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  tab === "briefs"
                    ? "bg-white text-[#111111] shadow-xs"
                    : "text-[#686873] hover:text-[#111111]"
                }`}
              >
                Client Brief Catalogue ({briefs.length})
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#686873]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by title, org, or skill..."
                  aria-label="Filter directory"
                  className="w-full rounded-xl border border-[#111111]/12 bg-white py-2 pl-9 pr-3 text-sm text-[#111111] placeholder:text-[#686873] focus:border-[#7955D9] focus:outline-none"
                />
              </div>

              {tab === "opportunities" ? (
                <select
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value)}
                  aria-label="Filter by work mode"
                  className="rounded-xl border border-[#111111]/12 bg-white px-3 py-2 text-sm text-[#111111] focus:border-[#7955D9] focus:outline-none"
                >
                  <option value="all">All Work Modes</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-8">
          {isLoading ? (
            <div className="grid gap-5 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-56 animate-pulse rounded-2xl bg-white p-6" />
              ))}
            </div>
          ) : tab === "opportunities" ? (
            filteredOpportunities.length === 0 ? (
              <EmptyState
                surface="light"
                title="No matching opportunities"
                description="Try clearing your search query or switching work mode filters."
                action={
                  <Button
                    variant="outline"
                    surface="light"
                    onClick={() => {
                      setQuery("");
                      setWorkMode("all");
                    }}
                  >
                    Reset Filters
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredOpportunities.map((opp) => (
                  <Card key={opp.id} surface="light" interactive className="flex flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#7955D9]/10 px-2.5 py-1 text-xs font-semibold text-[#5C3BB8]">
                          {opp.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Verified Partner
                        </span>
                      </div>
                      <h2 className="mt-4 text-lg font-bold text-[#111111]">{opp.title}</h2>
                      <p className="mt-1 text-xs font-medium text-[#686873]">{opp.organization}</p>
                      <p className="mt-2 inline-flex items-center gap-1 text-xs text-[#686873]">
                        <MapPin className="h-3.5 w-3.5" />
                        {opp.location} ({opp.workMode})
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#686873]">{opp.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {opp.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded-md bg-[#F7F6FA] px-2 py-0.5 text-xs text-[#111111]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[#111111]/8 pt-4">
                      <div>
                        <p className="text-[11px] text-[#686873]">Proof threshold</p>
                        <p className="text-xs font-semibold text-[#111111]">
                          {opp.requiredProofCount} approved brief(s)
                        </p>
                      </div>
                      <Link href={`/opportunities/${opp.id}`}>
                        <Button variant="secondary" surface="light" size="sm">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            )
          ) : filteredBriefs.length === 0 ? (
            <EmptyState
              surface="light"
              title="No matching client briefs"
              description="Try another keyword or inspect verified opportunities."
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredBriefs.map((brief) => (
                <Card key={brief.id} surface="light" interactive className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#7955D9]">
                        {brief.code} · {brief.sdgTag}
                      </span>
                      <StatusPill status={brief.status} surface="light" />
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-[#111111]">{brief.title}</h2>
                    <p className="mt-1 text-xs font-medium text-[#686873]">
                      {brief.clientName} · {brief.sector}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#686873]">{brief.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {brief.skillsRequired.map((s) => (
                        <span
                          key={s}
                          className="rounded-md bg-[#F7F6FA] px-2 py-0.5 text-xs text-[#111111]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#111111]/8 pt-4 text-xs">
                    <span className="font-medium text-[#111111]">
                      {brief.durationWeeks} weeks · {brief.stipendOrCredit}
                    </span>
                    <Link href={`/opportunities/${brief.id}`}>
                      <Button variant="primary" surface="light" size="sm">
                        Inspect Criteria
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
