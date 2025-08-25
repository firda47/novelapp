import { Metadata } from "next";
import { AuthFormContainer } from "@/src/layout/AuthFormLayout";
import VerifyOtpForm from "@/src/components/auth/VerivyOTPForm";
import { capitalizeFirst } from "@/src/utils/text";
export const metadata: Metadata = {
  title: "Verify OTP - Fiksi plus",
  description:
    "Verify the One-Time Password (OTP) sent to your email to proceed with password reset on Fiksi plus.",
};
export default async function RequestResetPage({
  searchParams,
}: {
  searchParams: Promise<{
    email: string;
    type: "forgot_password" | "email_verification" | "change_email";
  }>;
}) {
  const params = await searchParams;

  const { email, type } = params;

  return (
    <AuthFormContainer
      title=" Verify Your Email"
      description={`We've sent a 6-digit code to ${email} For ${capitalizeFirst(type.replace("_", " "))} purpose.`}
      footerText=" Remember your password ?"
      footerLinkText="Sign in"
      footerLinkHref="/signin"
    >
      <VerifyOtpForm email={email} reqType={type} />
    </AuthFormContainer>
  );
}
