"use client";

import Button from "@/components/core/button";
import { Field } from "@/components/core/hook-form";
import { Form } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import ApiService from "@/services/api-service";
import type { CompanyDataUpdateRequest } from "@/types/auth/auth-types";
import { zodResolver } from "@hookform/resolvers/zod";
import { getSession, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import FormWrapper from "./form-wrapper";
import { paths } from "@/routes/paths";

const Options = [
  { value: "Laptop", label: "Laptop" },
  { value: "Mouse", label: "Mouse" },
  { value: "Keyboard", label: "Keyboard" },
  { value: "Headphones", label: "Headphones" },
  { value: "Desktop", label: "Desktop" },
  { value: "Monitor", label: "Monitor" },
  { value: "Internet Device", label: "Internet Device" },
  { value: "LED", label: "LED" },
  { value: "Printer", label: "Printer" },
  { value: "Camera", label: "Camera" },
  { value: "Tablet", label: "Tablet" },
  { value: "Mobile Phone", label: "Mobile Phone" },
];

const companyDetailSchema = z.object({
  name: z.string().min(1, { message: "Company name is required" }),
  domain: z.string().min(1, { message: "Domain name is required" }),
  type: z.string().min(1, { message: "Domain name is required" }),
});

const extractDomainFromEmail = (email?: string | null) => {
  if (!email) return "";
  const [, domain] = email.split("@");
  return domain?.trim()?.toLowerCase() ?? "";
};

export function CompanyDetailForm() {
  const router = useRouter();
  const { data: session, update } = useSession();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const derivedCompanyName = useMemo(
    () => session?.user?.companyName ?? "",
    [session?.user?.companyName]
  );
  const derivedCompanyDomain = useMemo(
    () =>
      session?.user?.companyDomain ??
      extractDomainFromEmail(session?.user?.email) ??
      "",
    [session?.user?.companyDomain, session?.user?.email]
  );

  const companyDetailForm = useForm<z.infer<typeof companyDetailSchema>>({
    resolver: zodResolver(companyDetailSchema),
    defaultValues: {
      name: "",
      domain: "",
      type: "",
    },
  });

  useEffect(() => {
    if (!session?.user) return;
    companyDetailForm.reset((currentValues) => ({
      ...currentValues,
      name: derivedCompanyName || currentValues.name,
      domain: derivedCompanyDomain || currentValues.domain,
    }));
  }, [
    session?.user,
    derivedCompanyName,
    derivedCompanyDomain,
    companyDetailForm,
  ]);

  const handleUpdateCompanyData = async (
    values: z.infer<typeof companyDetailSchema>
  ) => {
    try {
      setIsSubmitting(true);
      companyDetailForm.clearErrors("root");

      const activeSession = session ?? (await getSession());
      if (!activeSession?.user?.companyId) {
        throw new Error("Company ID not found in session");
      }

      const response = await ApiService.patch<any, CompanyDataUpdateRequest>(
        `/companies/${activeSession.user.companyId}/company-details`,
        {
          name: values.name,
          domain: values.domain,
          type: values.type,
        }
      );

      const payload = response?.data ?? response;
      setStatusMessage(
        payload?.message ?? "Company details updated successfully"
      );

      if (update) {
        await update({
          ...activeSession,
          hasCompletedOnboarding: true,
          user: {
            ...activeSession.user,
            hasCompletedOnboarding: true,
            companyName: values.name,
            companyDomain: values.domain,
          },
        });
      }

      // Navigate to dashboard after successful update
      router.push(paths.externalExposure.dashboard);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to update company details. Please try again.";
      companyDetailForm.setError("root", {
        type: "manual",
        message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormWrapper heading="Welcome to CLYPEUS" subHeading="Company Details">
      <div className="w-full">
        <Form {...companyDetailForm}>
          <form
            onSubmit={companyDetailForm.handleSubmit(handleUpdateCompanyData)}
            className={cn("space-y-6")}
          >
            <div className="space-y-4 mt-12">
              <div className="relative">
                <Field.Text
                  name="name"
                  label=""
                  placeholder="Enter company name"
                  required
                  disabled={Boolean(derivedCompanyName)}
                  className="w-full h-12 border-lime-400/40 focus:border-lime-400/40 dark:focus:ring-lime-400/40 dark:placeholder-lime-500/70 backdrop-blur-sm bg-white/20 pr-24 rounded-lg"
                />

                <Field.Text
                  name="domain"
                  label=""
                  placeholder="Enter domain name"
                  required
                  disabled={Boolean(derivedCompanyDomain)}
                  className="w-full h-12 border-lime-400/40 focus:border-lime-400/40 dark:focus:ring-lime-400/40 dark:placeholder-lime-500/70 backdrop-blur-sm bg-white/20 pr-24 rounded-lg"
                />

                <Field.Select
                  label=""
                  name="type"
                  placeholder="Select Type"
                  className="w-full !h-12 border-lime-400/40 focus:border-lime-400/40 dark:focus:ring-lime-400/40 text-white-500 backdrop-blur-sm  rounded-lg !bg-white/1 "
                  options={Options}
                  required
                />
                <Button
                  type="submit"
                  className="w-full bg-lime-400 text-black hover:bg-lime-300"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>

                {statusMessage && (
                  <p className="text-xs text-center text-lime-200/80">
                    {statusMessage}
                  </p>
                )}

                {companyDetailForm.formState.errors.root && (
                  <div className="text-sm font-medium bg-red-900/30 px-3 py-2 rounded">
                    {companyDetailForm.formState.errors.root.message}
                  </div>
                )}
              </div>
            </div>
          </form>
        </Form>
      </div>
    </FormWrapper>
  );
}
