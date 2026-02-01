"use-client";

import { AssetsTable } from "@/components/masterview/assets-table";
import { cn } from "@/lib/utils";
import { createColumnHelper } from "@tanstack/react-table";
import { Loader2 } from "lucide-react";

const TABLE_LAYOUT_CONFIG = {
  default: {
    grid: "grid-cols-5",
    assets: "col-span-5 lg:col-span-5",
  },
};

const tableLayout = TABLE_LAYOUT_CONFIG.default;

const DeatiledTable = () => {
  const servers = [
    {
      DisplayName: "Abdul Ahad",
      UserPrincipalName: "Abdul.ahad@yottabyte.ltd",
      Email: "Abdul.ahad@yottabyte.ltd",
      JobTitle: "Intern",
      Department: "Digital Marketing",
      CompanyName: null,
      OfficeLocation: null,
      MobilePhone: "0314-3364413",
      CreatedDateTime: "2024-10-07T10:49:25Z",
      UsageLocation: "PK",
      PreferredLanguage: null,
      AccountEnabled: false,
      ManagerName: null,
      ManagerUPN: null,
      DirectReports_Count: 0,
      DirectReports_Names: null,
      DirectReports_UPNs: null,
    },
    {
      DisplayName: "Abdul Waheed",
      UserPrincipalName: "abdul.waheed@yottabyte.ltd",
      Email: "abdul.waheed@yottabyte.ltd",
      JobTitle: null,
      Department: null,
      CompanyName: null,
      OfficeLocation: null,
      MobilePhone: null,
      CreatedDateTime: "2025-01-08T11:48:53Z",
      UsageLocation: "PK",
      PreferredLanguage: null,
      AccountEnabled: false,
      ManagerName: null,
      ManagerUPN: null,
      DirectReports_Count: 0,
      DirectReports_Names: null,
      DirectReports_UPNs: null,
    },
    {
      DisplayName: "Abu Bakar",
      UserPrincipalName: "abu.bakar@yottabyte.ae",
      Email: "abu.bakar@yottabyte.ae",
      JobTitle: "CTO",
      Department: null,
      CompanyName: null,
      OfficeLocation: null,
      MobilePhone: null,
      CreatedDateTime: "2023-05-24T21:44:30Z",
      UsageLocation: "PK",
      PreferredLanguage: "en-US",
      AccountEnabled: true,
      ManagerName: "Haris Shamsi",
      ManagerUPN: "harris@yottabyte.ae",
      DirectReports_Count: 8,
      DirectReports_Names:
        "Shaur Khaqan; Haris Lodhi; Ali Raza; Atif Jafri; Syed Jahanzeb Imam; Fatima Naeem; Hassan Farooq Khan; Muhammad Yasin",
      DirectReports_UPNs:
        "shaur@yottabyte.ltd; haris.lodhi@yottabyte.ltd; ali.raza@yottabyte.ae; atif.jafri@yottabyte.ae; sjahanzeb@yottabyte.ltd; fatima.naeem@yottabyte.ltd; hassan.farooq@yottabyte.ltd; muhammad.yasin@yottabyte.ltd",
    },
  ];

  const isLoading = false;

  // ✅ TRANSPOSE FUNCTION
  const transposeData = (servers: any[]) => {
    const keys = Object.keys(servers[0]).filter((k) => k !== "DisplayName");

    return keys.map((key) => {
      const row: any = { Field: key };

      servers.forEach((server) => {
        row[server.DisplayName] = server[key] ?? "N/A";
      });

      return row;
    });
  };

  const transposed = transposeData(servers);

  // ✅ COLUMNS USING DISPLAY NAMES AS HEADERS
  const columnHelper = createColumnHelper<any>();

  const columns = [
    columnHelper.accessor("Field", {
      header: "DisplayName",
      cell: ({ getValue }) => <b>{getValue()}</b>,
    }),

    ...servers.map((server) =>
      columnHelper.accessor(server.DisplayName, {
        header: server.DisplayName,
        cell: ({ getValue }) => <span>{String(getValue())}</span>,
      })
    ),
  ];

  return (
    <>
      {isLoading ? (
        <Loader2 />
      ) : (
        <div
          className={cn(
            "flex flex-col gap-6 w-full items-center justify-center p-6 md:p-10"
          )}
        >
          <div className="w-full">
            <div className={`grid ${tableLayout.grid} gap-4`}>
              <div className={tableLayout.assets}>
                <AssetsTable
                  showPagination={false}
                  showViewFilter={false}
                  columns={columns}
                  data={transposed}
                  showDetailedPage={false}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DeatiledTable;
