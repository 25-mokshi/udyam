import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";

export function PublicFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0a0911] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <BrandLogo theme="dark" />
          <p className="mt-3 max-w-sm text-xs leading-5 text-slate-500">A place to discover projects, collaborate, and make your work count.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-400">
          <Link href="/opportunities" className="transition hover:text-white">Explore</Link>
          <Link href="/#how-it-works" className="transition hover:text-white">How it works</Link>
          <Link href="/login" className="transition hover:text-white">Sign in</Link>
          <Link href="/register" className="transition hover:text-white">Get started</Link>
        </div>
        <p className="text-xs text-slate-600">© 2026 UDYAM</p>
      </div>
    </footer>
  );
}
