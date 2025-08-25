import { Metadata } from "next";
import RequestResetForm from "@/src/components/auth/RequestResetForm";
import { AuthFormContainer } from "@/src/layout/AuthFormLayout";
export const metadata: Metadata = {
  title: "Reset Password - Fiksi +",
  description:
    "Reset your password securely on Fiksi +. Enter your new password to regain access to your account.",
};
export default function RequestResetPage() {
  return (
    <AuthFormContainer
      title="Reset Password"
      description="Enter your email to receive a verification code"
      footerText=" Remember your password ?"
      footerLinkText="Sign In"
      footerLinkHref="/signin"
    >
      <RequestResetForm />
    </AuthFormContainer>
  );
}
