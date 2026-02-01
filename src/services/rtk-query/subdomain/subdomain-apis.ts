import { appApi } from "@/services/rtk-base-api-service";
import { Subdomain } from "./subdomain-type";

const subdomainApi = appApi
  .enhanceEndpoints({
    addTagTypes: ["Subdomain"],
  })
  .injectEndpoints({
    endpoints: (build) => ({
      subdomainList: build.query<Subdomain[], string | undefined>({
        query: (companyId) => ({
          url: `/sub-domain/by-company/${companyId}`,
          method: "GET",
        }),
      }),
    }),
  });

export const { useSubdomainListQuery } = subdomainApi;
