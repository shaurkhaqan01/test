"use client";
import { AssetsTable } from "@/components/masterview/assets-table";
import { CardAndChartRow } from "@/components/masterview/card-and-chart-row";
// import { LatestTable } from "@/components/masterview/latest-table";
import { LoadingSpinner } from "@/components/core/loader/loader";
import { ListAndMapRow } from "@/components/masterview/list-and-map-row";
import { cn, formatToLocalTimestamp, isValidDateValue } from "@/lib/utils";
import {
  useDNSAssetTableQuery,
  useDNSbyTypeListQuery,
  useDNSCardsDataQuery,
} from "@/services/rtk-query/dns/dns-apis";
import {
  DNSByTypeRecordListData,
  DNSCardData,
} from "@/services/rtk-query/dns/dns-type";
import { useHostLocationsForMapQuery } from "@/services/rtk-query/host/host-apis";
import { HostLocation } from "@/services/rtk-query/host/host-type";
import { skipToken } from "@reduxjs/toolkit/query";
import { createColumnHelper } from "@tanstack/react-table";
import { DoorOpen, Monitor } from "lucide-react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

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

const TABLE_LAYOUT_CONFIG = {
  default: {
    grid: "grid-cols-5",
    assets: "col-span-5 lg:col-span-5",
  },
};

const tableLayout = TABLE_LAYOUT_CONFIG.default;

const DNS = () => {
  const { data: session } = useSession();

  const [cardsArray, setCardsArray] = useState<DNSCardData[]>([]);

  const [listsArray, setListsArray] = useState<
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    { name: string; records: Record<string, any>[] }[]
  >([]);

  const {
    data: DNSCardsData,
    isLoading: isDNSCardsLoading,
    isFetching: isDNSCardsFetching,
  } = useDNSCardsDataQuery(session?.user?.companyId ?? skipToken);

  const {
    data: DNSbyTypeList,
    isLoading: isDNSbyTypeDataListLoading,
    isFetching: isDNSbyTypeDataListFetching,
  } = useDNSbyTypeListQuery(session?.user?.companyId ?? skipToken);

  const {
    data: IpRecordLists,
    isLoading: isIpRecordListsLoading,
    isFetching: isIpRecordListsFetching,
  } = useHostLocationsForMapQuery(session?.user?.companyId ?? skipToken);

  const {
    data: DNSAssetTableData,
    isLoading: isDNSAssetTableDataLoading,
    isFetching: isDNSAssetTableDataFetching,
  } = useDNSAssetTableQuery(session?.user?.companyId ?? skipToken);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const columnHelper = createColumnHelper<any>();

  const columns =
    Array.isArray(DNSAssetTableData) && DNSAssetTableData.length > 0
      ? Object.keys(DNSAssetTableData[0])
          .filter((key) => key !== "id")
          .map((key) =>
            columnHelper.accessor(key, {
              header: key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase()),
              cell: ({ getValue }) => {
                const value = getValue();
                if (
                  value === null ||
                  value === undefined ||
                  (typeof value === "string" && value.trim() === "")
                ) {
                  return <span>N/A</span>;
                }

                if (isValidDateValue(value)) {
                  return <span>{formatToLocalTimestamp(String(value))}</span>;
                }

                return <span>{String(value)}</span>;
              },
            })
          )
      : [];

  useEffect(() => {
    if (DNSCardsData) {
      const updatedDNSCards = DNSCardsData.map((item, index) => ({
        ...item,
        icon: Icons[index % Icons.length].icon,
      }));

      setCardsArray(updatedDNSCards);
    }
  }, [DNSCardsData]);

  useEffect(() => {
    if (DNSbyTypeList && IpRecordLists) {
      const combineLists = [
        {
          name: "Records by type",
          records: DNSbyTypeList.slice(0, 5).map(
            (servicename: DNSByTypeRecordListData) => ({
              name: servicename.type,
              records: servicename.count,
            })
          ),
        },
        {
          name: "Ips by Hosting Providers",
          records: IpRecordLists.slice(0, 5).map((IPrecord: HostLocation) => ({
            name: IPrecord.ip,
            records: IPrecord.organization,
          })),
        },
        {
          name: "IPs Over a Country",
          records: IpRecordLists.slice(0, 5).map((IPrecord: HostLocation) => ({
            name: IPrecord.ip,
            records: IPrecord.country,
          })),
        },
      ];

      setListsArray(combineLists);
    }
  }, [DNSbyTypeList, IpRecordLists]);

  const isLoading =
    isDNSCardsLoading ||
    isDNSCardsFetching ||
    isDNSbyTypeDataListLoading ||
    isDNSbyTypeDataListFetching ||
    isIpRecordListsLoading ||
    isIpRecordListsFetching ||
    isDNSAssetTableDataLoading ||
    isDNSAssetTableDataFetching ||
    isIpRecordListsFetching;

  return (
    <>
      {isLoading ? (
        <div className="flex justify-center items-center h-full">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <div
            className={cn(
              "flex flex-col gap-6 w-full items-center justify-center p-6 md:p-10"
            )}
          >
            <div className="w-full inline-flex flex-col justify-start items-start gap-2">
              <div className="justify-start text-white text-3xl font-bold">
                DNS
              </div>
            </div>
            <CardAndChartRow
              cards={cardsArray}
              showChart={true}
              chartScore={85}
              chartPercentageChange={12}
            />

            <div className="mt-5 mb-5 self-stretch h-0 outline-1 outline-offset-[-0.5px] outline-lime-400/10"></div>

            <ListAndMapRow listsArray={listsArray} showMap={false} />

            {/* Tables */}
            <div className="w-full">
              <div className={`grid ${tableLayout.grid} gap-4`}>
                <div className={tableLayout.assets}>
                  <AssetsTable
                    showPagination={false}
                    showViewFilter={false}
                    columns={columns}
                    data={DNSAssetTableData?.slice(0, 5) || []}
                    showDetailedPage={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default DNS;
