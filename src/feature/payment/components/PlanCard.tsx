import { Plan } from "@/services/rtk-query/plan/plan-type";
import { CheckIcon, RefreshCw, StarIcon } from "lucide-react";
import React from "react";
import CheckoutButton from "./checkoutButton";

interface PlanCardProps {
  plan: Plan;
  currentSubscription: any;
  companyId: string;
  isCurrentPlan?: boolean;
  onPlanChange?: (plan: Plan) => void;
}

const PlanCard: React.FC<PlanCardProps> = ({
  plan,
  companyId,
  currentSubscription,
  isCurrentPlan = false,
  onPlanChange,
}) => {
  const { name, description, amount, features, stripePriceId } = plan;

  // Check if this is the current plan

  // Check if subscription is active and not canceling
  const isSubscribed = ["active", "trialing", "past_due"].includes(
    currentSubscription?.status
  );
  const isActivePlan = isCurrentPlan && isSubscribed;

  // const isCanceling = currentSubscription?.cancelAtPeriodEnd;

  // Determine button state and text
  const getButtonConfig = () => {
    if (isActivePlan) {
      return {
        text: "Current Plan",
        disabled: true,
        variant: "current" as const,
      };
    }

    if (isSubscribed) {
      return {
        text: "Change to this Plan",
        disabled: false,
        variant: "change" as const,
      };
    }

    return {
      text: "Subscribe Now",
      disabled: false,
      variant: "subscribe" as const,
    };
  };

  const buttonConfig = getButtonConfig();

  // Determine card highlight
  const isPopular =
    name.toLowerCase().includes("pro") ||
    name.toLowerCase().includes("business");

  const handleClick = () => {
    if (buttonConfig.variant === "change" && onPlanChange) {
      onPlanChange(plan);
    }
  };

  return (
    <div
      className={`relative w-full max-w-lg mb-5 group ${
        isActivePlan ? "opacity-100" : "opacity-100"
      }`}
    >
      {/* Popular badge */}
      {isPopular && !isActivePlan && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-gradient-to-r from-lime-500 to-emerald-500 text-black text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-lime-500/25">
            MOST POPULAR
          </div>
        </div>
      )}

      {/* Current plan badge */}
      {isActivePlan && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-blue-500/25">
            CURRENT PLAN
          </div>
        </div>
      )}

      {/* Enhanced glow effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-br rounded-3xl backdrop-blur-2xl border transition-all duration-500 scale-100 group-hover:scale-[1.02] ${
          isActivePlan
            ? "from-blue-400/20 via-white/10 to-black/10 border-blue-500/30"
            : isPopular
            ? "from-lime-400/20 via-white/10 to-black/10 border-lime-500/30"
            : "from-white/5 via-white/5 to-black/10 border-white/20"
        }`}
      />

      {/* Animated border gradient */}
      <div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-[1.02] ${
          isActivePlan
            ? "from-blue-400/0 via-blue-100/50 to-blue-400/0"
            : isPopular
            ? "from-lime-400/0 via-lime-100/50 to-lime-400/0"
            : "from-white/0 via-white/30 to-white/0"
        }`}
      />

      {/* Floating effect container */}
      <div className="relative flex flex-col h-full gap-6 lg:gap-8 z-10 p-6 md:p-8 rounded-3xl transform transition-all duration-500 ease-out group-hover:-translate-y-2">
        {/* Header section */}
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`w-2 h-2 rounded-full group-hover:animate-pulse group-hover:scale-150 transition-transform duration-100 ${
                  isActivePlan
                    ? "bg-blue-400"
                    : isPopular
                    ? "bg-lime-400"
                    : "bg-white"
                }`}
              />
              <p
                className={`text-lg lg:text-xl font-bold capitalize group-hover:scale-105 transition-transform duration-100 ${
                  isActivePlan ? "text-blue-100" : "text-white"
                }`}
              >
                {name}
              </p>
            </div>
            <p className="text-gray-100/80 text-sm ">{description}</p>
          </div>
        </div>

        {/* Price section */}
        <div className="flex items-end gap-2 transform transition-transform duration-100">
          <p
            className={`text-5xl tracking-tight font-black group-hover:scale-105 transition-transform duration-100 ${
              isActivePlan ? "text-blue-50" : "text-white"
            }`}
          >
            ${amount}
          </p>
          <div className="flex flex-col justify-end mb-1">
            <p
              className={`text-xs uppercase font-semibold group-hover:scale-105 transition-transform duration-100 ${
                isActivePlan
                  ? "text-blue-400"
                  : isPopular
                  ? "text-lime-400"
                  : "text-gray-400"
              }`}
            >
              USD
            </p>
            <p className="text-xs text-gray-400 group-hover:text-gray-100 transition-colors duration-100">
              /month
            </p>
          </div>
        </div>

        {/* Features list */}
        <div className="space-y-3 leading-relaxed flex-1">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 group/item transform transition-all duration-100 hover:translate-x-2"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div
                className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center group-hover/item:scale-110 transition-all duration-100 ${
                  isActivePlan
                    ? "bg-blue-400/20 group-hover/item:bg-blue-400/40"
                    : isPopular
                    ? "bg-lime-400/20 group-hover/item:bg-lime-400/40"
                    : "bg-white/20 group-hover/item:bg-white/40"
                }`}
              >
                <CheckIcon
                  size={14}
                  className={`transition-colors duration-100 ${
                    isActivePlan
                      ? "text-blue-400 group-hover/item:text-blue-100"
                      : isPopular
                      ? "text-lime-400 group-hover/item:text-lime-100"
                      : "text-white group-hover/item:text-gray-100"
                  }`}
                />
              </div>
              <span className="text-gray-200 text-sm group-hover/item:text-white group-hover/item:font-medium transition-all duration-100">
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-2">
          {buttonConfig.variant === "subscribe" ? (
            <CheckoutButton
              priceId={stripePriceId}
              companyId={companyId}
              disabled={buttonConfig.disabled}
              className={`w-full font-bold py-3 px-6 rounded-xl hover:shadow-2xl border transition-all duration-300 ${
                isPopular
                  ? "bg-gradient-to-r from-lime-500 to-lime-600 hover:from-lime-400 hover:to-lime-500 text-black hover:shadow-lime-500/50 border-lime-400/30 hover:border-lime-100/50"
                  : "bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white hover:shadow-white/20 border-white/20 hover:border-white/40"
              }`}
            >
              <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000" />

              <span className="flex items-center justify-center gap-2 relative z-10">
                {buttonConfig.text}
                <StarIcon
                  size={16}
                  className="transition-transform duration-300 group-hover/btn:rotate-90 group-hover/btn:scale-125"
                />
              </span>
            </CheckoutButton>
          ) : buttonConfig.variant === "change" ? (
            <button
              onClick={handleClick}
              disabled={buttonConfig.disabled}
              className="group/btn relative overflow-hidden w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold py-3 px-6 rounded-xl hover:shadow-2xl hover:shadow-amber-500/50 border border-amber-400/30 hover:border-amber-100/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000" />

              <span className="flex items-center justify-center gap-2 relative z-10">
                <RefreshCw
                  size={16}
                  className="transition-transform duration-300 group-hover/btn:rotate-180"
                />
                {buttonConfig.text}
              </span>
            </button>
          ) : (
            <button
              disabled={true}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-bold py-3 px-6 rounded-xl border border-blue-400/30 cursor-default"
            >
              <span className="flex items-center justify-center gap-2">
                <CheckIcon size={16} />
                {buttonConfig.text}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlanCard;
