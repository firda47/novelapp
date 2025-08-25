import { Metadata } from "next";
import { AuthFormContainer } from "@/src/layout/AuthFormLayout";
import ResetPasswordForm from "@/src/components/auth/ResetPasswordForm";
import { redirect } from "next/navigation";
export const metadata: Metadata = {
  title: "Verify OTP - Fiksi plus",
  description:
    "Verify the One-Time Password (OTP) sent to your email to proceed with password reset on Fiksi plus.",
};
export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email: string; otp_code: string }>;
}) {
  const params = await searchParams;

  const { email, otp_code } = params;

  if (!email) {
    redirect("/error");
  }
  return (
    <AuthFormContainer
      title="Create New Password"
      description=" Your new password must be different from previous used passwords"
      footerText="Remember your password ?"
      footerLinkText="Sign in"
      footerLinkHref="/signin"
    >
      <ResetPasswordForm email={email} otpCode={otp_code} />
    </AuthFormContainer>
  );
}
