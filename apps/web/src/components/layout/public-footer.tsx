import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#111111]/8 bg-[#F7F6FA] text-[#111111]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <BrandLogo theme="light" />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#686873]">
              Turn practical work into verified proof. Briefs, milestones, expert review,
              and consent-first portfolios in one simple platform.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#686873]">
              <li>
                <Link href="/opportunities" className="hover:text-[#7955D9]">
                  Opportunities
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-[#7955D9]">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#roles" className="hover:text-[#7955D9]">
                  Workspaces
                </Link>
              </li>
              <li>
                <Link href="/#portfolio-showcase" className="hover:text-[#7955D9]">
                  Proof Showcase
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
              Dashboards
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#686873]">
              <li>
                <Link href="/participant" className="hover:text-[#7955D9]">
                  Participant
                </Link>
              </li>
              <li>
                <Link href="/operator" className="hover:text-[#7955D9]">
                  Operator
                </Link>
              </li>
              <li>
                <Link href="/reviewer" className="hover:text-[#7955D9]">
                  Reviewer
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#7955D9]">
                  Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#111111]/8 pt-6 text-xs text-[#686873] sm:flex-row sm:items-center">
          <p>© 2026 UDYAM. Skills-to-Portfolio & Client Delivery Platform.</p>
          <p>Sample projects and metrics shown are synthetic preview data.</p>
        </div>
      </div>
    </footer>
  );
}
