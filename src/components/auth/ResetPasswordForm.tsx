"use client";
import Link from "next/link";
import { ChevronLeftIcon } from "lucide-react";
import Form from "../form/Form";
import PasswordInputField from "../atoms/MemoizePasswordField";
import { useState, useTransition } from "react";
import Button from "../ui/button/Button";
import { resetPassword } from "@/src/lib/services/server/auth-service";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ResetPasswordForm({
  email,
  otpCode,
}: {
  otpCode: string;
  email: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showNewPass, setshowNewPass] = useState(false);
  const [showOldPass, setshowOldPass] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Mencegah pengiriman form default
    const form = e.currentTarget;
    const newPasswordInput = form.elements.namedItem(
      "new-password"
    ) as HTMLInputElement | null;
    const oldPasswordInput = form.elements.namedItem(
      "confirm-password"
    ) as HTMLInputElement | null;
    if (!newPasswordInput || !oldPasswordInput) {
      setError("You should provide a Password Field's");
      return;
    }

    const newPassword = newPasswordInput.value;
    const oldPassword = oldPasswordInput.value;

    if (newPassword !== oldPassword) {
      setError("Please, provide the same password");
      return;
    }

    startTransition(async () => {
      try {
        const response = await resetPassword({
          email: email,
          new_password: newPassword, // Pastikan Anda mengirimkan newPassword yang benar
          otp_code: otpCode,
        });
        // console.log("Response:", response);
        startTransition(() => {
          if (response.status_code !== 200) {
            switch (response.status_code) {
              case 400:
                setError(response.message);
                break;
              case 404:
                setError(
                  "We couldn't find an account associated with that email address."
                );
                break;
              case 422:
                setError("New password cannot be the same as the old password");
                break;
              case 429:
                setError(
                  "You have reached the maximum number of OTP requests for today. Please try again tomorrow."
                );
                break;
              case 500:
                setError(
                  "An internal server error occurred. Please try again later."
                );
                break;
              default:
                setError("An unexpected error occurred. Please try again.");
                break;
            }
            return;
          } else {
            error && setError("");
            toast.success(response.message);
            router.replace("/signin");
          }
        });
        // Jika ada logika tambahan berdasarkan response, tambahkan di sini
      } catch (error: any) {
        setError("An unexpected error occurred. Please try again later.");
      }
    });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <div className="space-y-6">
        <div>
          <PasswordInputField
            value=""
            id="new-password"
            name="new-password"
            togglePassword={() => setshowNewPass((prev) => !prev)}
            onChange={() => null}
            label="New Password"
            placeholder="Enter your new password"
            showPassword={showNewPass}
            required
          />
        </div>
        <div>
          <PasswordInputField
            value=""
            id="confirm-password"
            name="confirm-password"
            togglePassword={() => setshowOldPass((prev) => !prev)}
            onChange={() => null}
            label="Confirm Password"
            placeholder="Confirm your new password"
            showPassword={showOldPass}
            required
          />
        </div>
        <div>
          <Button size="full" type="submit" isLoading={isPending}>
            Reset Password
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
