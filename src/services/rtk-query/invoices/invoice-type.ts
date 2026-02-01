export interface Invoice {
  id?: string;
  stripeInvoiceId?: string;
  stripeSubscriptionId?: string;
  companyId?: string;
  amount?: string;
  invoiceDate: string;
  paidDate: string;
  hostedInvoiceUrl: string;
  invoicePdfUrl: string;
  billingEmail: string;
  createdAt: string;
  updatedAt: string;
  status: string;
  currency: string;
  plan: {
    name: string;
    description: string;
    amount: string;
    currency: string;
    interval: string;
    features: string[];
  };
}
