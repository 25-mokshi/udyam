"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";

const NAV_LINKS = [
  { href: "/opportunities", label: "Explore" },
  { href: "/#how-it-works", label: "How it works" },
];

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0d0b16]/85 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <BrandLogo theme="dark" />
        <nav className="hidden items-center gap-9 md:flex" aria-label="Public navigation">
          {NAV_LINKS.map((item) => <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-300 transition hover:text-white">{item.label}</Link>)}
          <a href="#how-it-works" className="text-sm font-medium text-slate-300 transition hover:text-white">For teams</a>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/[0.06]">Sign in</Link>
          <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500">Get started <span aria-hidden="true">→</span></Link>
        </div>
        <button type="button" onClick={() => setMobileOpen((prev) => !prev)} aria-expanded={mobileOpen} aria-label="Toggle navigation menu" className="inline-flex items-center justify-center rounded-xl border border-white/10 p-2 text-white md:hidden">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {mobileOpen && <div className="border-t border-white/[0.08] bg-[#12101c] px-5 py-4 md:hidden"><div className="flex flex-col gap-2">
        {NAV_LINKS.map((item) => <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/[0.06]">{item.label}</Link>)}
        <Link href="/login" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/[0.06]">Sign in</Link>
        <Link href="/register" onClick={() => setMobileOpen(false)} className="mt-1 rounded-lg bg-violet-600 px-3 py-3 text-center text-sm font-semibold text-white">Get started</Link>
      </div></div>}
    </header>
  );
}
