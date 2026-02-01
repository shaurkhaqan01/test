"use-client";
import { LoadingSpinner } from "@/components/core/loader/loader";
import { AssetsTable } from "@/components/masterview/assets-table";
import { CardAndChartRow } from "@/components/masterview/card-and-chart-row";
import { cn } from "@/lib/utils";
import {
  useTechnologiesCardsQuery,
  useTechnologiesTableQuery,
} from "@/services/rtk-query/port/port-apis";
import { TechnologyCardsData } from "@/services/rtk-query/port/port-type";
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

const Technology = () => {
  const { data: session } = useSession();
  const [cardsArray, setCardsArray] = useState<TechnologyCardsData[]>([]);

  const {
    data: TechnologiesCardsData,
    isLoading: isTechnologieCardsLoading,
    isFetching: isTechnologyCardsFetching,
  } = useTechnologiesCardsQuery(session?.user?.companyId ?? skipToken);

  const {
    data: TechnologyTableData,
    isLoading: isTechnologyTableDataLoading,
    isFetching: isTechnologyTableDataFetching,
  } = useTechnologiesTableQuery(session?.user?.companyId ?? skipToken);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const columnHelper = createColumnHelper<any>();

  const columns =
    Array.isArray(TechnologyTableData) && TechnologyTableData.length > 0
      ? Object.keys(TechnologyTableData[0])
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
                return <span>{String(value)}</span>;
              },
            })
          )
      : [];

  useEffect(() => {
    if (TechnologiesCardsData?.data) {
      const updatedTechnolgyCards = TechnologiesCardsData.data.map(
        (item, index) => ({
          ...item,
          icon: Icons[index % Icons.length].icon,
        })
      );

      setCardsArray(updatedTechnolgyCards);
    }
  }, [TechnologiesCardsData]);

  const isLoading =
    isTechnologieCardsLoading ||
    isTechnologyCardsFetching ||
    isTechnologyTableDataLoading ||
    isTechnologyTableDataFetching;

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
                Technologies
              </div>
            </div>
            <CardAndChartRow
              cards={cardsArray}
              showChart={true}
              chartScore={TechnologiesCardsData?.totalScore ?? 0}
              chartPercentageChange={TechnologiesCardsData?.percentage ?? 0}
            />

            <div className="mt-5 mb-5 self-stretch h-0 outline-1 outline-offset-[-0.5px] outline-lime-400/10"></div>

            {/* Tables */}
            <div className="w-full">
              <div className={`grid ${tableLayout.grid} gap-4`}>
                <div className={tableLayout.assets}>
                  <AssetsTable
                    showPagination={false}
                    showViewFilter={false}
                    columns={columns}
                    data={TechnologyTableData || []}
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

export default Technology;
