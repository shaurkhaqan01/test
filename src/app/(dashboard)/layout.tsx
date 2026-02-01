"use client";

import { AuthGuard } from "@/auth/guard/auth-guard";
import { DashboardLayout } from "@/layouts/dashboard/layout";

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <AuthGuard>
      <div
        style={{
          backgroundImage: "url('/main-background-mask.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        <DashboardLayout>{children}</DashboardLayout>
      </div>
    </AuthGuard>
  );
}
