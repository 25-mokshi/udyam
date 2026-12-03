"use client";

import React, { useMemo, useState } from "react";
import { Search, UserPlus } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button, Card, EmptyState, Modal, StatusPill } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import type { AccountStatus, UserRole } from "@/types/udyam";

export default function AdminUsersPage() {
  const { users, updateUserRole, updateUserStatus, inviteUser } = useUdyam();
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [inviteOpen, setInviteOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState<UserRole>("participant");
  const [formError, setFormError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      const matchesRole = roleFilter === "all" || u.role === roleFilter;
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.organization.toLowerCase().includes(q);
      return matchesRole && matchesQuery;
    });
  }, [query, roleFilter, users]);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid name and email address.");
      return;
    }
    inviteUser({ name, email, organization, role });
    setName("");
    setEmail("");
    setOrganization("");
    setInviteOpen(false);
  };

  return (
    <DashboardShell
      roleScope="admin"
      pageTitle="User & Role Management"
      pageSubtitle="Manage participant, operator, reviewer, and administrator accounts across synthetic cohorts."
      headerActions={
        <Button variant="primary" surface="dark" onClick={() => setInviteOpen(true)}>
          <UserPlus className="h-4 w-4" />
          Invite User
        </Button>
      }
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, or org..."
            aria-label="Search users"
            className="w-full rounded-xl border border-[#B9A5F5]/15 bg-[#272331] py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-zinc-400 focus:border-[#7955D9] focus:outline-none"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          aria-label="Filter by role"
          className="rounded-xl border border-[#B9A5F5]/15 bg-[#272331] px-3.5 py-2.5 text-sm text-white focus:border-[#7955D9] focus:outline-none"
        >
          <option value="all">All Roles ({users.length})</option>
          <option value="participant">Participants</option>
          <option value="operator">Operators</option>
          <option value="reviewer">Reviewers</option>
          <option value="admin">Administrators</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          surface="dark"
          title="No matching user accounts"
          description="Clear search or role filters to view all platform users."
        />
      ) : (
        <Card surface="dark" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#17151E]/60 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-5 py-3.5">Organization</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Account Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {filtered.map((user) => (
                  <tr key={user.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7955D9]/25 text-xs font-bold text-[#B9A5F5]">
                          {user.avatarInitials}
                        </span>
                        <div>
                          <p className="font-semibold text-white">{user.name}</p>
                          <p className="font-mono text-xs text-zinc-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-zinc-300">{user.organization}</td>
                    <td className="px-5 py-4">
                      <select
                        value={user.role}
                        aria-label={`Role for ${user.name}`}
                        onChange={(e) =>
                          updateUserRole(user.id, e.target.value as UserRole)
                        }
                        className="rounded-lg border border-white/15 bg-[#17151E] px-2.5 py-1.5 text-xs capitalize text-white focus:border-[#7955D9] focus:outline-none"
                      >
                        <option value="participant">Participant</option>
                        <option value="operator">Operator</option>
                        <option value="reviewer">Reviewer</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <StatusPill status={user.status} surface="dark" />
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={user.status}
                        aria-label={`Account status for ${user.name}`}
                        onChange={(e) =>
                          updateUserStatus(user.id, e.target.value as AccountStatus)
                        }
                        className="rounded-lg border border-white/15 bg-[#17151E] px-2.5 py-1.5 text-xs capitalize text-white focus:border-[#7955D9] focus:outline-none"
                      >
                        <option value="active">Active</option>
                        <option value="invited">Invited</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Platform User"
        description="Provision a synthetic invitation record ready for backend onboarding."
        surface="dark"
      >
        <form onSubmit={handleInvite} className="space-y-4">
          {formError ? (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200"
            >
              {formError}
            </div>
          ) : null}
          <div>
            <label htmlFor="inv-name" className="block text-xs font-semibold text-zinc-200">
              Full Name
            </label>
            <input
              id="inv-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="inv-email" className="block text-xs font-semibold text-zinc-200">
              Email Address
            </label>
            <input
              id="inv-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inv-org" className="block text-xs font-semibold text-zinc-200">
                Organization
              </label>
              <input
                id="inv-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="inv-role" className="block text-xs font-semibold text-zinc-200">
                Assigned Role
              </label>
              <select
                id="inv-role"
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#17151E] px-3 py-2 text-sm text-white focus:border-[#7955D9] focus:outline-none"
              >
                <option value="participant">Participant</option>
                <option value="operator">Operator</option>
                <option value="reviewer">Reviewer</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" surface="dark" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" surface="dark">
              Send Invitation
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
}
