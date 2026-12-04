"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Eye, EyeOff, Info, ShieldAlert } from "lucide-react";
import { Button, Card } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";
import type { UserRole } from "@/types/udyam";

interface FieldErrors {
  name?: string;
  email?: string;
  organization?: string;
  password?: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const { registerPreviewUser } = useUdyam();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState<Extract<UserRole, "participant" | "operator" | "reviewer">>(
    "participant"
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please provide a valid email address.";
    }
    if (organization.trim().length < 2) {
      nextErrors.organization = "Please enter your institution, college, or organization.";
    }
    if (password.length < 8 || !/\d/.test(password)) {
      nextErrors.password = "Password must be at least 8 characters and include a number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    if (!validate()) return;

    const result = registerPreviewUser({
      name,
      email,
      organization,
      role,
    });
    if (result.ok) {
      setSuccessMsg(result.message);
      const dest =
        role === "participant"
          ? "/participant"
          : role === "operator"
          ? "/operator"
          : "/reviewer";
      setTimeout(() => router.push(dest), 600);
    }
  };

  return (
    <div className="bg-[#F7F6FA] py-12 sm:py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <Card surface="light" className="p-6 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
            Onboarding · UN SDG 08 Platform
          </p>
          <h1 className="mt-2 text-2xl font-bold text-[#111111] sm:text-3xl">
            Create your UDYAM account
          </h1>
          <p className="mt-2 text-sm text-[#686873]">
            Start discovering verified client briefs or onboarding as an operator or reviewer.
          </p>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#7955D9]/25 bg-[#F7F6FA] p-3.5 text-xs text-[#686873]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7955D9]" aria-hidden="true" />
            <p>
              Registration here creates a temporary in-browser preview profile. Production
              account creation, email verification, and role permissions will be enforced by
              the NestJS backend.
            </p>
          </div>

          {successMsg ? (
            <div
              role="status"
              className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {successMsg}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label htmlFor="reg-name" className="block text-sm font-medium text-[#111111]">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Priya Sharma"
                className="mt-1.5 w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-2.5 text-sm text-[#111111] focus:border-[#7955D9] focus:outline-none focus:ring-2 focus:ring-[#7955D9]/20"
              />
              {errors.name ? (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <ShieldAlert className="h-3.5 w-3.5" /> {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-[#111111]">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya@university.edu"
                className="mt-1.5 w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-2.5 text-sm text-[#111111] focus:border-[#7955D9] focus:outline-none focus:ring-2 focus:ring-[#7955D9]/20"
              />
              {errors.email ? (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <ShieldAlert className="h-3.5 w-3.5" /> {errors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="reg-org" className="block text-sm font-medium text-[#111111]">
                Institution or Organization
              </label>
              <input
                id="reg-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g., National Skill Training Institute / Civic Partner"
                className="mt-1.5 w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-2.5 text-sm text-[#111111] focus:border-[#7955D9] focus:outline-none focus:ring-2 focus:ring-[#7955D9]/20"
              />
              {errors.organization ? (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <ShieldAlert className="h-3.5 w-3.5" /> {errors.organization}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="reg-role" className="block text-sm font-medium text-[#111111]">
                Intended Role
              </label>
              <select
                id="reg-role"
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as "participant" | "operator" | "reviewer")
                }
                className="mt-1.5 w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-2.5 text-sm text-[#111111] focus:border-[#7955D9] focus:outline-none focus:ring-2 focus:ring-[#7955D9]/20"
              >
                <option value="participant">
                  Participant — Discover briefs, deliver milestones & build portfolio
                </option>
                <option value="operator">
                  Operator — Author client briefs & manage cohort delivery
                </option>
                <option value="reviewer">
                  Reviewer — Evaluate evidence & verify acceptance criteria
                </option>
              </select>
              <p className="mt-1 text-xs text-[#686873]">
                Elevated roles (Operator / Reviewer / Admin) require backend approval in
                production.
              </p>
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-sm font-medium text-[#111111]">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters with 1 number"
                  className="w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-2.5 pr-11 text-sm text-[#111111] focus:border-[#7955D9] focus:outline-none focus:ring-2 focus:ring-[#7955D9]/20"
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
              {errors.password ? (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                  <ShieldAlert className="h-3.5 w-3.5" /> {errors.password}
                </p>
              ) : null}
            </div>

            <Button type="submit" variant="primary" surface="light" size="lg" className="w-full">
              Create Preview Account
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#686873]">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-[#7955D9] hover:underline">
              Sign in here
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
