"use-client";
import { LoadingSpinner } from "@/components/core/loader/loader";
import { AssetsTable } from "@/components/masterview/assets-table";
import { CardAndChartRow } from "@/components/masterview/card-and-chart-row";
import { cn, formatToLocalTimestamp, isValidDateValue } from "@/lib/utils";
import {
  useSSLCardsQuery,
  useSSLTableQuery,
} from "@/services/rtk-query/port/port-apis";
import { SSLCardsData } from "@/services/rtk-query/port/port-type";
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

const SSL = () => {
  const { data: session } = useSession();
  const [cardsArray, setCardsArray] = useState<SSLCardsData[]>([]);

  const {
    data: SSLCardsData,
    isLoading: isSSLCardsLoading,
    isFetching: isSSLCardsFetching,
  } = useSSLCardsQuery(session?.user?.companyId ?? skipToken);

  useEffect(() => {
    if (SSLCardsData) {
      const updatedDNSCards = SSLCardsData.map((item, index) => ({
        ...item,
        icon: Icons[index % Icons.length].icon,
      }));

      setCardsArray(updatedDNSCards);
    }
  }, [SSLCardsData]);

  const {
    data: SSLTableData,
    isLoading: isSSLTableLoading,
    isFetching: isSSLTableFetching,
  } = useSSLTableQuery(session?.user?.companyId ?? skipToken);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const columnHelper = createColumnHelper<any>();

  const columns =
    SSLTableData && SSLTableData.length > 0
      ? Object.keys(SSLTableData[0]).map((key) =>
          columnHelper.accessor(key, {
            header: key
              .replace(/([A-Z])/g, " $1")
              .replace(/^./, (s) => s.toUpperCase()),
            cell: ({ getValue }) => {
              const value = getValue();

              if (!value) return <span>N/A</span>;

              if (isValidDateValue(value)) {
                return <span>{formatToLocalTimestamp(String(value))}</span>;
              }

              return <span>{String(value)}</span>;
            },
          })
        )
      : [];

  const isLoading =
    isSSLCardsLoading ||
    isSSLCardsFetching ||
    isSSLTableLoading ||
    isSSLTableFetching;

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
                SSL
              </div>
            </div>
            <CardAndChartRow
              cards={cardsArray}
              showChart={true}
              chartScore={92}
              chartPercentageChange={15}
            />

            <div className="mt-5 mb-5 self-stretch h-0 outline-1 outline-offset-[-0.5px] outline-lime-400/10"></div>

            {/* SSL Table */}
            <div className="w-full">
              <div className={`grid ${tableLayout.grid} gap-4`}>
                <div className={tableLayout.assets}>
                  <AssetsTable
                    showPagination={false}
                    showViewFilter={false}
                    columns={columns}
                    data={SSLTableData?.slice(0, 5) ?? []}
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

export default SSL;
