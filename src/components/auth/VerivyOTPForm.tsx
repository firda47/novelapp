"use client";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import Form from "../form/Form";
import Button from "../ui/button/Button";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { useActionState, useState, useTransition } from "react";
import { requestOTP, verifyOTP } from "@/src/lib/services/server/auth-service";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
export default function VerifyOtpForm({
  email,
  reqType,
}: {
  email: string;
  reqType: "forgot_password" | "email_verification" | "change_email";
}) {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent) => {
    if (otp.length < 6) {
      setError("You should provide a valid OTP");
      return;
    }

    try {
      startTransition(async () => {
        const resp = await verifyOTP({
          email: email,
          otp_type: reqType,
          otp_code: otp,
        });

        // console.log("INI NILAI DARI RESPONSE", resp);
        startTransition(() => {
          error && setError("");

          if (resp.status_code != 200) {
            switch (resp.message.toLowerCase()) {
              case "user not found":
                setError(
                  "We couldn't find any account associated with this email."
                );
                break;
              case "invalid otp":
                setError("The OTP you entered is incorrect. Please try again.");
                break;
              case "otp expired":
                setError("The OTP has expired. Please request a new one.");
                break;
              case "otp type mismatch":
                setError("The type of OTP is not valid for this action.");
                break;
              case "account already active or banned":
                setError(
                  "Your account is already active or has been restricted."
                );
                break;
              case "otp already verified":
                showToast(reqType);
                setError("This OTP has already been used.");
                break;
              case "security data not found":
                setError(
                  "Security verification failed. Please try again later."
                );
                break;
              case "failed to verify otp":
                setError("OTP verification failed due to a server error.");
                break;
              case "failed to activate account":
                setError("We couldn’t activate your account at this time.");
                break;
              case "validation failed":
                setError("You must fill all the fields. with numbers only");
              default:
                setError("An unknown error occurred. Please try again.");
            }
            return;
          } else {
            showToast(reqType);
          }
        });
      });
    } catch (err: any) {
      const errorMsg =
        err?.response?.data?.errors?.[0]?.message ||
        "An unexpected error occurred.";

      switch (errorMsg.toLowerCase()) {
        case "user not found":
          setError("We couldn't find any account associated with this email.");
          break;
        case "invalid otp":
          setError("The OTP you entered is incorrect. Please try again.");
          break;
        case "otp expired":
          setError("The OTP has expired. Please request a new one.");
          break;
        case "otp type mismatch":
          setError("The type of OTP is not valid for this action.");
          break;
        case "account already active or banned":
          setError("Your account is already active or has been restricted.");
          break;
        case "otp already verified":
          setError("This OTP has already been used.");
          break;
        case "security data not found":
          setError("Security verification failed. Please try again later.");
          break;
        case "failed to verify otp":
          setError("OTP verification failed due to a server error.");
          break;
        case "failed to activate account":
          setError("We couldn’t activate your account at this time.");
          break;

        default:
          setError("An unknown error occurred. Please try again.");
      }
    }
  };
  const handleRequestOTP = async () => {
    try {
      startTransition(async () => {
        const resp = await requestOTP({
          email: email,
          otp_type: reqType,
        });

        startTransition(() => {
          if (resp.status_code !== 200) {
            let userFriendlyMessage;

            switch (resp.status_code) {
              case 400:
                userFriendlyMessage =
                  "There was an issue with your request. Please check the format and try again.";
                break;
              case 404:
                userFriendlyMessage =
                  "We couldn't find an account associated with that email address.";
                break;
              case 429:
                userFriendlyMessage =
                  "You have reached the maximum number of OTP requests for today. Please try again tomorrow.";
                break;
              case 500:
                userFriendlyMessage =
                  "An internal server error occurred. Please try again later.";
                break;
              case 422:
                userFriendlyMessage =
                  "Validation failed. Please ensure all fields are filled out correctly.";
                break;
              default:
                userFriendlyMessage =
                  "An unexpected error occurred. Please try again.";
                break;
            }

            toast.error(userFriendlyMessage);
          } else {
            error && setError("");
            toast.error("OTP sent successfully!, let's verify it.");
          }
        });
      });
    } catch (err) {
      // console.log("An unexpected error occurred:", err);
    }
  };
  const showToast = (
    reqType: "email_verification" | "forgot_password" | "change_email"
  ) => {
    const redirectRoute =
      reqType === "email_verification"
        ? "/signin"
        : `/reset-password?email=${email}&otp_code=${otp}&otp_type=${reqType}`;

    let message = "";
    switch (reqType) {
      case "email_verification":
        message = "Your email has been verified, let's login";
        break;
      case "forgot_password":
        message = "Your request hass ben verified, last changing your password";
    }
    const toastId = toast.success(message, {
      action: {
        label: reqType == "email_verification" ? "Sign In" : "Change Password",
        onClick: () => {
          router.replace(redirectRoute);
          toast.dismiss(toastId);
        },
      },
      id: "toast-id",
    });

    const timeoutId = setTimeout(() => {
      router.replace(redirectRoute);
      toast.dismiss(toastId);
    }, 5000);

    return () => clearTimeout(timeoutId);
  };
  return (
    <Form onSubmit={handleSubmit}>
      <div className="space-y-6">
        <div className="flex justify-center">
          <InputOTP maxLength={6} onChange={(x) => setOtp(x)}>
            <InputOTPGroup>
              <InputOTPSlot
                index={0}
                className="text-sm border-gray-500 transition-colors hover:border-gray-700 dark:border-gray-400 dark:hover:border-gray-300"
              />
              <InputOTPSlot
                index={1}
                className="text-sm border-gray-500 transition-colors hover:border-gray-700 dark:border-gray-400 dark:hover:border-gray-300"
              />
              <InputOTPSlot
                index={2}
                className="text-sm border-gray-500 transition-colors hover:border-gray-700 dark:border-gray-400 dark:hover:border-gray-300"
              />
            </InputOTPGroup>
            <InputOTPSeparator className="text-sm border-gray-500 transition-colors hover:border-gray-700 dark:border-gray-400 dark:hover:border-gray-300" />
            <InputOTPGroup>
              <InputOTPSlot
                index={3}
                className="text-sm border-gray-500 transition-colors hover:border-gray-700 dark:border-gray-400 dark:hover:border-gray-300"
              />
              <InputOTPSlot
                index={4}
                className="text-sm border-gray-500 transition-colors hover:border-gray-700 dark:border-gray-400 dark:hover:border-gray-300"
              />
              <InputOTPSlot
                index={5}
                className="text-sm border-gray-500 transition-colors hover:border-gray-700 dark:border-gray-400 dark:hover:border-gray-300"
              />
            </InputOTPGroup>
          </InputOTP>
        </div>
        <div className="flex items-start">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Didn't receive code?{" "}
            <button
              type="button"
              onClick={handleRequestOTP}
              className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
            >
              Resend
            </button>
          </p>
        </div>
        <div>
          <Button size="full" type="submit" isLoading={isPending}>
            Verify Code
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
