import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#111111]/8 bg-[#F7F6FA] text-[#111111]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <BrandLogo theme="light" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#686873]">
              UDYAM connects skills, verified client briefs, structured milestones, and
              expert review into consent-based proof of work aligned with UN SDG 08:
              Decent Work and Economic Growth.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#7955D9]/20 bg-white px-3 py-1 text-xs font-medium text-[#5C3BB8]">
              Synthetic Development Preview · Ready for NestJS + PostgreSQL API
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#686873]">
              <li>
                <Link href="/opportunities" className="hover:text-[#7955D9]">
                  Verified Opportunities
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-[#7955D9]">
                  Delivery Workflow
                </Link>
              </li>
              <li>
                <Link href="/#roles" className="hover:text-[#7955D9]">
                  Workspace Roles
                </Link>
              </li>
              <li>
                <Link href="/#portfolio-showcase" className="hover:text-[#7955D9]">
                  Portfolio Evidence
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
              Workspaces
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#686873]">
              <li>
                <Link href="/participant" className="hover:text-[#7955D9]">
                  Participant Portal
                </Link>
              </li>
              <li>
                <Link href="/operator" className="hover:text-[#7955D9]">
                  Operator Console
                </Link>
              </li>
              <li>
                <Link href="/reviewer" className="hover:text-[#7955D9]">
                  Reviewer Queue
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#7955D9]">
                  Administration
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#111111]/8 pt-8 text-xs text-[#686873] sm:flex-row sm:items-center">
          <p>© 2026 UDYAM Platform Preview. Built for UN SDG 08: Decent Work & Economic Growth.</p>
          <p>Sample projects and partner metrics shown are synthetic development data.</p>
        </div>
      </div>
    </footer>
  );
}
