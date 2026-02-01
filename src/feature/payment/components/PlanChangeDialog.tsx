import { CurrentPlan, Plan } from "@/services/rtk-query/plan/plan-type";
import { AlertTriangle, CheckCircle, Loader2, X } from "lucide-react";

interface PlanChangeDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  currentPlan: CurrentPlan;
  newPlan: Plan;
  isLoading?: boolean;
}

export const PlanChangeDialog: React.FC<PlanChangeDialogProps> = ({
  open,
  onClose,
  onConfirm,
  currentPlan,
  newPlan,
  isLoading = false,
}) => {
  if (!open) return null;

  const isUpgrade = parseFloat(newPlan.amount) > parseFloat(currentPlan.amount);
  const amountDifference = Math.abs(
    parseFloat(newPlan.amount) - parseFloat(currentPlan.amount.toString())
  );
  const percentageChange =
    (amountDifference / parseFloat(currentPlan.amount.toString())) * 100;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-54 p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl max-w-md w-full shadow-2xl animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-lg ${
                isUpgrade ? "bg-lime-500/20" : "bg-amber-500/20"
              }`}
            >
              <AlertTriangle
                className={`w-6 h-6 ${
                  isUpgrade ? "text-lime-400" : "text-amber-400"
                }`}
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">
                {isUpgrade ? "Upgrade Plan" : "Downgrade Plan"}
              </h3>
              <p className="text-sm text-gray-400">Confirm your plan change</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Plan Comparison */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-800/50 rounded-xl">
              <div className="text-center flex-1">
                <p className="text-sm text-gray-400 mb-1">Current Plan</p>
                <p className="text-white font-bold text-lg">
                  {currentPlan.name}
                </p>
                <p className="text-gray-300">${currentPlan.amount}/month</p>
              </div>

              <div className="flex flex-col items-center mx-4">
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                  <div
                    className={`w-3 h-0.5 ${
                      isUpgrade ? "bg-lime-400" : "bg-amber-400"
                    }`}
                  />
                </div>
                <div
                  className={`text-xs font-semibold mt-1 ${
                    isUpgrade ? "text-lime-400" : "text-amber-400"
                  }`}
                >
                  {percentageChange > 50 ? "Significant " : ""}
                  {isUpgrade ? "Upgrade" : "Downgrade"}
                </div>
              </div>

              <div className="text-center flex-1">
                <p className="text-sm text-gray-400 mb-1">New Plan</p>
                <p className="text-white font-bold text-lg">{newPlan.name}</p>
                <p className="text-gray-300">${newPlan.amount}/month</p>
              </div>
            </div>

            {/* Change Details */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isUpgrade ? "bg-lime-500/20" : "bg-amber-500/20"
                  }`}
                >
                  <CheckCircle
                    className={`w-3 h-3 ${
                      isUpgrade ? "text-lime-400" : "text-amber-400"
                    }`}
                  />
                </div>
                <div>
                  <p className="text-white font-medium">
                    {isUpgrade ? "Immediate access" : "Access continues"}
                  </p>
                  <p className="text-sm text-gray-400">
                    {isUpgrade
                      ? "You'll get immediate access to all new features"
                      : "Your current features will continue until the end of billing period"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isUpgrade ? "bg-lime-500/20" : "bg-amber-500/20"
                  }`}
                >
                  <CheckCircle
                    className={`w-3 h-3 ${
                      isUpgrade ? "text-lime-400" : "text-amber-400"
                    }`}
                  />
                </div>
                <div>
                  <p className="text-white font-medium">Prorated billing</p>
                  <p className="text-sm text-gray-400">
                    You'll receive a prorated {isUpgrade ? "charge" : "credit"}{" "}
                    for the remaining days in your billing cycle
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isUpgrade ? "bg-lime-500/20" : "bg-amber-500/20"
                  }`}
                >
                  <CheckCircle
                    className={`w-3 h-3 ${
                      isUpgrade ? "text-lime-400" : "text-amber-400"
                    }`}
                  />
                </div>
                <div>
                  <p className="text-white font-medium">
                    {isUpgrade
                      ? "Higher tier features"
                      : "Reduced tier features"}
                  </p>
                  <p className="text-sm text-gray-400">
                    {isUpgrade
                      ? "Unlock additional features and higher limits"
                      : "Some features may become unavailable after this billing period"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Price Impact */}
          <div className="mb-6 p-4 bg-gradient-to-r from-gray-800/50 to-transparent border border-gray-700 rounded-xl">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-400">Monthly change</p>
                <p
                  className={`text-lg font-bold ${
                    isUpgrade ? "text-lime-400" : "text-amber-400"
                  }`}
                >
                  {isUpgrade ? "+" : "-"}${amountDifference}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">New monthly total</p>
                <p className="text-white text-lg font-bold">
                  ${newPlan.amount}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 py-3 px-4 border border-gray-700 rounded-xl text-gray-300 hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={isLoading}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2 ${
                isUpgrade
                  ? "bg-gradient-to-r from-lime-500 to-lime-600 hover:from-lime-400 hover:to-lime-500 text-black"
                  : "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black"
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `Confirm ${isUpgrade ? "Upgrade" : "Downgrade"}`
              )}
            </button>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-gray-500 text-center mt-4">
            Changes take effect immediately. You can change your plan again at
            any time.
          </p>
        </div>
      </div>
    </div>
  );
};
