"use client";

import Form from "../form/Form";
import TextInputField from "../atoms/MemoizeTextField";
import Button from "../ui/button/Button";
import { requestOTP } from "@/src/lib/services/server/auth-service";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { forgotPasswordAction } from "@/src/lib/action/auth-action";

export default function RequestResetForm() {
  const router = useRouter();
  const [error, setError] = useState<string>("");
  const [lastTriedEmail, setLastTriedEmail] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const emailInput = form.elements.namedItem(
      "email"
    ) as HTMLInputElement | null;

    if (!emailInput || !emailInput.value) {
      setError("You should provide an email.");
      return;
    }

    setLastTriedEmail(emailInput.value);
    startTransition(async () => {
      try {
        if (emailInput.value === lastTriedEmail) {
          throw new Error(
            "You have already attempted to sign up with this email."
          );
        }
        const response = await forgotPasswordAction({
          email: emailInput.value,
          otp_type: "forgot_password",
        });

        setError("");
        if (response.message.includes("supabase")) {
          toast.success("OTP has been sent to your email, let's verify it");
        } else {
          const toastContent = {
            description: "OTP has been sent to your email, let's verify it",
            action: {
              label: "Verivy",
              onClick: () =>
                router.push(
                  `/verify-otp?email=${emailInput.value}&type=forgot_password`
                ),
            },
            id: "toast-id",
          };
          toast("Success", toastContent);
          showToast(
            toastContent,
            `/verify-otp?email=${emailInput.value}&type=forgot_password`
          );
        }
      } catch (err: any) {
        if (err.response) {
          const data = await err.response.json();
          let errorMessage =
            data.error ||
            "An unexpected error occurred. Please try again later.";
          // More professional specific error messages mapping (optional)
          if (errorMessage.toLowerCase().includes("user not found")) {
            // console.log("MASUK KE BLOJK INI");
            setLastTriedEmail(emailInput.value);
            errorMessage =
              "The specified user was not found. Please verify the email address and try again.";
          } else if (
            errorMessage.toLowerCase().includes("maximum otp requests reached")
          ) {
            errorMessage =
              "You have reached the maximum number of OTP requests for today. Please try again tomorrow.";
          } else if (
            errorMessage.toLowerCase().includes("invalid request format")
          ) {
            errorMessage =
              "The request format is invalid. Please check your input and try again.";
          } else if (errorMessage.toLowerCase().includes("validation failed")) {
            errorMessage =
              "Input validation failed. Please review your entries and try again.";
          }
          setError(errorMessage);
        } else if (err.message) {
          if (err.message.toLowerCase().includes("user not found")) {
            console.log("MASUK KE BLOJK INI KE IMAL");
            setLastTriedEmail(emailInput.value);
            err.message =
              "The specified user was not found. Please verify the email address and try again.";
          } else if (
            err.message.toLowerCase().includes("maximum otp requests reached")
          ) {
            err.message =
              "You have reached the maximum number of OTP requests for today. Please try again tomorrow.";
          } else if (
            err.message.toLowerCase().includes("invalid request format")
          ) {
            err.message =
              "The request format is invalid. Please check your input and try again.";
          } else if (err.message.toLowerCase().includes("validation failed")) {
            err.message =
              "Input validation failed. Please review your entries and try again.";
          }
          setError(err.message);
        } else {
          setError("An unexpected error occurred");
        }
      }
    });
  };
  const showToast = (toastContent: any, redirectRoute: string) => {
    const timeoutId = setTimeout(() => {
      router.replace(redirectRoute);
      toast.dismiss(toastContent);
    }, 5000);

    return () => clearTimeout(timeoutId);
  };
  return (
    <Form onSubmit={handleSubmit}>
      <div className="space-y-6">
        <div>
          <TextInputField
            label="Email"
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            onChange={() => null}
            required
          />
        </div>

        <div>
          <Button size="full" type="submit" isLoading={isPending}>
            Send Request
          </Button>
          {error && (
            <p className="my-1.5 text-xs  text-error-800 border-error-500 focus:ring-3 focus:ring-error-500/10  dark:text-error-400 dark:border-error-500">
              {error}
            </p>
          )}
        </div>
      </div>
    </Form>
  );
}
