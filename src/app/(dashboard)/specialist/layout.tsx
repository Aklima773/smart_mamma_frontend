import type { ReactNode } from "react";
import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard userRoles={["SPECIALIST"]}>
      <DashboardShell role="SPECIALIST">{children}</DashboardShell>
    </RoleGuard>
  );
}
