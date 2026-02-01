export interface Plan {
  id: string;
  name: string;
  description: string;
  amount: string;
  stripePriceId: string;
  features: string[];
}

export interface CurrentPlanData {
  currentPlan: CurrentPlan;
  currentSubscription: CurrentSubscription;
}

export interface CurrentPlan {
  id: string;
  stripePriceId?: string;
  stripeProductId?: string;
  name: string;
  description: string;
  amount: string;
  currency: string;
  interval: string;
  features: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CurrentSubscription {
  id?: string;
  stripeSubscriptionId: string;
  status: string;
  stripePriceId?: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  createdAt?: string;
  updatedAt?: string;
  companyId?: string;
}
