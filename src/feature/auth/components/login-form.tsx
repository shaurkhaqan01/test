"use client";

import Button from "@/components/core/button";
import { Field } from "@/components/core/hook-form";
import { Form } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { paths } from "@/routes/paths";
import ApiService from "@/services/api-service";
import type {
  LoginInitResponse,
  LoginRequest,
  ResendOtpRequest,
} from "@/types/auth/auth-types";
import { zodResolver } from "@hookform/resolvers/zod";
import { getSession, signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import FormWrapper from "./form-wrapper";

const emailSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email address required" })
    .email({ message: "Invalid email format" }),
});

const otpSchema = z.object({
  otp: z
    .string()
    .length(6, { message: "Please enter the complete 6-digit code" }),
});

const OTP_VALIDITY_DURATION_MS = 60 * 1000;

const formatSeconds = (value: number) => {
  const minutes = Math.floor(value / 60);
  const seconds = value % 60;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");

  return `${mm}:${ss}`;
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOtpStage, setIsOtpStage] = useState(false);
  const [secretId, setSecretId] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [ErrorMessage, setErrorMessage] = useState<string | null>(null);

  const [isRequestingCode, setIsRequestingCode] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isResendingCode, setIsResendingCode] = useState(false);
  const [otpExpiresAt, setOtpExpiresAt] = useState<number | null>(null);
  const [otpSecondsRemaining, setOtpSecondsRemaining] = useState(0);

  const startOtpCountdown = () => {
    setOtpExpiresAt(Date.now() + OTP_VALIDITY_DURATION_MS);
  };

  const resetOtpCountdown = () => {
    setOtpExpiresAt(null);
    setOtpSecondsRemaining(0);
  };

  useEffect(() => {
    if (!otpExpiresAt) {
      setOtpSecondsRemaining(0);
      return;
    }

    const updateRemaining = () => {
      const diffInSeconds = Math.ceil((otpExpiresAt - Date.now()) / 1000);
      setOtpSecondsRemaining(diffInSeconds > 0 ? diffInSeconds : 0);
    };

    updateRemaining();
    const intervalId = window.setInterval(updateRemaining, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [otpExpiresAt]);

  const isOtpExpired = otpExpiresAt !== null && otpSecondsRemaining === 0;
  const canResendCode = isOtpExpired && Boolean(secretId) && !isResendingCode;

  const emailForm = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  });

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const handleCodeRequest = async (values: z.infer<typeof emailSchema>) => {
    try {
      setIsRequestingCode(true);
      emailForm.clearErrors("root");

      const response = await ApiService.post<LoginInitResponse, LoginRequest>(
        "/auth/login",
        {
          email: values.email,
        }
      );
      const payload = (response?.data ?? response) as LoginInitResponse;

      if (payload.secretId) {
        setSecretId(payload.secretId);
        setUserEmail(values.email);
        setIsOtpStage(true);
        setStatusMessage(
          payload.message ?? "Verification code sent to your email"
        );
        startOtpCountdown();
        otpForm.reset();
      } else {
        throw new Error(payload.message);
      }
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to send verification code. Please try again.";
      setErrorMessage(message);
      emailForm.setError("root", {
        type: "manual",
        message,
      });
    } finally {
      setIsRequestingCode(false);
    }
  };

  const handleOtpVerification = async (values: z.infer<typeof otpSchema>) => {
    try {
      setIsVerifyingOtp(true);
      otpForm.clearErrors("root");

      if (isOtpExpired) {
        otpForm.setError("root", {
          type: "manual",
          message:
            "The verification code has expired. Please resend a new code.",
        });
        return;
      }

      const result = await signIn("credentials", {
        redirect: false,
        email: userEmail,
        secretId: secretId,
        secretToken: values.otp,
      });

      if (result?.error) {
        throw new Error(result.error);
      }

      const session = await getSession();

      if (session) {
        if (session.hasCompletedOnboarding !== true) {
          const returnTo = paths.auth.companyDetail;
          router.push(returnTo);
        } else {
          const returnTo =
            searchParams.get("returnTo") || paths.externalExposure.dashboard;
          router.push(returnTo);
        }
      } else {
        throw new Error("Failed to create session");
      }
    } catch (error: any) {
      const message =
        error?.message || "OTP verification failed. Please try again.";
      otpForm.setError("root", { type: "manual", message });
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleResendCode = async () => {
    if (!secretId || !isOtpExpired) {
      return;
    }

    try {
      setIsResendingCode(true);
      otpForm.clearErrors("root");

      const response = await ApiService.post<
        LoginInitResponse,
        ResendOtpRequest
      >("/auth/resend-otp", {
        secretId,
      });
      const payload = (response?.data ?? response) as LoginInitResponse;

      if (payload.secretId) {
        setSecretId(payload.secretId);
      }

      setStatusMessage(
        payload.message ?? "Verification code sent to your email"
      );
      startOtpCountdown();
      otpForm.reset();
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to resend verification code. Please try again.";
      otpForm.setError("root", {
        type: "manual",
        message,
      });
    } finally {
      setIsResendingCode(false);
    }
  };

  const handleBackToEmail = () => {
    setIsOtpStage(false);
    setSecretId("");
    setUserEmail("");
    setStatusMessage(null);
    resetOtpCountdown();
    otpForm.reset();
  };

  if (isOtpStage) {
    return (
      <FormWrapper
        heading="PIN Verification"
        subHeading={`We emailed you the six digit code to ${userEmail}. Enter the code below to login to your account`}
      >
        <div className="w-full">
          <Form {...otpForm}>
            <form
              onSubmit={otpForm.handleSubmit(handleOtpVerification)}
              className={cn("space-y-6")}
            >
              <div className="space-y-4 mt-12">
                <div className="flex justify-center">
                  <Field.OTP
                    name="otp"
                    label=""
                    codeLength={6}
                    size={60}
                    className="border-lime-400/40 focus:border-lime-400 focus:ring-lime-400/40 backdrop-blur-sm bg-white/20 text-2xl ring-lime-400/60"
                    required
                  />
                </div>

                {statusMessage && (
                  <p className="text-xs text-center text-lime-200/80">
                    {statusMessage}
                  </p>
                )}
                {otpExpiresAt && (
                  <p
                    className={`text-xs text-center ${
                      isOtpExpired ? "text-red-400" : "text-lime-200/80"
                    }`}
                  >
                    {isOtpExpired
                      ? "Code expired. Please resend to get a new one."
                      : `Code expires in ${formatSeconds(otpSecondsRemaining)}`}
                  </p>
                )}

                <div className="flex flex-col gap-3">
                  <Button
                    type="submit"
                    className="w-full bg-lime-400 text-black hover:bg-lime-300"
                    disabled={isVerifyingOtp || isOtpExpired}
                  >
                    {isOtpExpired
                      ? "Code Expired"
                      : isVerifyingOtp
                      ? "Verifying..."
                      : "Verify Code"}
                  </Button>

                  <div className="flex gap-2 justify-center">
                    <span
                      className={`hover:text-lime-300 ${
                        canResendCode
                          ? "cursor-pointer"
                          : "cursor-not-allowed pointer-events-none text-lime-200/40"
                      }`}
                      onClick={canResendCode ? handleResendCode : undefined}
                    >
                      {isResendingCode ? "Sending..." : "Resend Code"}
                    </span>

                    <span className="text-lime-200/40">|</span>
                    <span
                      className="hover:text-lime-300 cursor-pointer"
                      onClick={handleBackToEmail}
                    >
                      Change Email
                    </span>
                  </div>
                </div>
              </div>

              {otpForm.formState.errors.root && (
                <div className="text-sm font-medium bg-red-900/30 px-3 py-2 rounded">
                  {otpForm.formState.errors.root.message}
                </div>
              )}
            </form>
          </Form>
        </div>
      </FormWrapper>
    );
  }

  return (
    <FormWrapper heading="Welcome to CLYPEUS" subHeading="Log In with Email">
      <div className="w-full">
        <Form {...emailForm}>
          <form
            onSubmit={emailForm.handleSubmit(handleCodeRequest)}
            className={cn("space-y-6")}
          >
            <div className="space-y-4 mt-12">
              <div className="relative">
                <Field.Text
                  name="email"
                  label=""
                  placeholder="Enter email address"
                  required
                  className="w-full h-12 border-lime-400/40 focus:border-lime-400/40 dark:focus:ring-lime-400/40 dark:placeholder-lime-500/70 backdrop-blur-sm bg-white/20 pr-24 rounded-lg"
                />

                <Button
                  type="submit"
                  className="absolute h-8 top-2 right-2 bg-lime-400 text-black hover:bg-lime-300 px-3 py-1.5 rounded-md transition-colors"
                  disabled={isRequestingCode}
                >
                  {isRequestingCode ? "Sending..." : "Submit"}
                </Button>

                <div className="text-center text-sm absolute h-8 -bottom-1 right-2">
                  Create an account?
                  <Link
                    href="/auth/sign-up"
                    className=" text-blue-300 hover:text-blue-200 font-medium underline-offset-4 hover:underline"
                  >
                    {` Sign up`}
                  </Link>
                </div>
              </div>
              {ErrorMessage && (
                <div className="text-sm font-medium bg-red-900/30 px-3 py-2 rounded">
                  {ErrorMessage}
                </div>
              )}
            </div>
          </form>
        </Form>
      </div>
    </FormWrapper>
  );
}
