import Button from "@/components/core/button";
import { LoadingSpinner } from "@/components/core/loader/loader";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  XCircle,
} from "lucide-react";
import { useEffect } from "react";

interface PaymentStatusData {
  success: boolean;
  paid?: boolean;
  message: string;
  amount?: string;
  currency?: string;
  email?: string;
  subscriptionId?: string;
  invoiceId?: string;
}

interface PaymentStatusDialogProps {
  open: boolean;
  title?: string;
  data?: PaymentStatusData;
  isLoading?: boolean;
  onClose: () => void;
  onViewDetails?: () => void;
  onRetry?: () => void;
}

export function PaymentStatusDialog({
  open,
  onClose,
  title,
  data,
  isLoading = false,
  onViewDetails,
  onRetry,
}: PaymentStatusDialogProps) {
  useEffect(() => {
    if (open && data?.success && data?.paid) {
      // Auto-close on success after 5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [open, data, onClose]);

  const getStatusConfig = () => {
    if (!data) return { icon: null, color: "", title: "Payment Status" };

    if (data.success && data.paid) {
      return {
        icon: (
          <div className="relative">
            <div className="absolute inset-0 bg-lime-500/20 blur-xl rounded-full animate-pulse"></div>
            <div className="relative mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-lime-500/20 to-emerald-500/10 border-2 border-lime-500/30">
              <CheckCircle2 className="h-12 w-12 text-lime-400" />
            </div>
          </div>
        ),
        color: "text-lime-400",
        bgColor: "bg-lime-500/10",
        borderColor: "border-lime-500/20",
        title: "Payment Successful!",
        subtitle: "Your payment has been processed successfully",
        showAutoClose: true,
      };
    }

    if (!data.success) {
      return {
        icon: (
          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full"></div>
            <div className="relative mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-red-500/20 to-rose-500/10 border-2 border-red-500/30">
              <XCircle className="h-12 w-12 text-red-400" />
            </div>
          </div>
        ),
        color: "text-red-400",
        bgColor: "bg-red-500/10",
        borderColor: "border-red-500/20",
        title: "Payment Failed",
        subtitle: "Unable to process your payment",
        showAutoClose: false,
      };
    }

    return {
      icon: (
        <div className="relative">
          <div className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full"></div>
          <div className="relative mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-2 border-amber-500/30">
            <Clock className="h-12 w-12 text-amber-400" />
          </div>
        </div>
      ),
      color: "text-amber-400",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/20",
      title: "Payment Pending",
      subtitle: "Waiting for payment confirmation",
      showAutoClose: false,
    };
  };

  const statusConfig = getStatusConfig();

  return (
    <div
      className={`fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-53 p-4 transition-opacity duration-300 ${
        open ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`bg-gray-900 border border-gray-700 rounded-2xl max-w-md w-full shadow-2xl transform transition-all duration-300 ${
          open ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-lime-500/20 blur-xl rounded-full animate-pulse"></div>
              <div className="relative">
                <LoadingSpinner size="lg" className="text-lime-500" />
              </div>
            </div>
            <p className="text-gray-300 font-medium text-lg mb-2">
              Verifying Payment
            </p>
            <p className="text-gray-400 text-sm">
              This will just take a moment...
            </p>
          </div>
        ) : (
          <>
            {/* Status Header with Gradient */}
            <div
              className={`${statusConfig.bgColor} py-8 px-6 border-b ${statusConfig.borderColor}`}
            >
              <div className="text-center space-y-6">
                {statusConfig.icon}
                <div className="space-y-2">
                  <h2
                    className={`text-2xl font-bold tracking-tight ${statusConfig.color}`}
                  >
                    {title ?? statusConfig.title}
                  </h2>
                  <p className="text-gray-400 text-sm">
                    {statusConfig.subtitle}
                  </p>
                  {statusConfig.showAutoClose && (
                    <p className="text-xs text-gray-500 mt-2">
                      This dialog will close automatically in 5 seconds
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="py-6 px-6">
              {/* Main Message */}
              <div className="text-center mb-8">
                <p className="text-gray-100 text-lg font-medium leading-relaxed">
                  {data?.message}
                </p>
              </div>

              {/* Payment Details Card */}
              {data && (data.email || data.amount) && (
                <div className="mb-6 p-4 bg-gray-800/40 rounded-xl border border-gray-700/50 backdrop-blur-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <CreditCard className="h-5 w-5 text-gray-400" />
                    <h3 className="text-gray-300 font-medium">
                      Payment Details
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {data.email && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Email</span>
                        <span className="text-white font-bold text-lg">
                          {data.email}
                        </span>
                      </div>
                    )}

                    {data.amount && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Amount</span>
                        <span className="text-white font-bold text-lg">
                          {`$${data.amount} ${
                            data.currency?.toUpperCase() || "USD"
                          }`}
                        </span>
                      </div>
                    )}

                    {data.subscriptionId && (
                      <div className="flex items-center justify-between pt-3 border-t border-gray-700/50">
                        <span className="text-gray-400 text-sm">
                          Subscription ID
                        </span>
                        <span className="text-gray-300 font-mono text-xs">
                          {data.subscriptionId.slice(0, 8)}...
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Error/Warning Box */}
              {!data && (
                <div className="mt-4 p-4 bg-gradient-to-r from-red-500/5 to-rose-500/5 border border-red-500/20 rounded-xl">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                    <div className="space-y-1">
                      <p className="text-red-300 font-medium">
                        Payment verification failed
                      </p>
                      <p className="text-red-300/70 text-sm">
                        Please check your payment method details or try again.
                        Contact support if the issue persists.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-3">
              {data?.success && data?.paid && onViewDetails && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onViewDetails}
                  className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-600 transition-all duration-200"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              )}

              {/* {!data?.success && onRetry && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onRetry}
                  className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200"
                >
                  Try Again
                </Button>
              )} */}

              <Button
                type="button"
                variant={data?.success && data?.paid ? "primary" : "secondary"}
                size="sm"
                onClick={onClose}
                className={`flex-1 transition-all duration-200 ${
                  data?.success && data?.paid
                    ? "bg-gradient-to-r from-lime-500 to-emerald-600 hover:from-lime-600 hover:to-emerald-700 text-white shadow-lg shadow-lime-500/20"
                    : "bg-gray-800 hover:bg-gray-700 text-gray-100 border-gray-700"
                }`}
              >
                {data?.success && data?.paid ? "Continue" : "Close"}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
