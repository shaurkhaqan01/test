export interface Technology {
  technology: string;
  count: number;
}

export interface Website {
  name: string;
}

export interface SSLCardsData {
  name: string;
  count: number;
}

export interface CertificateInfo {
  issuer: string;
  subject: string;
  validTo: string;
  validFrom: string;
  daysLeft: number;
  status: "Active" | "InActive" | "Pending";
}

export interface TechnologyCardsData {
  name: string,
  count: number
}

export interface TechnologyCardsResponse {
  data: TechnologyCardsData[];
  totalScore: number;
  percentage: number;
}

export interface TechnologyTableData {
  technology: string,
  subdomain: string,
  port: string
}
