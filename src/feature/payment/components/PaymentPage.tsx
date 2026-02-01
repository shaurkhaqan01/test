// app/pricing/page.tsx (or wherever your page is located)
"use client";

import { LoadingSpinner } from "@/components/core/loader/loader";
import { cn } from "@/lib/utils";
import React from "react";
import CurrentPlanStatus from "./CurrentPlanStatus";
import { PaymentStatusDialog } from "./PaymentStatusDialog";
import PlanCard from "./PlanCard";
import { PlanChangeDialog } from "./PlanChangeDialog";
import { usePaymentLogic } from "./usePaymentLogic";

const PaymentPage: React.FC = () => {
  const {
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

    // Actions
    handleSubscribe,
    handleCancelSubscription,
    handleReactivateSubscription,
    handleUpdateBillingInfo,
    initiatePlanChange,
    handleChangeSubscription,
  } = usePaymentLogic();

  return (
    <>
      {isLoading ? (
        <div className="flex justify-center items-center h-full min-h-[60vh]">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div
          className={cn(
            "gap-6 w-full items-center justify-center p-4 md:p-6 lg:p-10"
          )}
        >
          {/* Heading */}
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Choose Your Plan
            </h2>
            <p className="text-gray-300 text-base lg:text-lg max-w-2xl mx-auto">
              Select the perfect plan for your business needs.
            </p>
          </div>

          {/* Plans Carousel */}
          {/* <div className="mb-8 lg:mb-12">
            <CarouselWrapper
              customClasses="pt-3 pb-3"
              data={plansList || []}
              renderItem={(plan) => (
                <PricingCard
                  key={plan.id}
                  plan={plan}
                  currentSubscription={currentPlan?.currentSubscription}
                  companyId={companyId}
                  isCurrentPlan={plan.id === currentPlan?.currentPlan?.id}
                  onPlanChange={initiatePlanChange}
                />
              )}
            />
          </div> */}

          <div className="container mx-auto px-4">
            {plansList && plansList.length > 0 && (
              <div
                className="grid gap-6 mb-6"
                style={{
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                }}
              >
                {plansList.map((plan) => (
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    currentSubscription={currentPlan?.currentSubscription}
                    companyId={companyId}
                    isCurrentPlan={plan.id === currentPlan?.currentPlan?.id}
                    onPlanChange={initiatePlanChange}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Current Subscription Section */}
          {currentPlan?.currentPlan && currentPlan?.currentSubscription && (
            <div className="mb-8">
              <CurrentPlanStatus
                currentPlan={currentPlan.currentPlan}
                currentSubscription={currentPlan.currentSubscription}
                plans={plansList || []}
                onCancelSubscription={handleCancelSubscription}
                onReactivateSubscription={handleReactivateSubscription}
                onUpdatePayment={handleUpdateBillingInfo}
                handleSubscribe={handleSubscribe}
                isLoading={isActionLoading}
                refetchingPlanDetails={isCurrentPlanFetching}
                isChangingPlan={isPlanChangeLoading}
              />
            </div>
          )}

          {/* Payment Status Dialog */}
          <PaymentStatusDialog
            open={showPaymentStatusDialog}
            onClose={() => setShowPaymentStatusDialog(false)}
            title="Payment Status"
            data={paymentVerification}
            isLoading={isPaymentStatusLoading}
          />

          {/* Plan Change Dialog */}
          {selectedPlanForChange && currentPlan?.currentPlan && (
            <PlanChangeDialog
              open={showPlanChangeDialog}
              onClose={() => {
                setShowPlanChangeDialog(false);
                setSelectedPlanForChange(null);
              }}
              onConfirm={handleChangeSubscription}
              currentPlan={currentPlan.currentPlan}
              newPlan={selectedPlanForChange}
              isLoading={isPlanChangeLoading}
            />
          )}
        </div>
      )}
    </>
  );
};

export default PaymentPage;
