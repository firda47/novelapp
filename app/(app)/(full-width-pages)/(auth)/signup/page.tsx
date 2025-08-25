import SignUpForm from "@/src/components/auth/SignUpForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fiksi + - Novel Writing Platform",
  description:
    "The Fiksi + application for writers and readers. Easily discover, write, and publish your novels.",
};

export default function SignUp() {
  return <SignUpForm />;
}
