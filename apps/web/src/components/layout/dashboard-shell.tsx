"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  BarChart3,
  Bell,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  FilePlus2,
  FolderGit2,
  History,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  MessageSquareText,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ErrorState, LoadingSkeleton } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import type { UserRole } from "@/types/udyam";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const ROLE_META: Record<
  UserRole,
  { label: string; homePath: string; description: string }
> = {
  participant: {
    label: "Participant",
    homePath: "/participant",
    description: "Discover briefs, deliver milestones, submit evidence & build portfolio",
  },
  operator: {
    label: "Operator",
    homePath: "/operator",
    description: "Create briefs, review applications, assign work & plan milestones",
  },
  reviewer: {
    label: "Reviewer",
    homePath: "/reviewer",
    description: "Evaluate evidence, inspect criteria & approve portfolio readiness",
  },
  admin: {
    label: "Administrator",
    homePath: "/admin",
    description: "Manage users, role governance, SDG 08 reports & platform settings",
  },
};

export function DashboardShell({
  roleScope,
  pageTitle,
  pageSubtitle,
  headerActions,
  children,
}: {
  roleScope: UserRole;
  pageTitle: string;
  pageSubtitle?: string;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    isLoading,
    error,
    reloadBootstrap,
    activeUser,
    signInDemoRole,
    signOut,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    evidence,
    applications,
    briefs,
    opportunities,
  } = useUdyam();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const pendingEvidenceCount = evidence.filter((e) => e.status === "pending_review").length;
  const pendingAppsCount = applications.filter((a) => a.status === "pending").length;

  const navItems: NavItem[] = useMemo(() => {
    switch (roleScope) {
      case "participant":
        return [
          { href: "/participant", label: "Overview", icon: LayoutDashboard },
          { href: "/participant/briefs", label: "Client Briefs", icon: Compass },
          { href: "/participant/projects", label: "My Projects & Milestones", icon: FolderGit2 },
          { href: "/participant/feedback", label: "Reviewer Feedback", icon: MessageSquareText },
          { href: "/participant/portfolio", label: "Proof Portfolio", icon: Award },
          { href: "/participant/opportunities", label: "Verified Opportunities", icon: Briefcase },
        ];
      case "operator":
        return [
          { href: "/operator", label: "Operator Overview", icon: LayoutDashboard },
          { href: "/operator/briefs", label: "Client Briefs", icon: FilePlus2 },
          {
            href: "/operator/assignments",
            label: "Applications & Teams",
            icon: Users,
            badge: pendingAppsCount > 0 ? String(pendingAppsCount) : undefined,
          },
          { href: "/operator/plans", label: "Plans & Milestones", icon: ListChecks },
        ];
      case "reviewer":
        return [
          { href: "/reviewer", label: "Reviewer Overview", icon: LayoutDashboard },
          {
            href: "/reviewer/queue",
            label: "Review Queue",
            icon: ClipboardCheck,
            badge: pendingEvidenceCount > 0 ? String(pendingEvidenceCount) : undefined,
          },
          { href: "/reviewer/history", label: "Review History", icon: History },
        ];
      case "admin":
        return [
          { href: "/admin", label: "Admin Overview", icon: LayoutDashboard },
          { href: "/admin/users", label: "Users & Roles", icon: Users },
          { href: "/admin/reports", label: "Oversight & Reports", icon: BarChart3 },
          { href: "/admin/settings", label: "Platform Config", icon: Settings },
        ];
    }
  }, [pendingAppsCount, pendingEvidenceCount, roleScope]);

  const roleNotifications = useMemo(
    () =>
      notifications.filter(
        (n) => n.roleTarget === roleScope || n.roleTarget === "all"
      ),
    [notifications, roleScope]
  );

  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const briefMatches = briefs
      .filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.clientName.toLowerCase().includes(q) ||
          b.code.toLowerCase().includes(q)
      )
      .slice(0, 4)
      .map((b) => ({
        id: b.id,
        label: b.title,
        meta: `${b.code} · Brief`,
        href: roleScope === "operator" ? "/operator/briefs" : "/participant/briefs",
      }));
    const oppMatches = opportunities
      .filter(
        (o) =>
          o.title.toLowerCase().includes(q) ||
          o.organization.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((o) => ({
        id: o.id,
        label: o.title,
        meta: `${o.type} · Opportunity`,
        href: "/participant/opportunities",
      }));
    return [...briefMatches, ...oppMatches];
  }, [briefs, opportunities, roleScope, searchQuery]);

  const handleSwitchRole = (nextRole: UserRole) => {
    signInDemoRole(nextRole);
    setProfileMenuOpen(false);
    setMobileNavOpen(false);
    router.push(ROLE_META[nextRole].homePath);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#17151E] px-4 py-5 text-white">
      <div>
        <div className="flex items-center justify-between px-2">
          <BrandLogo theme="dark" href="/" />
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-[#B9A5F5]/15 bg-[#272331]/80 p-3">
          <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-[#B9A5F5]">
            <span>Active Workspace</span>
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <p className="mt-1 text-sm font-semibold text-white">{ROLE_META[roleScope].label}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
            {ROLE_META[roleScope].description}
          </p>
        </div>

        <nav className="mt-6 space-y-1" aria-label={`${ROLE_META[roleScope].label} Navigation`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#7955D9] text-white shadow-sm"
                    : "text-zinc-300 hover:bg-[#272331] hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${isActive ? "text-white" : "text-[#B9A5F5]"}`}
                    aria-hidden="true"
                  />
                  {item.label}
                </span>
                {item.badge ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#7955D9]/25 text-[#B9A5F5]"
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Preview Other Roles
          </p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {(["participant", "operator", "reviewer", "admin"] as UserRole[]).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => handleSwitchRole(role)}
                className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium capitalize transition-colors cursor-pointer ${
                  role === roleScope
                    ? "border border-[#B9A5F5]/40 bg-[#7955D9]/20 text-[#B9A5F5]"
                    : "border border-white/8 bg-[#272331]/60 text-zinc-300 hover:bg-[#272331] hover:text-white"
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
        <div className="rounded-xl border border-[#B9A5F5]/15 bg-[#272331] p-3 text-xs text-zinc-300">
          <div className="flex items-center gap-1.5 font-semibold text-[#B9A5F5]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Frontend Preview Mode</span>
          </div>
          <p className="mt-1 leading-relaxed text-zinc-400">
            Synthetic data active. Backend enforcement & auth will run on NestJS + PostgreSQL.
          </p>
        </div>
        <Link
          href="/opportunities"
          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-[#272331] hover:text-white"
        >
          <span>Public Opportunity Site</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#17151E] text-white">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-[#B9A5F5]/12 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] border-r border-[#B9A5F5]/15">
            {sidebarContent}
          </div>
        </div>
      ) : null}

      {/* Main Column */}
      <div className="flex min-h-screen flex-col lg:pl-72">
        {/* Topbar */}
        <header className="sticky top-0 z-20 border-b border-[#B9A5F5]/12 bg-[#17151E]/90 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation sidebar"
                className="rounded-xl border border-white/10 bg-[#272331] p-2 text-zinc-200 hover:bg-[#312C3E] lg:hidden cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Global Quick Search */}
              <div className="relative w-56 sm:w-80">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search briefs, codes, opportunities..."
                  aria-label="Search workspace"
                  className="w-full rounded-xl border border-[#B9A5F5]/15 bg-[#272331] py-2 pl-9 pr-3 text-sm text-white placeholder:text-zinc-400 focus:border-[#7955D9] focus:outline-none focus:ring-1 focus:ring-[#7955D9]"
                />
                {searchResults.length > 0 ? (
                  <div className="absolute left-0 right-0 top-full z-40 mt-2 rounded-xl border border-[#B9A5F5]/20 bg-[#272331] p-2 shadow-2xl">
                    {searchResults.map((result) => (
                      <Link
                        key={result.id}
                        href={result.href}
                        onClick={() => setSearchQuery("")}
                        className="block rounded-lg px-3 py-2 text-sm hover:bg-[#312C3E]"
                      >
                        <p className="font-medium text-white">{result.label}</p>
                        <p className="text-xs text-[#B9A5F5]">{result.meta}</p>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Notifications */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotificationsOpen((prev) => !prev);
                    setProfileMenuOpen(false);
                  }}
                  aria-label="Toggle notifications"
                  aria-expanded={notificationsOpen}
                  className="relative rounded-xl border border-[#B9A5F5]/15 bg-[#272331] p-2.5 text-zinc-200 transition-colors hover:border-[#B9A5F5]/35 hover:text-white cursor-pointer"
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 ? (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#7955D9] text-[10px] font-bold text-white">
                      {unreadCount}
                    </span>
                  ) : null}
                </button>

                {notificationsOpen ? (
                  <div className="absolute right-0 top-full z-40 mt-2 w-80 rounded-2xl border border-[#B9A5F5]/20 bg-[#272331] p-4 shadow-2xl sm:w-96">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <h3 className="text-sm font-semibold">Notifications</h3>
                      {unreadCount > 0 ? (
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="text-xs font-medium text-[#B9A5F5] hover:text-white cursor-pointer"
                        >
                          Mark all read
                        </button>
                      ) : null}
                    </div>
                    <div className="mt-3 max-h-72 space-y-2 overflow-y-auto dark-scrollbar">
                      {roleNotifications.length === 0 ? (
                        <p className="py-6 text-center text-xs text-zinc-400">
                          No notifications for {ROLE_META[roleScope].label}.
                        </p>
                      ) : (
                        roleNotifications.map((item) => (
                          <Link
                            key={item.id}
                            href={item.href}
                            onClick={() => {
                              markNotificationRead(item.id);
                              setNotificationsOpen(false);
                            }}
                            className={`block rounded-xl border p-3 transition-colors ${
                              item.read
                                ? "border-white/5 bg-[#17151E]/60 text-zinc-300"
                                : "border-[#7955D9]/40 bg-[#7955D9]/15 text-white"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold">{item.title}</span>
                              <span className="text-[11px] text-zinc-400">{item.timestamp}</span>
                            </div>
                            <p className="mt-1 text-xs text-zinc-300">{item.message}</p>
                          </Link>
                        ))
                      )}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen((prev) => !prev);
                    setNotificationsOpen(false);
                  }}
                  aria-expanded={profileMenuOpen}
                  className="flex items-center gap-2.5 rounded-xl border border-[#B9A5F5]/15 bg-[#272331] px-3 py-1.5 text-left transition-colors hover:border-[#B9A5F5]/35 cursor-pointer"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7955D9] text-xs font-bold text-white">
                    {activeUser.avatarInitials}
                  </span>
                  <span className="hidden sm:block">
                    <span className="block text-xs font-semibold text-white">
                      {activeUser.name}
                    </span>
                    <span className="block text-[11px] capitalize text-[#B9A5F5]">
                      {roleScope} Workspace
                    </span>
                  </span>
                  <ChevronDown className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                </button>

                {profileMenuOpen ? (
                  <div className="absolute right-0 top-full z-40 mt-2 w-64 rounded-2xl border border-[#B9A5F5]/20 bg-[#272331] p-3 shadow-2xl">
                    <div className="border-b border-white/10 pb-3">
                      <p className="text-sm font-semibold text-white">{activeUser.name}</p>
                      <p className="text-xs text-zinc-400">{activeUser.email}</p>
                      <p className="mt-1 text-[11px] text-[#B9A5F5]">{activeUser.organization}</p>
                    </div>
                    <div className="mt-2 space-y-1">
                      {(["participant", "operator", "reviewer", "admin"] as UserRole[]).map(
                        (role) => (
                          <button
                            key={role}
                            type="button"
                            onClick={() => handleSwitchRole(role)}
                            className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium capitalize text-zinc-200 hover:bg-white/10 cursor-pointer"
                          >
                            <span>Switch to {role}</span>
                            {role === roleScope ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#B9A5F5]" />
                            ) : null}
                          </button>
                        )
                      )}
                    </div>
                    <div className="mt-2 border-t border-white/10 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          signOut();
                          setProfileMenuOpen(false);
                          router.push("/login");
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Exit Preview Session
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 py-7 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#B9A5F5]/25 bg-[#272331] px-3 py-1 text-[11px] font-medium text-[#B9A5F5]">
                  <span>UN SDG 08 · {ROLE_META[roleScope].label}</span>
                  <span className="text-zinc-500">•</span>
                  <span>Synthetic Demo Data</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {pageTitle}
                </h1>
                {pageSubtitle ? (
                  <p className="mt-1.5 max-w-2xl text-sm text-zinc-300">{pageSubtitle}</p>
                ) : null}
              </div>
              {headerActions ? <div className="flex flex-wrap items-center gap-3">{headerActions}</div> : null}
            </div>

            {isLoading ? (
              <LoadingSkeleton count={3} />
            ) : error ? (
              <ErrorState message={error} onRetry={reloadBootstrap} surface="dark" />
            ) : (
              children
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
