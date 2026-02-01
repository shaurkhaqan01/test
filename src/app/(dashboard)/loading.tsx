"use client";

import { LoadingSpinner } from "@/components/core/loader/loader";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { AppSidebar } from "@/layouts/dashboard/app-sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Loading() {
  return (
    <div
      style={{
        backgroundImage: "url('/main-background-mask.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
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
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-medium text-white">
                      Loading...
                    </span>
                  </div>
                  <Avatar className="h-10 w-10 border dark:border-lime-400">
                    <AvatarFallback>NA</AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </header>

            <div className="flex flex-1 flex-col gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
                  <LoadingSpinner size="lg" />
                </div>
              </div>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  );
}
