"use client";

import { LoadingSpinner } from "@/components/core/loader/loader";
import { paths } from "@/routes/paths";
import { useSession } from "next-auth/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { CONFIG } from "../../../config-global";

type Props = {
  children: React.ReactNode;
};

export function GuestGuard({ children }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const returnTo = searchParams.get("returnTo") || CONFIG.auth.redirectPath;

  useEffect(() => {
    if (status === "authenticated") {
      const hasCompletedOnboarding = session?.hasCompletedOnboarding === true;

      if (hasCompletedOnboarding) {
        router.replace(returnTo);
        return;
      }

      if (pathname !== paths.auth.companyDetail) {
        router.replace(paths.auth.companyDetail);
      }
    }
  }, [status, session, returnTo, router, pathname]);

  // Show loading screen while checking authentication
  if (status === "loading") {
    return <LoadingSpinner fullScreen size="lg" />;
  }

  // If authenticated, don't render children (redirect is happening)
  if (status === "authenticated" && session) {
    const hasCompletedOnboarding = session.hasCompletedOnboarding === true;

    if (!hasCompletedOnboarding && pathname === paths.auth.companyDetail) {
      return <>{children}</>;
    }

    return <LoadingSpinner fullScreen size="lg" />;
  }

  return <>{children}</>;
}
