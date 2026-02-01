import { appApi } from "@/services/rtk-base-api-service";
import { HostLocation } from "./host-type";

const hostApi = appApi
    .enhanceEndpoints({
        addTagTypes: ["Host"],
    })
    .injectEndpoints({
        endpoints: (build) => ({
            hostLocationsForMap: build.query<HostLocation[], string | undefined>({
                query: (companyId) => ({
                    url: `/host/by-location/${companyId}`,
                    method: "GET",
                }),
            }),
        }),
    });

export const { useHostLocationsForMapQuery } = hostApi;
