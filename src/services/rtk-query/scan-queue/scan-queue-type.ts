export interface ScanQueueResponse {
  status: "running" | "success" | "failed" | "pending";
  message?: string;
}

