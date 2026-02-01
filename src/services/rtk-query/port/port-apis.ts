import { appApi } from "@/services/rtk-base-api-service";
import { Technology, Website, CertificateInfo, SSLCardsData, TechnologyCardsData, TechnologyCardsResponse, TechnologyTableData } from "./port-type";

const portApi = appApi
  .enhanceEndpoints({
    addTagTypes: ["Port"],
  })
  .injectEndpoints({
    endpoints: (build) => ({
      technologiesList: build.query<Technology[], string | undefined>({
        query: (companyId) => ({
          url: `/port/technologies/${companyId}`,
          method: "GET",
        }),
      }),
      websitesList: build.query<Website[], string | undefined>({
        query: (companyId) => ({
          url: `/port/websites/${companyId}`,
          method: "GET",
        }),
      }),
      SSLCards: build.query<SSLCardsData[], string | undefined>({
        query: (companyId) => ({
          url: `/port/ssl-counts/${companyId}`,
          method: "GET",
        }),
      }),
      SSLTable: build.query<CertificateInfo[], string | undefined>({
        query: (companyId) => ({
          url: `/port/ssl/${companyId}`,
          method: "GET",
        }),
      }),
      TechnologiesCards: build.query<TechnologyCardsResponse, string | undefined>({
        query: (companyId) => ({
          url: `/port/technologies-count/${companyId}`,
          method: "GET",
        }),
      }),
      TechnologiesTable: build.query<TechnologyTableData[], string | undefined>({
        query: (companyId) => ({
          url: `/port/technologies-lists/${companyId}`,
          method: "GET",
        }),
      }),
    }),
  });

export const { useTechnologiesListQuery, useWebsitesListQuery, useSSLCardsQuery, useSSLTableQuery, useTechnologiesCardsQuery, useTechnologiesTableQuery } = portApi;
