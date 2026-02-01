import { appApi } from "@/services/rtk-base-api-service";
import { Invoice } from "./invoice-type";

const invoiceApi = appApi
  .enhanceEndpoints({
    addTagTypes: ["Invoice"],
  })
  .injectEndpoints({
    endpoints: (build) => ({
      invoicesList: build.query<Invoice[], string | undefined>({
        query: (companyId) => ({
          url: `/invoice/list/company/${companyId}`,
          method: "GET",
        }),
      }),
    }),
  });

export const { useInvoicesListQuery } = invoiceApi;
