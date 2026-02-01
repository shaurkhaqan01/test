"use client";

import { LoadingSpinner } from "@/components/core/loader/loader";
import { CardAndChartRow } from "@/components/masterview/card-and-chart-row";
import { ListAndMapRow } from "@/components/masterview/list-and-map-row";
import { cn } from "@/lib/utils";
import {
  useEmailDMARCandSPFListQuery,
  useEmailMXListQuery,
} from "@/services/rtk-query/dns/dns-apis";
import { MXRecordData } from "@/services/rtk-query/dns/dns-type";
import { skipToken } from "@reduxjs/toolkit/query";
import { Monitor } from "lucide-react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

function parseSpfRecord(input: string | { value: string }) {
  const spfString = typeof input === "string" ? input : input?.value ?? "";

  if (!spfString) return [];

  const parts = spfString
    .trim()
    .replace(/,/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const parsed: Record<string, string>[] = [];

  let lastDirective = "";

  for (const part of parts) {
    if (part.includes("=")) {
      const [key, value] = part.split("=");
      parsed.push({ [key.replace(":", "")]: value });
      lastDirective = key;
    } else if (part.startsWith("include:")) {
      const value = part.split(":")[1];
      parsed.push({ include: value });
      lastDirective = "include";
    } else if (
      !part.startsWith("ip4:") &&
      !part.startsWith("ip6:") &&
      !part.match(/^[-~?]?all$/) &&
      lastDirective === "include"
    ) {
      parsed.push({ include: part });
    } else if (part.startsWith("ip4:")) {
      parsed.push({ ip4: part.split(":")[1] });
      lastDirective = "ip4";
    } else if (part.startsWith("ip6:")) {
      parsed.push({ ip6: part.split(":")[1] });
      lastDirective = "ip6";
    } else if (part.match(/^[-~?]?all$/)) {
      parsed.push({ exclude: "all" });
      lastDirective = "all";
    }
  }

  return parsed;
}

const Email = () => {
  const { data: session } = useSession();

  const stats = [
    {
      icon: <Monitor color="#7B67ED" size={40} strokeWidth={3} />,
      count: 3,
      name: "Domains",
    },
    {
      icon: <Monitor color="#7B67ED" size={40} strokeWidth={3} />,
      count: 2,
      name: "Authorized Mail Sending",
    },
    {
      icon: <Monitor color="#7B67ED" size={40} strokeWidth={3} />,
      count: 5,
      name: "BlockList Hits",
    },
  ];

  const [listsArray, setListsArray] = useState<
    { name: string; records: { value: string }[] }[]
  >([]);

  const {
    data: EmailMXList,
    isLoading: isEmailMXListLoading,
    isFetching: isEmailMXListFetching,
  } = useEmailMXListQuery(session?.user?.companyId ?? skipToken);

  const {
    data: EmailDMARCandSPFList,
    isLoading: isEmailDMARCandSPFListLoading,
    isFetching: isEmailDMARCandSPFListFetching,
  } = useEmailDMARCandSPFListQuery(session?.user?.companyId ?? skipToken);

  useEffect(() => {
    if (EmailMXList && EmailDMARCandSPFList) {
      const combineLists = [
        {
          name: "MX Records",
          records: EmailMXList.map((emailListData: MXRecordData) => ({
            name: emailListData.host,
            value: emailListData.ipv4?.join(", ") ?? "No IPv4 found",
            Priority: `${emailListData.priority}`,
          })),
        },
        ...Object.entries(EmailDMARCandSPFList).map(([key, values]) => ({
          name: `${key} Records`,
          records:
            Array.isArray(values) && values.length > 0
              ? values
                  .flatMap((record: string) => {
                    const parsed = parseSpfRecord(record);
                    return parsed.length > 0
                      ? parsed.map((item) => ({
                          value: Object.entries(item)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join("\n"),
                        }))
                      : [{ value: record }];
                  })
                  .slice(0, 2)
              : [{ value: `No ${key} record found` }],
        })),
      ];
      setListsArray(combineLists);
    }
  }, [EmailMXList, EmailDMARCandSPFList]);

  const isLoading =
    isEmailMXListLoading ||
    isEmailMXListFetching ||
    isEmailDMARCandSPFListLoading ||
    isEmailDMARCandSPFListFetching;

  return (
    <>
      {isLoading ? (
        <div className="flex justify-center items-center h-full">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div
          className={cn(
            "flex flex-col gap-6 w-full items-center justify-center p-6 md:p-10"
          )}
        >
          <div className="w-full inline-flex flex-col justify-start items-start gap-2">
            <div className="justify-start text-white text-3xl font-bold">
              Email
            </div>
          </div>
          <CardAndChartRow
            cards={stats}
            showChart={true}
            chartScore={93}
            chartPercentageChange={-2}
          />

          <div className="mt-5 mb-5 self-stretch border-t border-[#D1D5DB]/20" />

          <ListAndMapRow listsArray={listsArray} showMap={false} />
          {/* Tables */}
          {/* <div className="w-full">
            <div className={`grid ${tableLayout.grid} gap-4`}>
              <div className={tableLayout.assets}>
                <AssetsTable
                  showPagination={false}
                  showViewFilter={false}
                  data={servers}
                  columns={columns}
                  showDetailedPage={false}
                />
              </div>
              <div className={tableLayout.latest}>
                <LatestTable showPagination={false} showViewFilter={false} />
              </div>
            </div>
          </div> */}
        </div>
      )}
    </>
  );
};

export default Email;
