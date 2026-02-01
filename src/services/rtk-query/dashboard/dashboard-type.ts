import { ReactNode } from "react";

export interface DashboardCardData {
  name: string;
  count: number;
  maxValue?: number;
  percentChange?: number;
  icon?: ReactNode;
}

export interface DashboardResponse {
  data: DashboardCardData[];
  totalScore: number;
  percentage: number;
}
