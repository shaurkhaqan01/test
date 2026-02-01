"use client";

import Button from "@/components/core/button";
import { Field } from "@/components/core/hook-form";
import { Form } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { paths } from "@/routes/paths";
import ApiService from "@/services/api-service";
import type {
  DomainScrapeRequest,
  DomainScrapeResponse,
  LoginInitResponse,
  ResendOtpRequest,
  SignUpRequest,
} from "@/types/auth/auth-types";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Session } from "next-auth";
import { getSession, signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import FormWrapper from "./form-wrapper";

const signupSchema = z.object({
  name: z.string().min(1, { message: "Company name is required" }),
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

const extractDomainFromEmail = (email: string) => {
  const [, domain] = email.split("@");
  return domain?.trim()?.toLowerCase() || null;
};

export function SignUpForm() {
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
  const domainScrapePromiseRef = useRef<Promise<unknown> | null>(null);

  const startOtpCountdown = () => {
    setOtpExpiresAt(Date.now() + OTP_VALIDITY_DURATION_MS);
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

  const triggerDomainScrapeIfNeeded = (session: Session | null) => {
    if (!session?.user?.companyId) {
      return;
    }

    if (session.user.domainScrapped === true) {
      return;
    }

    const domainName = extractDomainFromEmail(userEmail);

    if (!domainName) {
      return;
    }

    if (domainScrapePromiseRef.current) {
      return;
    }

    domainScrapePromiseRef.current = ApiService.post<
      DomainScrapeResponse,
      DomainScrapeRequest
    >(`/domain/${session.user.companyId}`, { name: domainName })
      .catch((error) => {
        console.error("Failed to trigger domain scrape", error);
      })
      .finally(() => {
        domainScrapePromiseRef.current = null;
      });
  };

  const signupForm = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const handleRegisterCompany = async (
    values: z.infer<typeof signupSchema>
  ) => {
    try {
      setIsRequestingCode(true);
      signupForm.clearErrors("root");

      const response = await ApiService.post<LoginInitResponse, SignUpRequest>(
        "/companies",
        {
          name: values.name,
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
      signupForm.setError("root", {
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
        // triggerDomainScrapeIfNeeded(session);
        // Check if user has completed onboarding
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
                      isOtpExpired ? "text-red-200" : "text-lime-200/80"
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
    <FormWrapper heading="Welcome to CLYPEUS" subHeading="Register with Email">
      <div className="w-full">
        <Form {...signupForm}>
          <form
            onSubmit={signupForm.handleSubmit(handleRegisterCompany)}
            className={cn("space-y-6")}
          >
            <div className="space-y-4 mt-12">
              <div className="relative space-y-4">
                <Field.Text
                  name="name"
                  label=""
                  placeholder="Enter company name"
                  required
                  className="w-full h-12 border-2 border-lime-400/60 focus:border-lime-400/60 focus:ring-4 focus:ring-lime-400/60 placeholder:text-white/90 text-white backdrop-blur-sm bg-white/10 hover:bg-white/15 transition-all duration-200 rounded-lg text-base font-medium"
                />

                <Field.Text
                  name="email"
                  label=""
                  placeholder="Enter email address"
                  required
                  type="email"
                  className="w-full h-12 border-2 border-lime-400/60 focus:border-lime-400/60 focus:ring-4 focus:ring-lime-400/60 placeholder:text-white/90 text-white backdrop-blur-sm bg-white/10 hover:bg-white/15 transition-all duration-200 rounded-lg text-base font-medium"
                />

                <Button
                  type="submit"
                  className="w-full bg-lime-400 text-black hover:bg-lime-300"
                  disabled={isRequestingCode}
                >
                  {isRequestingCode ? "Sending..." : "Submit"}
                </Button>
                <div className="text-center text-sm absolute h-1 -bottom-1 right-2">
                  Already have account?
                  <Link
                    href="/auth/sign-in"
                    className="text-blue-300 hover:text-blue-200 font-medium underline-offset-4 hover:underline"
                  >
                    {` Sign in`}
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
