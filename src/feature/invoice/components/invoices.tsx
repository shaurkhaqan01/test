// In your Invoices component file (invoices.tsx):
import { LoadingSpinner } from "@/components/core/loader/loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  DollarSign,
  ExternalLink,
  FileText,
  Filter,
  LayoutGrid,
  Mail,
  Search,
  Table as TableIcon,
} from "lucide-react";
import { useState } from "react";

// Make the component fully generic
interface InvoicesProps<T> {
  data: T[];
  columns: ColumnDef<any>[];
  isLoading?: boolean;
  emptyMessage?: string;
  emptyDescription?: string;
  title?: string;
  description?: string;
  formatCurrency?: (amount: string, currency: string) => string;
  formatDate?: (dateString: string) => string;
  getStatusColor?: (status: string) => string;
  defaultViewMode?: "table" | "card";
  showViewToggle?: boolean;
  showStatusFilter?: boolean;
  showGlobalSearch?: boolean;
}

// Define a base interface for minimum required properties
export interface BaseInvoice {
  id?: string | number;
  invoiceDate: string;
  status: string;
  amount?: string;
  currency?: string;
  plan?: {
    name: string;
    interval?: string;
  };
  billingEmail?: string;
  hostedInvoiceUrl?: string;
  [key: string]: any; // Allow additional properties
}

// Default columns for when no columns are provided
const createDefaultColumns = (
  formatDate: (dateString: string) => string,
  formatCurrency: (amount: string, currency: string) => string,
  getStatusColor: (status: string) => string
): ColumnDef<any>[] => [
  {
    accessorKey: "invoiceDate",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="hover:bg-transparent p-0"
      >
        Date
        {column.getIsSorted() === "asc" ? (
          <ChevronUp className="ml-2 h-4 w-4" />
        ) : column.getIsSorted() === "desc" ? (
          <ChevronDown className="ml-2 h-4 w-4" />
        ) : null}
      </Button>
    ),
    cell: ({ row }) => (
      <div className="flex items-center">
        <Calendar className="mr-2 h-4 w-4 text-gray-500" />
        <div>
          <div className="font-medium">
            {formatDate(row.original.invoiceDate)}
          </div>
          <div className="text-xs text-gray-500">Invoice</div>
        </div>
      </div>
    ),
  },
  {
    accessorKey: "plan.name",
    header: "Plan",
    cell: ({ row }) => (
      <div>
        <div className="font-medium">{row.original.plan?.name || "N/A"}</div>
        <div className="text-sm text-gray-500">
          {row.original.plan?.interval || ""}
        </div>
      </div>
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => (
      <div className="flex items-center">
        <DollarSign className="mr-2 h-4 w-4 text-gray-500" />
        <div className="font-semibold">
          {formatCurrency(
            row.original.amount || 0,
            row.original.currency || "USD"
          )}
        </div>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge className={cn(getStatusColor(row.original.status))}>
        {row.original.status}
      </Badge>
    ),
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue) return true;
      return row.original.status
        ?.toLowerCase()
        ?.includes(filterValue?.toLowerCase());
    },
  },
  {
    accessorKey: "billingEmail",
    header: "Billing Email",
    cell: ({ row }) => (
      <div className="flex items-center">
        <Mail className="mr-2 h-4 w-4 text-gray-500" />
        <span className="truncate max-w-[200px]">
          {row.original.billingEmail || "N/A"}
        </span>
      </div>
    ),
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" asChild>
          <a
            href={row.original.hostedInvoiceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="h-4 w-4 mr-1" />
            View
          </a>
        </Button>
      </div>
    ),
  },
];

