import { appApi } from "@/services/rtk-base-api-service";
import {
  CancelSubscriptionRequest,
  ChangeSubscriptionPlanRequest,
  CreateCheckoutSessionRequest,
  CreateCheckoutSessionResponse,
  ReactivateSubscriptionRequest,
} from "./stripe-type";

export const stripeApi = appApi
  .enhanceEndpoints({
    addTagTypes: ["Subscription"],
  })
  .injectEndpoints({
    endpoints: (build) => ({
      createCheckoutSession: build.mutation<
        CreateCheckoutSessionResponse,
        CreateCheckoutSessionRequest
      >({
        query: (body) => ({
          url: "/stripe/create-checkout-session",
          method: "POST",
          body,
        }),
      }),

      changeSubscriptionPlan: build.mutation<
        CreateCheckoutSessionResponse,
        ChangeSubscriptionPlanRequest
      >({
        query: (body) => ({
          url: "/stripe/change-subscription-plan",
          method: "POST",
          body,
        }),
      }),
      cancelSubscription: build.mutation<void, CancelSubscriptionRequest>({
        query: (body) => ({
          url: "/stripe/cancel-subscription",
          method: "POST",
          body,
        }),
        invalidatesTags: [{ type: "Plan", id: "Current-Plan" }],
      }),
      reactivateSubscription: build.mutation<
        void,
        ReactivateSubscriptionRequest
      >({
        query: (body) => ({
          url: "/stripe/reactivate-subscription",
          method: "POST",
          body,
        }),
        invalidatesTags: [{ type: "Plan", id: "Current-Plan" }],
      }),

      updateBillingInfo: build.mutation<any, { companyId: string }>({
        query: (body) => ({
          url: `/stripe/update/billing-info`,
          method: "POST",
          body,
        }),
      }),

      verifyPayment: build.query<any, string | undefined>({
        providesTags: [{ type: "Plan", id: "Current-Plan" }],
        query: (sessionId) => ({
          url: `/stripe/verify-payment/${sessionId}`,
          method: "GET",
        }),
      }),
    }),
  });

export const {
  useCreateCheckoutSessionMutation,
  useChangeSubscriptionPlanMutation,
  useCancelSubscriptionMutation,
  useReactivateSubscriptionMutation,
  useVerifyPaymentQuery,
  useUpdateBillingInfoMutation,
  useLazyVerifyPaymentQuery,
} = stripeApi;
