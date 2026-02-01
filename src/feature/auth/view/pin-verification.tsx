"use client";

import PinVerificationForm from "../components/pin-verification-form";

export function PinVerification() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-xl">
        <PinVerificationForm />
      </div>
    </div>
  );
}
