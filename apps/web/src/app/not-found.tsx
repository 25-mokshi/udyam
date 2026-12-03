import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/primitives";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6FA] px-4 text-center text-[#111111]">
      <BrandLogo theme="light" />
      <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-widest text-[#7955D9]">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">
        This UDYAM route could not be found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#686873]">
        Return to the public landing page, browse verified opportunities, or open a role
        workspace preview.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/">
          <Button variant="primary" surface="light">
            Back to Home
          </Button>
        </Link>
        <Link href="/opportunities">
          <Button variant="outline" surface="light">
            Browse Opportunities
          </Button>
        </Link>
      </div>
    </div>
  );
}
