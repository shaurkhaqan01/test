import {
  useCurrentPlanQuery,
  usePlansListQuery,
} from "@/services/rtk-query/plan/plan-apis";
import { Plan } from "@/services/rtk-query/plan/plan-type";
import {
  useCancelSubscriptionMutation,
  useChangeSubscriptionPlanMutation,
  useCreateCheckoutSessionMutation,
  useReactivateSubscriptionMutation,
  useUpdateBillingInfoMutation,
  useVerifyPaymentQuery,
} from "@/services/rtk-query/stripe/stripe-api";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

export const usePaymentLogic = () => {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const companyId = session?.user?.companyId || "";

  // --- URL Params & Dialog State ---
  const session_id = searchParams.get("session_id");
  const initialStatus = searchParams.get("status") ? true : false;

  const [showPaymentStatusDialog, setShowPaymentStatusDialog] =
    useState(initialStatus);
  const [showPlanChangeDialog, setShowPlanChangeDialog] = useState(false);
  const [selectedPlanForChange, setSelectedPlanForChange] =
    useState<Plan | null>(null);

  // --- Queries ---
  const {
    data: plansList,
    isLoading: isPlansLoading,
    isFetching: isPlansFetching,
  } = usePlansListQuery();

  const {
    data: currentPlan,
    isLoading: isCurrentPlanLoading,
    isFetching: isCurrentPlanFetching,
    refetch: refetchCurrentPlan,
  } = useCurrentPlanQuery(companyId, { skip: !companyId });

  const {
    data: paymentVerification,
    isLoading: isPayVerificationLoading,
    isFetching: isPayVerificationFetching,
  } = useVerifyPaymentQuery(session_id!, { skip: !session_id });

  // --- Mutations ---
  const [createCheckoutSession, { isLoading: isCheckOutSessionLoading }] =
    useCreateCheckoutSessionMutation();

  const [updateBillingInfo, { isLoading: isUpdateBillingInfoLoading }] =
    useUpdateBillingInfoMutation();

  const [changeSubscriptionPlan, { isLoading: isChangeSubscriptionLoading }] =
    useChangeSubscriptionPlanMutation();

  const [cancelSubscription, { isLoading: isCancelingLoading }] =
    useCancelSubscriptionMutation();

  const [reactivateSubscription, { isLoading: isReactivateLoading }] =
    useReactivateSubscriptionMutation();

  // --- Handlers ---

  // 1. Subscribe (Checkout)
  const handleSubscribe = useCallback(
    async (priceId?: string) => {
      const priceToUse =
        priceId || currentPlan?.currentSubscription?.stripePriceId;

      if (!priceToUse || !companyId) {
        console.error("No price ID or Company ID available");
        return;
      }

      try {
        const { url } = await createCheckoutSession({
          priceId: priceToUse,
          companyId,
        }).unwrap();

        if (url) window.location.href = url;
      } catch (err) {
        console.error("Subscription error:", err);
        // Add toast logic here if needed
      }
    },
    [createCheckoutSession, companyId, currentPlan]
  );

  // 2. Cancel Subscription
  const handleCancelSubscription = useCallback(async () => {
    const subId = currentPlan?.currentSubscription?.stripeSubscriptionId;
    if (!subId) return;

    try {
      await cancelSubscription({ subscriptionId: subId }).unwrap();
      refetchCurrentPlan();
    } catch (error) {
      console.error("Cancellation error:", error);
    }
  }, [currentPlan, cancelSubscription, refetchCurrentPlan]);

  // 3. Reactivate Subscription
  const handleReactivateSubscription = useCallback(async () => {
    const subId = currentPlan?.currentSubscription?.stripeSubscriptionId;
    if (!subId) return;

    try {
      await reactivateSubscription({ subscriptionId: subId }).unwrap();
      refetchCurrentPlan();
    } catch (error) {
      console.error("Reactivation error:", error);
    }
  }, [currentPlan, reactivateSubscription, refetchCurrentPlan]);

  // 4. Update Billing Info
  const handleUpdateBillingInfo = useCallback(async () => {
    if (!companyId) return;

    try {
      const { url } = await updateBillingInfo({ companyId }).unwrap();
      if (url) window.location.href = url;
    } catch (error) {
      console.error("Update billing info error:", error);
    }
  }, [companyId, updateBillingInfo]);

  // 5. Initiate Plan Change (Open Dialog)
  const initiatePlanChange = useCallback((plan: Plan) => {
    setSelectedPlanForChange(plan);
    setShowPlanChangeDialog(true);
  }, []);

  // 6. Confirm Plan Change (Execute Logic)
  const handleChangeSubscription = useCallback(async () => {
    if (!selectedPlanForChange || !currentPlan?.currentPlan || !companyId) {
      return;
    }

    try {
      // Calculate Upgrade vs Downgrade
      const isUpgrade =
        parseFloat(selectedPlanForChange.amount || "0") >
        parseFloat(currentPlan.currentPlan.amount || "0");
      const changeType = isUpgrade
        ? ("upgrade" as const)
        : ("downgrade" as const);

      const { url } = await changeSubscriptionPlan({
        companyId,
        priceId: selectedPlanForChange.stripePriceId,
        changeType,
      }).unwrap();

      if (url) {
        // If Stripe requires payment immediately (proration)
        window.location.href = url;
      } else {
        // If change is immediate without payment
        refetchCurrentPlan();
        setShowPlanChangeDialog(false);
        setSelectedPlanForChange(null);
      }
    } catch (error) {
      console.error("Plan change error:", error);
    }
  }, [
    companyId,
    selectedPlanForChange,
    currentPlan,
    changeSubscriptionPlan,
    refetchCurrentPlan,
  ]);

  // --- Derived State ---
  const isLoading = isPlansLoading || isPlansFetching || isCurrentPlanLoading;

  const isActionLoading =
    isCancelingLoading || isReactivateLoading || isCheckOutSessionLoading; // Grouped subscribe loading here

  const isPlanChangeLoading =
    isChangeSubscriptionLoading || isUpdateBillingInfoLoading;

  const isPaymentStatusLoading =
    isPayVerificationLoading || isPayVerificationFetching;

  return {
    // Data
    companyId,
    plansList,
    currentPlan,
    paymentVerification,

    // UI State
    showPaymentStatusDialog,
    setShowPaymentStatusDialog,
    showPlanChangeDialog,
    setShowPlanChangeDialog,
    selectedPlanForChange,
    setSelectedPlanForChange,

    // Loading States
    isLoading,
    isActionLoading,
    isPlanChangeLoading,
    isPaymentStatusLoading,
    isCurrentPlanFetching,
    isCheckOutSessionLoading,

    // Actions
    handleSubscribe,
    handleCancelSubscription,
    handleReactivateSubscription,
    handleUpdateBillingInfo,
    initiatePlanChange,
    handleChangeSubscription,
  };
};
