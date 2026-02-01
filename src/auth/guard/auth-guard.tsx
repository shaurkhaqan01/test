"use client";

import { useEffect, useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { LoadingSpinner } from "@/components/core/loader/loader";
import { paths } from "@/routes/paths";

type Props = {
  children: React.ReactNode;
};

export function AuthGuard({ children }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );

  useEffect(() => {
    if (status === "unauthenticated") {
      // If session is not present, redirect to sign-in page
      const signInPath = paths.auth.signIn;
      const href = `${signInPath}?${createQueryString("returnTo", pathname)}`;
      router.replace(href);
    }
  }, [status, pathname, createQueryString, router]);

  // Always render children to show layout structure
  // Only show full-screen spinner if explicitly unauthenticated (redirecting to login)
  if (status === "unauthenticated") {
    return <LoadingSpinner fullScreen size="lg" />;
  }

  // For loading or authenticated states, render children
  // The DashboardLayout will handle showing loading state in content area
  return <>{children}</>;
}
