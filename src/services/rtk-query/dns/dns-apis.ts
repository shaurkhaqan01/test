import { appApi } from "@/services/rtk-base-api-service";
import { DNSByTypeRecordListData, DNSCardData, EmailDMARCandSPFListData, MXRecordData, DNSAssetTableData } from "./dns-type";

const DNSApi = appApi
    .enhanceEndpoints({
        addTagTypes: ["DNS"],
    })
    .injectEndpoints({
        endpoints: (build) => ({
            DNSCardsData: build.query<DNSCardData[], string | undefined>({
                query: (companyId) => ({
                    url: `/dns/dns-counts/${companyId}`,
                    method: "GET",
                }),
            }),
            DNSbyTypeList: build.query<DNSByTypeRecordListData[], string | undefined>({
                query: (companyId) => ({
                    url: `/dns/by-type/${companyId}`,
                    method: "GET",
                }),
            }),
            EmailMXList: build.query<MXRecordData[], string | undefined>({
                query: (companyId) => ({
                    url: `/dns/email/${companyId}`,
                    method: "GET",
                }),
            }),
            EmailDMARCandSPFList: build.query<EmailDMARCandSPFListData[], string | undefined>({
                query: (companyId) => ({
                    url: `/dns/dns-records/${companyId}`,
                    method: "GET",
                }),
            }),
            DNSAssetTable: build.query<DNSAssetTableData[], string | undefined>({
                query: (companyId) => ({
                    url: `/dns/dns-asset/${companyId}`,
                    method: "GET",
                }),
            }),
        }),
    });

export const { useDNSCardsDataQuery, useDNSbyTypeListQuery, useEmailMXListQuery, useEmailDMARCandSPFListQuery, useDNSAssetTableQuery } = DNSApi;
