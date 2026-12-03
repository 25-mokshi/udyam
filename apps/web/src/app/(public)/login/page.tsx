"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Info, ShieldAlert } from "lucide-react";
import { Button, Card } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import type { UserRole } from "@/types/udyam";

const DEMO_ACCOUNTS: { role: UserRole; label: string; email: string; route: string }[] = [
  {
    role: "participant",
    label: "Participant",
    email: "aarav.deshmukh@example.edu",
    route: "/participant",
  },
  {
    role: "operator",
    label: "Operator",
    email: "rohan.kulkarni@udyam-demo.org",
    route: "/operator",
  },
  {
    role: "reviewer",
    label: "Reviewer",
    email: "ananya.sen@udyam-demo.org",
    route: "/reviewer",
  },
  {
    role: "admin",
    label: "Administrator",
    email: "vikram.nair@udyam-demo.org",
    route: "/admin",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { signInWithEmailPreview, signInDemoRole } = useUdyam();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>("participant");
  const [formError, setFormError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccessMsg(null);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setFormError("Password must be at least 8 characters long.");
      return;
    }

    const result = signInWithEmailPreview(email, selectedRole);
    if (!result.ok) {
      setFormError(result.message);
      return;
    }
    setSuccessMsg(result.message);
    const dest = DEMO_ACCOUNTS.find((d) => d.role === selectedRole)?.route ?? "/participant";
    setTimeout(() => router.push(dest), 450);
  };

  const handleQuickPreview = (role: UserRole, route: string) => {
    signInDemoRole(role);
    router.push(route);
  };

  return (
    <div className="bg-[#F7F6FA] py-12 sm:py-16">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <Card surface="light" className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
              UDYAM Workspace Sign-In
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#111111] sm:text-3xl">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-[#686873]">
              Enter your credentials to preview your workspace, or select a demo role on
              the right.
            </p>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#7955D9]/25 bg-[#F7F6FA] p-3.5 text-xs text-[#686873]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7955D9]" aria-hidden="true" />
              <p>
                <strong className="text-[#111111]">Frontend Preview Notice:</strong> This UI
                demonstrates login validation and role workspaces using synthetic data. Real
                authentication, password hashing, and RBAC enforcement will be provided by
                the NestJS + PostgreSQL backend.
              </p>
            </div>

            {formError ? (
              <div
                role="alert"
                className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                {formError}
              </div>
            ) : null}

            {successMsg ? (
              <div
                role="status"
                className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              >
                {successMsg}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-[#111111]">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@institution.edu"
                  className="mt-1.5 w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#686873] focus:border-[#7955D9] focus:outline-none focus:ring-2 focus:ring-[#7955D9]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-medium text-[#111111]"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-2.5 pr-11 text-sm text-[#111111] placeholder:text-[#686873] focus:border-[#7955D9] focus:outline-none focus:ring-2 focus:ring-[#7955D9]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#686873] hover:text-[#111111] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="login-role" className="block text-sm font-medium text-[#111111]">
                  Preview Workspace Role
                </label>
                <select
                  id="login-role"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                  className="mt-1.5 w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-2.5 text-sm text-[#111111] focus:border-[#7955D9] focus:outline-none focus:ring-2 focus:ring-[#7955D9]/20"
                >
                  <option value="participant">Participant (Learner / Builder)</option>
                  <option value="operator">Operator (Brief & Plan Lead)</option>
                  <option value="reviewer">Reviewer (Criteria & Feedback)</option>
                  <option value="admin">Administrator (Platform Oversight)</option>
                </select>
              </div>

              <Button type="submit" variant="primary" surface="light" size="lg" className="w-full">
                Sign In to Workspace
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-[#686873]">
              New to UDYAM?{" "}
              <Link href="/register" className="font-semibold text-[#7955D9] hover:underline">
                Create a participant or partner account
              </Link>
            </p>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-[#17151E] p-6 text-white sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B9A5F5]">
              One-Click Role Previews
            </p>
            <h2 className="mt-2 text-xl font-bold">Inspect any UDYAM dashboard</h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300">
              Jump directly into a synthetic role profile to test the end-to-end
              Skills → Evidence → Review → Portfolio workflow.
            </p>

            <div className="mt-5 space-y-3">
              {DEMO_ACCOUNTS.map((demo) => (
                <button
                  key={demo.role}
                  type="button"
                  onClick={() => handleQuickPreview(demo.role, demo.route)}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#B9A5F5]/15 bg-[#272331] p-4 text-left transition-colors hover:border-[#B9A5F5]/45 hover:bg-[#312C3E] cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{demo.label} Workspace</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#B9A5F5]">{demo.email}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#B9A5F5]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
