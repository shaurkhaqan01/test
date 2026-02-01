import { LoadingSpinner } from "@/components/core/loader/loader";
import {
  CurrentPlan,
  CurrentSubscription,
} from "@/services/rtk-query/plan/plan-type";
import {
  AlertCircle,
  Ban,
  Calendar,
  CheckCircle,
  ChevronDown,
  Clock,
  CreditCard,
  Loader2,
  XCircle,
} from "lucide-react";
import React, { useState } from "react";

export interface Plan {
  id: string;
  name: string;
  description: string;
  amount: string;
  stripePriceId: string;
  features: string[];
}

interface CurrentPlanStatusProps {
  currentPlan: CurrentPlan;
  currentSubscription: CurrentSubscription;
  onCancelSubscription: () => void;
  onReactivateSubscription: () => void;
  onUpdatePayment: () => void;
  handleSubscribe: (planId?: string) => void;
  isLoading?: boolean;
  isChangingPlan?: boolean;
  refetchingPlanDetails?: boolean;
  plans?: Plan[];
}

const CurrentPlanStatus: React.FC<CurrentPlanStatusProps> = ({
  currentPlan,
  currentSubscription,
  onCancelSubscription,
  onReactivateSubscription,
  onUpdatePayment,

  handleSubscribe,
  isLoading = false,
  isChangingPlan = false,
  refetchingPlanDetails = false,
  plans = [],
}) => {
  const { status, currentPeriodStart, currentPeriodEnd, cancelAtPeriodEnd } =
    currentSubscription;

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusConfig = (status: string, cancelAtPeriodEnd: boolean) => {
    const configs = {
      active: {
        icon: <CheckCircle className="w-5 h-5 text-green-500" />,
        title: "Active",
        description: cancelAtPeriodEnd
          ? "Your subscription will cancel at the end of the billing period"
          : "Your subscription is active and in good standing",
        badgeColor: "bg-green-500/20 text-green-400 border-green-500/30",
        showUpdatePayment: true,
        showCancel: !cancelAtPeriodEnd,
        showReactivate: false,
        button: cancelAtPeriodEnd
          ? null
          : {
              text: "Cancel Subscription",
              onClick: onCancelSubscription,
              variant: "outline" as const,
              isDropdown: false,
            },
      },
      canceling: {
        icon: <Clock className="w-5 h-5 text-amber-500" />,
        title: "Canceling",
        description: `Your subscription will end on ${formatDate(
          currentPeriodEnd
        )}`,
        badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
        showUpdatePayment: true,
        showCancel: false,
        showReactivate: true,
        button: {
          text: "Reactivate Subscription",
          onClick: onReactivateSubscription,
          variant: "primary" as const,
          isDropdown: false,
        },
      },
      past_due: {
        icon: <AlertCircle className="w-5 h-5 text-orange-500" />,
        title: "Past Due",
        description:
          "Your payment is past due. Please update your payment method",
        badgeColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
        showUpdatePayment: true,
        showCancel: true,
        showReactivate: false,
        button: {
          text: "Update Payment",
          onClick: onUpdatePayment,
          variant: "primary" as const,
          isDropdown: false,
        },
      },
      incomplete: {
        icon: <AlertCircle className="w-5 h-5 text-blue-500" />,
        title: "Incomplete",
        description: "Your subscription requires payment setup",
        badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        showUpdatePayment: true,
        showCancel: true,
        showReactivate: false,
        button: {
          text: "Complete Setup",
          onClick: onUpdatePayment,
          variant: "primary" as const,
          isDropdown: false,
        },
      },
      incomplete_expired: {
        icon: <XCircle className="w-5 h-5 text-red-500" />,
        title: "Incomplete Expired",
        description: "Your subscription setup has expired",
        badgeColor: "bg-red-500/20 text-red-400 border-red-500/30",
        showUpdatePayment: false,
        showCancel: false,
        showReactivate: false,
        button: {
          text: "Subscribe Again",
          onClick: () => {}, // Empty function for dropdown
          variant: "primary" as const,
          isDropdown: true,
        },
      },
      unpaid: {
        icon: <Ban className="w-5 h-5 text-red-500" />,
        title: "Unpaid",
        description: "Your subscription has been suspended due to non-payment",
        badgeColor: "bg-red-500/20 text-red-400 border-red-500/30",
        showUpdatePayment: true,
        showCancel: true,
        showReactivate: false,
        button: {
          text: "Update Payment",
          onClick: onUpdatePayment,
          variant: "primary" as const,
          isDropdown: false,
        },
      },
      canceled: {
        icon: <XCircle className="w-5 h-5 text-gray-500" />,
        title: "Canceled",
        description: "Your subscription has been canceled",
        badgeColor: "bg-gray-500/20 text-gray-400 border-gray-500/30",
        showUpdatePayment: false,
        showCancel: false,
        showReactivate: false,
        button: {
          text: "Subscribe Again",
          onClick: () => {}, // Empty function for dropdown
          variant: "primary" as const,
          isDropdown: true,
        },
      },
    };

    // Handle active but canceling state
    const effectiveStatus =
      status === "active" && cancelAtPeriodEnd ? "canceling" : status;
    return configs[effectiveStatus as keyof typeof configs] || configs.active;
  };

  const statusConfig = getStatusConfig(status, cancelAtPeriodEnd);
  const shouldShowDropdown =
    statusConfig.button?.isDropdown && plans.length > 0;
  const displayFeatures = showAllFeatures
    ? currentPlan.features
    : currentPlan.features.slice(0, 4);
  const hasMoreFeatures = currentPlan.features.length > 4;

  // Filter out current plan from available plans
  const availablePlans = plans.filter((plan) => plan.id !== currentPlan.id);

  return (
    <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-gray-700/30 rounded-2xl p-4 md:p-6 lg:p-8">
      {refetchingPlanDetails ? (
        <div className="flex justify-center items-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          {/* Header with Status */}
          <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-4">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">
                Current Subscription
              </h3>
              <p className="text-gray-300">{currentPlan.name}</p>
              <p className="text-sm text-gray-400 mt-1">
                {currentPlan.description}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${statusConfig.badgeColor}`}
              >
                {statusConfig.icon}
                <span className="text-sm font-medium">
                  {statusConfig.title}
                </span>
              </div>
              {cancelAtPeriodEnd && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-medium text-amber-400">
                    Ends {formatDate(currentPeriodEnd)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Plan Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Price and Billing Info */}
            <div className="space-y-6">
              <div>
                <p className="text-3xl font-bold text-white mb-2">
                  ${currentPlan.amount}
                  <span className="text-lg text-gray-400 font-normal ml-2">
                    /{currentPlan.interval}
                  </span>
                </p>
                <p className="text-gray-300 text-sm">
                  Billed{" "}
                  {currentPlan.interval === "month" ? "monthly" : "yearly"} in{" "}
                  {currentPlan.currency.toUpperCase()}
                </p>
              </div>

              <div className="bg-gray-800/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400">Current Billing Period:</span>
                </div>
                <div className="pl-6 space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Started:</span>
                    <span className="text-white">
                      {formatDate(currentPeriodStart)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">
                      {cancelAtPeriodEnd ? "Ends on:" : "Renews on:"}
                    </span>
                    <span
                      className={
                        cancelAtPeriodEnd ? "text-amber-400" : "text-white"
                      }
                    >
                      {formatDateTime(currentPeriodEnd)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-3">
                FEATURES INCLUDED
              </h4>
              <div className="space-y-2">
                {displayFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 text-sm text-gray-300 p-2 hover:bg-gray-800/30 rounded-lg transition-colors"
                  >
                    <CheckCircle className="w-4 h-4 text-lime-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
                {hasMoreFeatures && (
                  <button
                    onClick={() => setShowAllFeatures(!showAllFeatures)}
                    className="text-sm text-lime-400 hover:text-lime-300 transition-colors flex items-center gap-2 mt-2 ml-7"
                  >
                    {showAllFeatures ? (
                      <>
                        Show Less
                        <ChevronDown className="w-4 h-4 rotate-180" />
                      </>
                    ) : (
                      <>
                        Show {currentPlan.features.length - 4} More Features
                        <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Status Description */}
          <div className="bg-gray-800/30 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-300 flex items-start gap-2">
              {statusConfig.icon}
              <span>{statusConfig.description}</span>
            </p>
          </div>

          {/* Action Buttons Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Update Payment Button */}
            {statusConfig.showUpdatePayment && (
              <button
                onClick={onUpdatePayment}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-600 text-gray-300 hover:bg-gray-700/50 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CreditCard className="w-4 h-4" />
                Update Payment
              </button>
            )}

            {/* Cancel Subscription Button */}
            {statusConfig.showCancel && (
              <button
                onClick={onCancelSubscription}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 px-4 py-2.5 border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <XCircle className="w-4 h-4" />
                Cancel Subscription
              </button>
            )}

            {/* Reactivate Subscription Button */}
            {statusConfig.showReactivate && (
              <button
                onClick={onReactivateSubscription}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-lime-500 hover:bg-lime-400 text-black font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckCircle className="w-4 h-4" />
                Reactivate
              </button>
            )}

            {/* Subscribe Again Dropdown */}
            {shouldShowDropdown && (
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  disabled={isLoading}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-lime-500 hover:bg-lime-400 text-black font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    <>
                      Subscribe Again
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </>
                  )}
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-full min-w-[240px] bg-gray-800 border border-gray-700 rounded-xl shadow-2xl z-10 overflow-hidden">
                    <div className="py-1">
                      {availablePlans.map((plan) => (
                        <button
                          key={plan.id}
                          onClick={() => {
                            handleSubscribe(plan.id);
                            setIsDropdownOpen(false);
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-gray-700/50 transition-colors text-white flex items-center justify-between"
                        >
                          <div className="text-left">
                            <span className="font-medium block">
                              {plan.name}
                            </span>
                            <span className="text-xs text-gray-400">
                              {plan.description}
                            </span>
                          </div>
                          <span className="text-lime-400 font-semibold">
                            ${plan.amount}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default CurrentPlanStatus;
