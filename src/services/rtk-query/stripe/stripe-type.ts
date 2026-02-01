export interface CreateCheckoutSessionRequest {
  priceId: string;
  companyId: string;
}
export interface ChangeSubscriptionPlanRequest {
  companyId: string;
  priceId: string;
  changeType: "upgrade" | "downgrade";
}

export interface CreateCheckoutSessionResponse {
  sessionId: string;
  url: string;
}

export interface CancelSubscriptionRequest {
  subscriptionId: string;
}

export interface ReactivateSubscriptionRequest {
  subscriptionId: string;
}
