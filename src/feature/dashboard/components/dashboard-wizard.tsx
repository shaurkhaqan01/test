"use client";
import { LoadingSpinner } from "@/components/core/loader/loader";
import { AssetsTable } from "@/components/masterview/assets-table";
import { CardAndChartRow } from "@/components/masterview/card-and-chart-row";
import { LatestTable } from "@/components/masterview/latest-table";
import { ListAndMapRow } from "@/components/masterview/list-and-map-row";
import { cn } from "@/lib/utils";
import { useDashboardCardsDataQuery } from "@/services/rtk-query/dashboard/dashboard-apis";
import { DashboardCardData } from "@/services/rtk-query/dashboard/dashboard-type";
import { useHostLocationsForMapQuery } from "@/services/rtk-query/host/host-apis";
import {
  useTechnologiesListQuery,
  useWebsitesListQuery,
} from "@/services/rtk-query/port/port-apis";
import { useSubdomainListQuery } from "@/services/rtk-query/subdomain/subdomain-apis";
import { Subdomain } from "@/services/rtk-query/subdomain/subdomain-type";
import { skipToken } from "@reduxjs/toolkit/query";
import { createColumnHelper } from "@tanstack/react-table";
import { DoorOpen, Monitor } from "lucide-react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import WelcomeUser from "./welcome-user";

const baseIconProps = {
  color: "#7B67ED",
  size: 40,
  strokeWidth: 3,
};

const flippedStyle = { transform: "scaleX(-1)" };

const Icons = [
  { icon: <Monitor {...baseIconProps} /> },
  { icon: <DoorOpen {...baseIconProps} style={flippedStyle} /> },
  { icon: <DoorOpen {...baseIconProps} style={flippedStyle} /> },
  { icon: <DoorOpen {...baseIconProps} style={flippedStyle} /> },
  { icon: <DoorOpen {...baseIconProps} style={flippedStyle} /> },
  { icon: <DoorOpen {...baseIconProps} style={flippedStyle} /> },
  { icon: <DoorOpen {...baseIconProps} style={flippedStyle} /> },
];

const servers = [
  { ip: "192.168.1.1", hostname: "alpha.local", service: "HTTP", port: 80 },
  { ip: "192.168.1.2", hostname: "beta.local", service: "HTTPS", port: 443 },
  { ip: "192.168.1.3", hostname: "gamma.local", service: "FTP", port: 21 },
  { ip: "192.168.1.4", hostname: "delta.local", service: "SSH", port: 22 },
  { ip: "192.168.1.5", hostname: "epsilon.local", service: "SMTP", port: 25 },
];

const DashboardWizard = () => {
  const { data: session } = useSession();
  const fullname =
    session?.user?.firstName && session?.user?.lastName
      ? `${session.user.firstName} ${session.user.lastName}`
      : session?.user?.firstName ||
        session?.user?.lastName ||
        session?.user?.email ||
        "User";
  const [cardsArray, setCardsArray] = useState<DashboardCardData[]>([]);
  const [listsArray, setListsArray] = useState<
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    { name: string; records: Record<string, any>[] }[]
  >([]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const columnHelper = createColumnHelper<any>();
  const columns =
    servers && servers.length > 0
      ? Object.keys(servers[0]).map((key) =>
          columnHelper.accessor(key, {
            header: key.charAt(0).toUpperCase() + key.slice(1),
            cell: ({ getValue }) => <span>{String(getValue() ?? "N/A")}</span>,
          })
        )
      : [];

  const companyId = session?.user?.companyId;

  const {
    data: dashboardCards,
    isLoading: isDashboardCardsLoading,
    isFetching: isDashboardCardsFetching,
    refetch: refetchDashboard,
  } = useDashboardCardsDataQuery(companyId ?? skipToken);

  const {
    data: subdomainsList,
    isLoading: isSubdomainListLoading,
    isFetching: isSubdomainListFetching,
    refetch: refetchSubdomains,
  } = useSubdomainListQuery(companyId ?? skipToken);

  const {
    data: technologiesList,
    isLoading: isTechnologiesListLoading,
    isFetching: isTechnologiesListFetching,
    refetch: refetchTechnologies,
  } = useTechnologiesListQuery(companyId ?? skipToken);

  const {
    data: websitesList,
    isLoading: isWebsitesListLoading,
    isFetching: isWebsitesListFetching,
    refetch: refetchWebsites,
  } = useWebsitesListQuery(companyId ?? skipToken);

  const {
    data: hostLocations,
    isLoading: isHostLocationsLoading,
    isFetching: isHostLocationsFetching,
    refetch: refetchHostLocations,
  } = useHostLocationsForMapQuery(companyId ?? skipToken);

  useEffect(() => {
    if (dashboardCards?.data) {
      const updatedDashboardCards = dashboardCards.data.map((item, index) => ({
        ...item,
        icon: Icons[index % Icons.length].icon,
      }));

      setCardsArray(updatedDashboardCards);
    }
  }, [dashboardCards]);

  useEffect(() => {
    if (subdomainsList && technologiesList && websitesList) {
      const combineLists = [
        {
          name: "Subdomain",
          records: subdomainsList.map((subdomain: Subdomain) => ({
            name: subdomain.name,
          })),
        },
        { name: "Technologies", records: technologiesList },
        { name: "Websites", records: websitesList },
      ];

      setListsArray(combineLists);
    }
  }, [subdomainsList, technologiesList, websitesList]);

  const isLoading =
    isDashboardCardsLoading ||
    isDashboardCardsFetching ||
    isSubdomainListLoading ||
    isSubdomainListFetching ||
    isTechnologiesListLoading ||
    isTechnologiesListFetching ||
    isWebsitesListLoading ||
    isWebsitesListFetching ||
    isHostLocationsLoading ||
    isHostLocationsFetching;

  const TABLE_LAYOUT_CONFIG = {
    default: {
      grid: "grid-cols-5",
      assets: "col-span-5 lg:col-span-3",
      latest: "col-span-5 lg:col-span-2",
    },
  };

  const tableLayout = TABLE_LAYOUT_CONFIG.default;

  return (
    <div
      className={cn(
        "flex flex-col gap-6 w-full items-center justify-center p-6 md:p-10"
      )}
    >
      <div className="w-full mb-2">
        <WelcomeUser name={fullname} />
      </div>

      {isLoading ? (
        <div className="w-full flex justify-center items-center py-20">
          <LoadingSpinner size="lg" text="Loading dashboard data..." />
        </div>
      ) : (
        <>
          <CardAndChartRow
            cards={cardsArray}
            showChart={true}
            chartScore={dashboardCards?.totalScore ?? 0}
            chartPercentageChange={dashboardCards?.percentage ?? 0}
          />

          <div className="mt-5 mb-5 self-stretch h-0 outline-1 outline-offset-[-0.5px] outline-lime-400/10"></div>

          <ListAndMapRow
            listsArray={listsArray}
            showMap={true}
            mapData={hostLocations ? hostLocations : []}
          />

          {/* Tables */}
          <div className="w-full">
            <div className={`grid ${tableLayout.grid} gap-4`}>
              <div className={tableLayout.assets}>
                <AssetsTable
                  showPagination={false}
                  showViewFilter={false}
                  data={servers}
                  columns={columns}
                />
              </div>
              <div className={tableLayout.latest}>
                <LatestTable showPagination={false} showViewFilter={false} />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardWizard;
