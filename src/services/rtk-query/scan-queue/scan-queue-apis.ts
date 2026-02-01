import { appApi } from "@/services/rtk-base-api-service";
import { ScanQueueResponse } from "./scan-queue-type";

const scanQueueApi = appApi
  .enhanceEndpoints({
    addTagTypes: ["ScanQueue"],
  })
  .injectEndpoints({
    endpoints: (build) => ({
      scanQueueStatus: build.query<ScanQueueResponse, string | undefined>({
        query: (domainId) => ({
          url: `/scan-queue/${domainId}`,
          method: "GET",
        }),
      }),
    }),
  });

export const { useScanQueueStatusQuery } = scanQueueApi;

