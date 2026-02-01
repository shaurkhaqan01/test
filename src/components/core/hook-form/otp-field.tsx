"use client";

import {
  FormControl,
  FormDescription,
  FormError,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { useFormContext } from "react-hook-form";

export interface InputFieldProps {
  name: string;
  codeLength: number;
  label?: ReactNode;
  placeholder?: string;
  className?: string;
  description?: ReactNode;
  containerClassName?: string;
  required?: boolean;
  disabled?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  size?: number;
}

export function OTPField({
  name,
  label,
  description,
  containerClassName,
  className,
  required,
  leadingIcon,
  trailingIcon,
  codeLength = 4,
  size,
  ...props
}: InputFieldProps) {
  const { control } = useFormContext();
  return (
    <FormField
      name={name}
      control={control}
      render={({ field }) => (
        <FormItem className={cn("space-y-0.5", containerClassName)}>
          {label && (
            <FormLabel>
              {label} {required && <span className="text-destructive">*</span>}
            </FormLabel>
          )}
          <FormControl>
            <div className="relative">
              {leadingIcon && (
                <div className="text-muted-foreground absolute top-1/2 left-3 -translate-y-1/2">
                  {leadingIcon}
                </div>
              )}
              <InputOTP
                maxLength={codeLength}
                className={cn(leadingIcon && "pl-10", trailingIcon && "pr-10")}
                {...field}
                {...props}
              >
                {Array.from({ length: codeLength }, (_, index) => (
                  <InputOTPGroup key={index}>
                    <InputOTPSlot
                      className={cn(className)}
                      index={index}
                      style={{ width: size, height: size }}
                    />
                  </InputOTPGroup>
                ))}
              </InputOTP>
              {/* <Input
                {...field}
                type={type}
                className={cn(
                  className,
                  leadingIcon && "pl-10",
                  trailingIcon && "pr-10"
                )}
                value={field.value ?? ""}
                onChange={(e) => {
                  if (type === "number") {
                    field.onChange(
                      e.target.value === "" ? null : Number(e.target.value)
                    );
                  } else {
                    field.onChange(e.target.value);
                  }
                }}
                disabled={disabled}
                {...props}
              /> */}
              {trailingIcon && (
                <div className="text-muted-foreground absolute top-1/2 right-3 -translate-y-1/2">
                  {trailingIcon}
                </div>
              )}
            </div>
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormError />
        </FormItem>
      )}
    />
  );
}
