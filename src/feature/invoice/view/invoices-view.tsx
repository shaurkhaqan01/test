"use client";

import { Button } from "@/components/ui/button";
import { useInvoicesListQuery } from "@/services/rtk-query/invoices/invoice-apis";
import { useUpdateBillingInfoMutation } from "@/services/rtk-query/stripe/stripe-api";
import { skipToken } from "@reduxjs/toolkit/query";
import { createColumnHelper } from "@tanstack/react-table";
import { ExternalLink } from "lucide-react";
import { useSession } from "next-auth/react";
import Invoices from "../components/invoices";

interface Invoice {
  id?: string;
  stripeInvoiceId?: string;
  stripeSubscriptionId?: string;
  companyId?: string;
  amount?: string;
  invoiceDate: string;
  paidDate?: string;
  hostedInvoiceUrl?: string;
  invoicePdfUrl?: string;
  billingEmail?: string;
  createdAt?: string;
  updatedAt?: string;
  status: string;
  currency?: string;
  plan?: {
    name: string;
    description?: string;
    amount?: string;
    currency?: string;
    interval?: string;
    features?: string[];
  };
}

export default function InvoicesView() {
  const { data: session } = useSession();

  const {
    data: invoicesList,
    isLoading: isInvoicesListLoading,
    isFetching: isInvoicesListFetching,
  } = useInvoicesListQuery(session?.user?.companyId ?? skipToken);

  const [updateBillingInfo, { isLoading: isReactivateLoading }] =
    useUpdateBillingInfoMutation();

  const columnHelper = createColumnHelper<Invoice>();

  const columns = [
    columnHelper.accessor("invoiceDate", {
      header: "Invoice Date",
      cell: ({ getValue }) => {
        const date = getValue();
        return new Date(date).toLocaleDateString();
      },
    }),

    columnHelper.accessor("plan.name", {
      header: "Plan Name",
      cell: ({ getValue }) => getValue() || "N/A",
    }),

    columnHelper.accessor("amount", {
      header: "Amount",
      cell: ({ row }) => {
        const amount = row.original.amount || "0";
        const currency = row.original.currency || "USD";

        return new Intl.NumberFormat("en-US", {
          style: "currency",
          currency,
        }).format(parseFloat(amount));
      },
    }),

    columnHelper.accessor("status", {
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue();
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs ${
              status === "paid"
                ? "bg-green-100 text-green-800"
                : status === "pending"
                ? "bg-yellow-100 text-yellow-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {status}
          </span>
        );
      },
    }),

    columnHelper.accessor("billingEmail", {
      header: "Billing Email",
      cell: ({ getValue }) => getValue() || "N/A",
    }),

    columnHelper.accessor("hostedInvoiceUrl", {
      header: "Action",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" asChild>
            <a
              href={row.original.hostedInvoiceUrl ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4 mr-1" />
              View
            </a>
          </Button>
        </div>
      ),
    }),
  ];

  return (
    <Invoices
      data={invoicesList || []}
      columns={columns || []}
      isLoading={isInvoicesListLoading || isInvoicesListFetching}
      showViewToggle={true}
      showGlobalSearch={true}
      showStatusFilter={true}
      defaultViewMode="table"
    />
  );
}
