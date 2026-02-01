import { Loader2 } from "lucide-react";
import React from "react";
import { usePaymentLogic } from "./usePaymentLogic";

interface CheckoutButtonProps {
  priceId: string;
  companyId: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

const CheckoutButton: React.FC<CheckoutButtonProps> = ({
  priceId,
  companyId,
  children,
  className,
  disabled = false,
  ...props
}) => {
  const {
    // Data
    currentPlan,

    // Loading States
    isCheckOutSessionLoading,

    // Actions
    handleSubscribe,
  } = usePaymentLogic();

  // Check if user already has an active subscription to this plan
  // const isCurrentPlan =
  //   currentPlan?.currentSubscription?.stripePriceId === priceId;
  // const isActive = currentPlan?.currentSubscription?.status === "active";

  // const isSubscribed = currentPlan?.currentSubscription?.status
  //   ? ["active", "trialing", "past_due"].includes(
  //       currentPlan?.currentSubscription?.status
  //     )
  //   : false;
  // const isActivePlan = isCurrentPlan && isSubscribed;

  // const isDisabled = disabled || isCheckOutSessionLoading || isActivePlan;

  return (
    <button
      onClick={() => handleSubscribe(priceId)}
      disabled={disabled || isCheckOutSessionLoading}
      className={`group/btn relative overflow-hidden transition-all duration-300 ${className} ${
        disabled
          ? "opacity-70 cursor-not-allowed"
          : "cursor-pointer hover:scale-[1.02]"
      }`}
      {...props}
    >
      {isCheckOutSessionLoading ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 size={16} className="animate-spin" />
          Processing...
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default CheckoutButton;