function Invoices<T>({
  data = [],
  columns,
  isLoading = false,
  emptyMessage = "No invoices found",
  emptyDescription = "You don't have any invoices yet. Invoices will appear here once generated.",
  title = "Invoices",
  description = "Manage and view your billing history",
  formatCurrency = (amount: string, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
    }).format(parseFloat(amount || "0"));
  },
  formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  },
  getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      case "failed":
      case "unpaid":
        return "bg-red-100 text-red-800 hover:bg-red-100";
      case "draft":
        return "bg-gray-100 text-gray-800 hover:bg-gray-100";
      default:
        return "bg-blue-100 text-blue-800 hover:bg-blue-100";
    }
  },
  defaultViewMode = "table",
  showViewToggle = true,
  showStatusFilter = true,
  showGlobalSearch = true,
}: InvoicesProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([
    { id: "invoiceDate", desc: true },
  ]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "card">(defaultViewMode);

  const invoices = data || [];

  // Use provided columns or create default columns
  const tableColumns =
    columns.length > 0
      ? columns
      : createDefaultColumns(formatDate, formatCurrency, getStatusColor);

  const table = useReactTable<any>({
    data: invoices,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (invoices.length === 0) {
    return (
      <div
        className={cn("gap-6 w-full items-center justify-center p-6 md:p-10")}
      >
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">{emptyMessage}</h3>
            <p className="text-gray-500 text-center mb-4">{emptyDescription}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={cn("gap-6 w-full items-center justify-center p-6 md:p-10")}>
      <div className="space-y-4">
        {/* Header with filters and view toggle */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                {/* Global search */}
                {showGlobalSearch && (
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <Input
                      placeholder="Search invoices..."
                      value={globalFilter}
                      onChange={(e) => setGlobalFilter(e.target.value)}
                      className="pl-9 w-full sm:w-[200px]"
                    />
                  </div>
                )}

                {/* Status filter dropdown */}
                {showStatusFilter && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() =>
                          table.getColumn("status")?.setFilterValue("")
                        }
                      >
                        All Statuses
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          table.getColumn("status")?.setFilterValue("paid")
                        }
                      >
                        Paid
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          table.getColumn("status")?.setFilterValue("pending")
                        }
                      >
                        Pending
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          table.getColumn("status")?.setFilterValue("unpaid")
                        }
                      >
                        Unpaid
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}

                {/* View toggle */}
                {showViewToggle && (
                  <div className="flex border rounded-md p-1">
                    <Button
                      variant={viewMode === "table" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("table")}
                      className="h-8 px-2"
                    >
                      <TableIcon className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "card" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("card")}
                      className="h-8 px-2"
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Table View */}
        {viewMode === "table" && (
          <Card>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <TableHead key={header.id}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>
                <TableBody>
                  {table.getRowModel().rows?.length ? (
                    table.getRowModel().rows.map((row) => (
                      <TableRow
                        key={row.id}
                        data-state={row.getIsSelected() && "selected"}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id}>
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={tableColumns.length}
                        className="h-24 text-center"
                      >
                        No invoices found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        )}

        {/* Card View */}
        {viewMode === "card" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {table.getRowModel().rows.map((row) => (
              <Card key={row.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">
                        {row.original.plan?.name || "Invoice"}
                      </CardTitle>
                      <CardDescription>
                        {formatDate(row.original.invoiceDate)}
                      </CardDescription>
                    </div>
                    <Badge className={cn(getStatusColor(row.original.status))}>
                      {row.original.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {row.original.amount !== undefined && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">Amount</span>
                        <span className="font-semibold">
                          {formatCurrency(
                            row.original.amount || 0,
                            row.original.currency || "USD"
                          )}
                        </span>
                      </div>
                    )}
                    {row.original.plan?.interval && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          Billing Cycle
                        </span>
                        <span className="text-sm">
                          {row.original.plan.interval}
                        </span>
                      </div>
                    )}
                    {row.original.billingEmail && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">Email</span>
                        <span className="text-sm truncate max-w-[150px]">
                          {row.original.billingEmail}
                        </span>
                      </div>
                    )}
                    <div className="pt-3 border-t">
                      {row.original.hostedInvoiceUrl && (
                        <div className="flex justify-between gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            asChild
                          >
                            <a
                              href={row.original.hostedInvoiceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-4 w-4 mr-2" />
                              View
                            </a>
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Invoices;
