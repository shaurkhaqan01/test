"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { LoadingSpinner } from "@/components/core/loader/loader";
import { AppSidebar } from "./app-sidebar";

export type DashboardLayoutProps = {
  children: React.ReactNode;
};

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { data: session, status } = useSession();
  const loggedUser = session?.user;
  {
    console.log("Logged In user", loggedUser);
  }
  
  // Always render layout structure, handle loading state gracefully
  const initials = `${loggedUser?.firstName?.[0] || "N"}${
    loggedUser?.lastName?.[0] || "A"
  }`.toUpperCase();

  const fullname =
    loggedUser?.firstName && loggedUser?.lastName
      ? `${loggedUser.firstName} ${loggedUser.lastName}`
      : loggedUser?.firstName || loggedUser?.lastName || loggedUser?.email || "Loading...";

  const isSessionLoading = status === "loading";
  
  // Don't block rendering - always show layout structure

  const handleLogout = async () => {
    await signOut({
      callbackUrl: "/auth/sign-in",
      redirect: true,
    });
  };

  return (
    <div>
      <SidebarProvider>
        <AppSidebar className="backdrop-blur-xl" />
        <SidebarInset>
          <header className="sticky z-[51] top-0 flex h-16 shrink-0 items-center justify-between border-b px-4 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="block md:hidden" />

              <Image
                src="/clypeus-logo.png"
                alt="Clypeus Logo"
                width={150}
                height={50}
                className="object-contain"
              />
              <Separator orientation="vertical" className="mr-2 h-4" />
            </div>

            <div className="flex items-center justify-center gap-4">
              <div className="relative">
                {/* Notification Badge */}
                {/* <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
                  3
                </span> */}
              </div>
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <div className="flex items-center gap-3 cursor-pointer relative z-[52]">
                    <div className="flex flex-col items-end">
                      <span className="text-sm font-medium text-white">
                        {fullname}
                      </span>
                      {loggedUser?.email && (
                        <span className="text-xs text-muted-foreground">
                          {loggedUser.email}
                        </span>
                      )}
                    </div>
                    <Avatar className="h-10 w-10 border dark:border-lime-400">
                      <AvatarImage
                        src="/avatar.png"
                        alt={`${loggedUser?.firstName || "N/A"} ${
                          loggedUser?.lastName || ""
                        }`}
                      />
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 z-[52]">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-4 ">
            <div className="flex-1">
              {isSessionLoading ? (
                <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
                  <LoadingSpinner size="lg" />
                </div>
              ) : (
                children
              )}
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
