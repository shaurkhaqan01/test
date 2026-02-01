import { appApi } from "@/services/rtk-base-api-service";
import { DashboardResponse } from "./dashboard-type";

const dashboardApi = appApi
  .enhanceEndpoints({
    addTagTypes: ["Dashboard"],
  })
  .injectEndpoints({
    endpoints: (build) => ({
      DashboardCardsData: build.query<DashboardResponse, string | undefined>({
        query: (companyId) => ({
          url: `/domain/dashboard-counts/${companyId}`,
          method: "GET",
        }),
      }),
    }),
  });

export const { useDashboardCardsDataQuery } = dashboardApi;
