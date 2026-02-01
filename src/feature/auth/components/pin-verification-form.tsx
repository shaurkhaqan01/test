"use client";

import { Field } from "@/components/core/hook-form";
import { Form } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import FormWrapper from "./form-wrapper";

const loginSchema = z.object({
  otp: z.string(),
});

export function PinVerificationForm() {
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      otp: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof loginSchema>) => {
    try {
      console.log("value", values);
    } catch (err: any) {
      console.log(err);
      // Handle API errors - you can set form-level errors here if needed
    }
  };

  return (
    <FormWrapper
      heading="PIN Verification"
      subHeading="We emailed you the six digit code to personal@email.com
Enter&nbsp;the code below to login to your account"
    >
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={cn("space-y-6")}
        >
          <div className="space-y-4 mt-12">
            <div className="relative">
              <Field.OTP
                name="otp"
                label=""
                codeLength={6}
                size={60}
                className=" border-lime-400/40 focus:border-lime-400 focus:ring-lime-400/40  
                backdrop-blur-sm bg-white/20 text-2xl ring-lime-400/60"
                required
              />
            </div>
          </div>

          {form.formState.errors.root && (
            <div className="text-sm  font-medium bg-red-900/30 px-3 py-2 rounded">
              {form.formState.errors.root.message}
            </div>
          )}
        </form>
      </Form>
    </FormWrapper>
  );
}

export default PinVerificationForm;
