"use-client";
import { LoadingSpinner } from "@/components/core/loader/loader";
import { AssetsTable } from "@/components/masterview/assets-table";
import { cn, formatToLocalTimestamp, isValidDateValue } from "@/lib/utils";
import { useSSLCardsQuery } from "@/services/rtk-query/port/port-apis";
import { skipToken } from "@reduxjs/toolkit/query";
import { createColumnHelper } from "@tanstack/react-table";
import { useSession } from "next-auth/react";

const TABLE_LAYOUT_CONFIG = {
  default: {
    grid: "grid-cols-5",
    assets: "col-span-5 lg:col-span-5",
  },
};

const tableLayout = TABLE_LAYOUT_CONFIG.default;

const AssetInventory = () => {
  const { data: session } = useSession();

  const { isLoading: isSSLCardsLoading, isFetching: isSSLCardsFetching } =
    useSSLCardsQuery(session?.user?.companyId ?? skipToken);

  const servers = [
    {
      "Display Name": "Abdul Ahad",
      "User Principal Name": "abdul.ahad@techco.ltd",
      Email: "abdul.ahad@techco.ltd",
      "Job Title": "Intern",
      Department: "Digital Marketing",
      "Company Name": null,
      "Created Date Time": "2024-10-07T10:49:25Z",
      "Usage Location": "PK",
      "Account Enabled": false,
    },
    {
      "Display Name": "Abdul Waheed",
      "User Principal Name": "abdul.waheed@cloudstack.io",
      Email: "abdul.waheed@cloudstack.io",
      "Job Title": null,
      Department: null,
      "Company Name": null,
      "Created Date Time": "2025-01-08T11:48:53Z",
      "Usage Location": "PK",
      "Account Enabled": false,
    },
    {
      "Display Name": "Abu Bakar",
      "User Principal Name": "abu.bakar@softbridge.ae",
      Email: "abu.bakar@softbridge.ae",
      "Job Title": "CTO",
      Department: null,
      "Company Name": null,
      "Created Date Time": "2023-05-24T21:44:30Z",
      "Usage Location": "PK",
      "Account Enabled": true,
    },

    // ✅ New Added Records (no yottabyte)
    {
      "Display Name": "Hamza Khan",
      "User Principal Name": "hamza.khan@devmatrix.com",
      Email: "hamza.khan@devmatrix.com",
      "Job Title": "Full Stack Developer",
      Department: "Engineering",
      "Company Name": "DevMatrix",
      "Created Date Time": "2024-02-11T09:18:22Z",
      "Usage Location": "PK",
      "Account Enabled": true,
    },
    {
      "Display Name": "Sara Ahmed",
      "User Principal Name": "sara.ahmed@pixelwave.net",
      Email: "sara.ahmed@pixelwave.net",
      "Job Title": "HR Manager",
      Department: "Human Resources",
      "Company Name": "PixelWave",
      "Created Date Time": "2022-11-15T14:10:40Z",
      "Usage Location": "PK",
      "Account Enabled": true,
    },
    {
      "Display Name": "Usman Tariq",
      "User Principal Name": "usman.tariq@alphacore.org",
      Email: "usman.tariq@alphacore.org",
      "Job Title": "Network Engineer",
      Department: "IT",
      "Company Name": "AlphaCore",
      "Created Date Time": "2023-08-05T06:32:11Z",
      "Usage Location": "PK",
      "Account Enabled": false,
    },
    {
      "Display Name": "Fatima Noor",
      "User Principal Name": "fatima.noor@websolutions.pro",
      Email: "fatima.noor@websolutions.pro",
      "Job Title": "Product Designer",
      Department: "Design",
      "Company Name": "WebSolutions",
      "Created Date Time": "2021-12-21T17:28:59Z",
      "Usage Location": "PK",
      "Account Enabled": true,
    },
  ];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const columnHelper = createColumnHelper<any>();

  const columns =
    servers && servers.length > 0
      ? Object.keys(servers[0]).map((key) =>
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

  const isLoading = isSSLCardsLoading || isSSLCardsFetching;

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
            {/* <CardAndChartRow
              cards={cardsArray}
              showChart={true}
              chartScore={90}
              chartPercentageChange={10}
            /> */}

            {/* <div className="mt-5 mb-5 self-stretch h-0 outline-1 outline-offset-[-0.5px] outline-lime-400/10"></div> */}

            {/* Tables */}
            <div className="w-full">
              <div className={`grid ${tableLayout.grid} gap-4`}>
                <div className={tableLayout.assets}>
                  <AssetsTable
                    showPagination={false}
                    showViewFilter={false}
                    columns={columns}
                    data={servers ?? []}
                    showDetailedPage={true}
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

export default AssetInventory;
