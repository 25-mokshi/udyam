"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/primitives";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#roles", label: "Workspaces" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/#portfolio-showcase", label: "Showcase" },
];

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#111111]/6 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo theme="light" />

        <nav className="hidden items-center gap-7 md:flex" aria-label="Public Navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#686873] transition-colors hover:text-[#111111]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link href="/login">
            <Button variant="ghost" surface="light" size="sm" className="px-4 text-sm font-medium text-[#111111]">
              Login
            </Button>
          </Link>
          <Link href="/register">
            <Button
              variant="primary"
              surface="light"
              size="sm"
              className="rounded-full bg-[#111111] px-5 py-2 text-sm hover:bg-[#7955D9]"
            >
              Sign Up
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-xl border border-[#111111]/10 p-2 text-[#111111] md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#111111]/8 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#111111] hover:bg-[#F7F6FA]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#111111]/8 pt-3">
              <Link href="/login" onClick={() => setMobileOpen(false)}>
                <Button variant="outline" surface="light" className="w-full rounded-full">
                  Login
                </Button>
              </Link>
              <Link href="/register" onClick={() => setMobileOpen(false)}>
                <Button variant="primary" surface="light" className="w-full rounded-full">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
