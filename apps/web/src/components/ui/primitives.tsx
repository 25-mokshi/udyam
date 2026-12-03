"use client";

import React, { useEffect } from "react";
import { AlertTriangle, Inbox, Loader2, RefreshCw, X } from "lucide-react";

export type SurfaceTheme = "light" | "dark";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  surface?: SurfaceTheme;
  isLoading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  surface = "dark",
  isLoading = false,
  className = "",
  disabled,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs gap-1.5 rounded-lg",
    md: "px-4 py-2.5 text-sm gap-2 rounded-xl",
    lg: "px-6 py-3.5 text-base gap-2.5 rounded-xl",
  }[size];

  const variantClasses = {
    primary:
      "bg-[#7955D9] text-white hover:bg-[#6744C6] focus-visible:ring-[#B9A5F5] shadow-sm",
    secondary:
      surface === "dark"
        ? "bg-[#312C3E] text-[#B9A5F5] hover:bg-[#3B354B] border border-[#B9A5F5]/20"
        : "bg-[#F7F6FA] text-[#111111] hover:bg-[#ECE9F6] border border-[#111111]/10",
    outline:
      surface === "dark"
        ? "bg-transparent text-white border border-white/15 hover:bg-white/5 hover:border-[#B9A5F5]/40"
        : "bg-white text-[#111111] border border-[#111111]/15 hover:bg-[#F7F6FA]",
    ghost:
      surface === "dark"
        ? "bg-transparent text-[#B9A5F5] hover:bg-white/5"
        : "bg-transparent text-[#686873] hover:text-[#111111] hover:bg-[#F7F6FA]",
    danger:
      "bg-rose-600 text-white hover:bg-rose-500 focus-visible:ring-rose-300",
  }[variant];

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${sizeClasses} ${variantClasses} ${className}`}
      {...rest}
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

interface CardProps {
  children: React.ReactNode;
  surface?: SurfaceTheme;
  className?: string;
  interactive?: boolean;
}

export function Card({
  children,
  surface = "dark",
  className = "",
  interactive = false,
}: CardProps) {
  const base =
    surface === "dark"
      ? "bg-[#272331] border border-[#B9A5F5]/14 text-white"
      : "bg-white border border-[#111111]/8 text-[#111111] shadow-[0_1px_3px_rgba(17,17,17,0.04)]";
  const hover = interactive
    ? surface === "dark"
      ? "transition-all duration-200 hover:border-[#B9A5F5]/35 hover:-translate-y-0.5"
      : "transition-all duration-200 hover:border-[#7955D9]/35 hover:shadow-[0_10px_28px_rgba(121,85,217,0.08)] hover:-translate-y-0.5"
    : "";
  return <div className={`rounded-2xl ${base} ${hover} ${className}`}>{children}</div>;
}

type StatusTone = "violet" | "emerald" | "amber" | "rose" | "slate" | "sky";

const STATUS_STYLE_MAP: Record<
  string,
  { label: string; tone: StatusTone }
> = {
  open: { label: "Open for Applications", tone: "emerald" },
  in_progress: { label: "In Progress", tone: "violet" },
  completed: { label: "Completed", tone: "sky" },
  draft: { label: "Draft", tone: "slate" },
  archived: { label: "Archived", tone: "slate" },
  not_started: { label: "Not Started", tone: "slate" },
  submitted: { label: "Submitted for Review", tone: "amber" },
  pending_review: { label: "Pending Review", tone: "amber" },
  revision_requested: { label: "Revision Requested", tone: "rose" },
  approved: { label: "Approved", tone: "emerald" },
  pending: { label: "Pending", tone: "amber" },
  shortlisted: { label: "Shortlisted", tone: "sky" },
  assigned: { label: "Assigned", tone: "emerald" },
  declined: { label: "Declined", tone: "rose" },
  active: { label: "Active", tone: "emerald" },
  in_review: { label: "In Review", tone: "amber" },
  onboarding: { label: "Onboarding", tone: "sky" },
  invited: { label: "Invited", tone: "amber" },
  suspended: { label: "Suspended", tone: "rose" },
  granted: { label: "Consent Granted", tone: "emerald" },
  pending_consent: { label: "Awaiting Consent", tone: "amber" },
  restricted: { label: "Restricted", tone: "rose" },
};

const TONE_CLASSES_DARK: Record<StatusTone, string> = {
  violet: "bg-[#7955D9]/20 text-[#B9A5F5] border-[#7955D9]/40",
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  slate: "bg-white/10 text-zinc-300 border-white/15",
  sky: "bg-sky-500/15 text-sky-300 border-sky-500/30",
};

const TONE_CLASSES_LIGHT: Record<StatusTone, string> = {
  violet: "bg-[#7955D9]/10 text-[#5C3BB8] border-[#7955D9]/25",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
  slate: "bg-[#F7F6FA] text-[#686873] border-[#111111]/10",
  sky: "bg-sky-50 text-sky-700 border-sky-200",
};

export function StatusPill({
  status,
  surface = "dark",
  labelOverride,
}: {
  status: string;
  surface?: SurfaceTheme;
  labelOverride?: string;
}) {
  const entry = STATUS_STYLE_MAP[status] ?? {
    label: status.replace(/_/g, " "),
    tone: "slate" as StatusTone,
  };
  const palette = surface === "dark" ? TONE_CLASSES_DARK : TONE_CLASSES_LIGHT;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${palette[entry.tone]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {labelOverride ?? entry.label}
    </span>
  );
}

export function ProgressBar({
  value,
  label,
  surface = "dark",
}: {
  value: number;
  label?: string;
  surface?: SurfaceTheme;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      {label ? (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className={surface === "dark" ? "text-zinc-300" : "text-[#686873]"}>{label}</span>
          <span className={`font-mono font-medium ${surface === "dark" ? "text-[#B9A5F5]" : "text-[#7955D9]"}`}>
            {clamped}%
          </span>
        </div>
      ) : null}
      <div
        className={`h-2 w-full overflow-hidden rounded-full ${
          surface === "dark" ? "bg-white/10" : "bg-[#ECE9F6]"
        }`}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-[#7955D9] transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  surface = "dark",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  surface?: SurfaceTheme;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="udyam-modal-title"
      onClick={onClose}
    >
      <div
        className={`max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-6 shadow-2xl ${
          surface === "dark"
            ? "bg-[#272331] border-[#B9A5F5]/20 text-white dark-scrollbar"
            : "bg-white border-[#111111]/10 text-[#111111]"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="udyam-modal-title" className="text-lg font-semibold">
              {title}
            </h2>
            {description ? (
              <p className={`mt-1 text-sm ${surface === "dark" ? "text-zinc-300" : "text-[#686873]"}`}>
                {description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
              surface === "dark"
                ? "text-zinc-400 hover:bg-white/10 hover:text-white"
                : "text-[#686873] hover:bg-[#F7F6FA] hover:text-[#111111]"
            }`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  surface = "dark",
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  surface?: SurfaceTheme;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center ${
        surface === "dark"
          ? "border-[#B9A5F5]/20 bg-[#272331]/50 text-white"
          : "border-[#111111]/15 bg-[#F7F6FA] text-[#111111]"
      }`}
    >
      <div
        className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${
          surface === "dark" ? "bg-[#7955D9]/20 text-[#B9A5F5]" : "bg-[#7955D9]/10 text-[#7955D9]"
        }`}
      >
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className={`mt-1 max-w-md text-sm ${surface === "dark" ? "text-zinc-300" : "text-[#686873]"}`}>
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
  surface = "dark",
}: {
  message: string;
  onRetry?: () => void;
  surface?: SurfaceTheme;
}) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-center justify-center rounded-2xl border px-6 py-10 text-center ${
        surface === "dark"
          ? "border-rose-500/30 bg-rose-950/20 text-white"
          : "border-rose-200 bg-rose-50 text-[#111111]"
      }`}
    >
      <AlertTriangle className="mb-3 h-8 w-8 text-rose-400" aria-hidden="true" />
      <h3 className="text-base font-semibold">Unable to Load Workspace Data</h3>
      <p className={`mt-1 max-w-md text-sm ${surface === "dark" ? "text-zinc-300" : "text-[#686873]"}`}>
        {message}
      </p>
      {onRetry ? (
        <Button onClick={onRetry} variant="secondary" surface={surface} className="mt-4">
          <RefreshCw className="h-4 w-4" />
          Retry
        </Button>
      ) : null}
    </div>
  );
}

export function LoadingSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4 md:grid-cols-3" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="h-36 animate-pulse rounded-2xl border border-[#B9A5F5]/10 bg-[#272331]/80 p-5"
        >
          <div className="h-4 w-24 rounded bg-white/10" />
          <div className="mt-4 h-5 w-3/4 rounded bg-white/10" />
          <div className="mt-3 h-3 w-1/2 rounded bg-white/10" />
        </div>
      ))}
    </div>
  );
}
