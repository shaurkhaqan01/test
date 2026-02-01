import { ReactNode } from "react";

export interface DNSCardData {
    name: string;
    count: number;
    maxValue?: number;
    percentChange?: number;
    icon?: ReactNode;
}

export interface DNSByTypeRecordListData {
    type: string;
    count: string;
}

export interface MXRecordData {
    host: string;
    ipv4: string[];
    priority: number;
}

export interface EmailDMARCandSPFListData {
    DMARC: string[];
    SPF: string[];
};

interface DNSValue {
    value: string;
}

export interface DNSAssetTableData {
    id: string;
    value: DNSValue;
    type: string;
    createdAt: string;
    updatedAt: string;
}
