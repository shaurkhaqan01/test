"use client";

import Table from "@/components/core/table/table";
import { useTableState } from "@/hooks/use-table-state";

import { createColumnHelper } from "@tanstack/react-table";

interface Latest {
  ip: string;
  hostname: string;
  service: string;
  port: number;
}

const servers = [
  { ip: "192.168.1.1", hostname: "alpha.local", service: "HTTP", port: 80 },
  { ip: "192.168.1.2", hostname: "beta.local", service: "HTTPS", port: 443 },
  { ip: "192.168.1.3", hostname: "gamma.local", service: "FTP", port: 21 },
  { ip: "192.168.1.4", hostname: "delta.local", service: "SSH", port: 22 },
  { ip: "192.168.1.5", hostname: "epsilon.local", service: "SMTP", port: 25 },
];

export function LatestTable({
  showPagination,
  showViewFilter,
}: {
  showPagination: boolean;
  showViewFilter: boolean;
}) {
  const tableState = useTableState();

  const columnHelper = createColumnHelper<Latest>();
  const columns = [
    columnHelper.accessor("ip", {
      header: "IP",
      cell: ({ getValue }) => {
        return (
          <div>
            <div>{getValue()}</div>
          </div>
        );
      },
    }),
    columnHelper.accessor("hostname", {
      header: "Hostname",
      cell: ({ getValue }) => <span>{getValue() || "N/A"}</span>,
    }),
  ];

  return (
    <div className="w-full">
      <div className="backdrop-blur-xl bg-gradient-to-br from-green-900/20 to-black/40">
        <Table
          columns={columns}
          data={servers || []}
          totalCount={servers?.length || 0}
          loading={false}
          tableState={tableState}
          heading="Latest"
          showPagination={showPagination}
          showViewFilter={showViewFilter}
          showDetailedPage={false}
        />
      </div>
    </div>
  );
}
