"use client";

import Table from "@/components/core/table/table";
import { useTableState } from "@/hooks/use-table-state";

import { ColumnDef } from "@tanstack/react-table";

// interface Asset {
//   ip: string;
//   hostname: string;
//   service: string;
//   port: number;
// }

interface AssetsTableProps<T extends Record<string, any>> {
  data: T[];
  columns: ColumnDef<T, any>[];
  showPagination: boolean;
  showViewFilter: boolean;
  showDetailedPage?: boolean;
}

export function AssetsTable<T extends Record<string, any>>({
  data,
  columns,
  showPagination,
  showViewFilter,
  showDetailedPage = false,
}: AssetsTableProps<T>) {
  const tableState = useTableState();
  return (
    <div className="w-full">
      <div className="backdrop-blur-xl bg-gradient-to-br from-green-900/20 to-black/40 ">
        <Table
          columns={columns}
          data={data || []}
          totalCount={data?.length || 0}
          loading={false}
          tableState={tableState}
          heading="Assets Spread"
          showPagination={showPagination}
          showViewFilter={showViewFilter}
          showDetailedPage={showDetailedPage}
        />
      </div>
    </div>
  );
}
