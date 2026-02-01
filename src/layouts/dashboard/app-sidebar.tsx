import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  Boxes,
  Building,
  Building2,
  CircleDollarSign,
  ClipboardCheck,
  Cloud,
  CloudCog,
  Cpu,
  CreditCard,
  Database,
  EyeOff,
  Factory,
  FileChartColumn,
  Globe,
  Globe2,
  LayoutDashboard,
  Lock,
  Mail,
  Network,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
  UserCheck,
} from "lucide-react";
import { NavMain } from "./nav-main";

const data = {
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
  navMain: [
    {
      title: "External Exposure",
      url: "",
      icon: Globe,
      items: [
        {
          title: "Dashboard",
          url: "/external-exposure/dashboard",
          icon: LayoutDashboard,
        },
        {
          title: "DNS",
          url: "/external-exposure/dns",
          icon: Network,
          disabled: false,
        },
        {
          title: "Email",
          url: "/external-exposure/email",
          icon: Mail,
          disabled: false,
        },
        {
          title: "Applications",
          url: "/external-exposure/applications",
          icon: Boxes,
          disabled: false,
        },
        {
          title: "Technologies",
          url: "/external-exposure/technologies",
          icon: Cpu,
          disabled: false,
        },
        {
          title: "SSL",
          url: "/external-exposure/ssl",
          icon: ShieldCheck,
          disabled: false,
        },
        {
          title: "Web",
          url: "/external-exposure/web",
          icon: Globe2,
          disabled: false,
        },
        {
          title: "Cloud Instances (beta)",
          url: "/external-exposure/cloud-instances",
          icon: Cloud,
          disabled: false,
        },
      ],
    },
    {
      title: "Security Awareness",
      url: "/security-awareness",
      icon: ShieldQuestion,
    },
    {
      title: "Identity Posture",
      url: "/identity-posture",
      icon: UserCheck,
    },
    {
      title: "Dark Web",
      url: "/dark-web",
      icon: EyeOff,
    },
    {
      title: "Brand Protection",
      url: "/brand-protection",
      icon: ShieldAlert,
    },
    {
      title: "Application Security Posture",
      url: "/application-security-posture",
      icon: Lock,
    },
    {
      title: "Cloud Posture",
      url: "/cloud-posture",
      icon: CloudCog,
    },
    {
      title: "Workspace Posture",
      url: "/workspace-posture",
      icon: Building,
    },
    {
      title: "Compliance",
      url: "/compliance",
      icon: ClipboardCheck,
    },
    {
      title: "Reports",
      url: "/reports",
      icon: FileChartColumn,
    },
    {
      title: "Asset Inventory",
      url: "",
      icon: Server,
      items: [
        {
          title: "Organizations",
          url: "/asset-inventory/organizations",
          icon: Building2,
          disabled: false,
        },
        {
          title: "Companies",
          url: "/asset-inventory/companies",
          icon: Factory,
          disabled: false,
        },
        {
          title: "Data",
          url: "/asset-inventory/data",
          icon: Database,
          disabled: false,
        },
      ],
    },
    {
      title: "Payment",
      url: "/payment",
      icon: CreditCard,
    },
    {
      title: "Invoices",
      url: "/invoices",
      icon: CircleDollarSign,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { open } = useSidebar();

  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className={`${open ? props.className + " sticky" : props.className}`}
    >
      <SidebarHeader>
        <div className="flex items-center justify-left h-14 border-b">
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent className="gap-0">
        <NavMain
          items={data.navMain}
          nonActiveIconColor={"#5F7D7F"}
          ActiveIconColor={"#9ae600"}
        />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
