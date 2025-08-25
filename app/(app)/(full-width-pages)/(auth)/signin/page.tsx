import SignInForm from "@/src/components/auth/SignInForm";
import { Metadata } from "next";
import { AuthFormContainer } from "@/src/layout/AuthFormLayout";
export const metadata: Metadata = {
  title: "Fiksi + - Novel Writing Platform",
  description:
    "The Fiksi + application for writers and readers. Easily discover, write, and publish your novels.",
};

export default function SignIn() {
  return (
    <AuthFormContainer
      title="Sign In"
      description="Enter your email and password to sign in!"
      footerText="Don't have an account?"
      footerLinkText="Sign Up"
      footerLinkHref="/signup"
    >
      <SignInForm />
    </AuthFormContainer>
  );
}
