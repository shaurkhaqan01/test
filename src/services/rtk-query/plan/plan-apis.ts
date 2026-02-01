import { appApi } from "@/services/rtk-base-api-service";
import { CurrentPlanData, Plan } from "./plan-type";

const planApi = appApi
  .enhanceEndpoints({
    addTagTypes: ["Plan"],
  })
  .injectEndpoints({
    endpoints: (build) => ({
      plansList: build.query<Plan[], void>({
        query: () => ({
          url: `/plan`,
          method: "GET",
        }),
      }),
      currentPlan: build.query<CurrentPlanData, string | undefined>({
        providesTags: [{ type: "Plan", id: "Current-Plan" }],
        query: (companyId) => ({
          url: `/plan/current-plan/${companyId}`,
          method: "GET",
        }),
      }),
    }),
  });

export const { usePlansListQuery, useCurrentPlanQuery } = planApi;
