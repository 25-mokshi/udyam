"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { LoadingSkeleton } from "@/components/ui/primitives";
import { useUdyam } from "@/context/udyam-context";

export default function DashboardRedirectPage() {
  const router = useRouter();
  const { activeUser } = useUdyam();

  useEffect(() => {
    router.replace(`/${activeUser.role}`);
  }, [activeUser.role, router]);

  return (
    <DashboardShell
      roleScope={activeUser.role}
      pageTitle="Routing to Workspace..."
      pageSubtitle="Loading your active role workspace."
    >
      <LoadingSkeleton count={3} />
    </DashboardShell>
  );
}
