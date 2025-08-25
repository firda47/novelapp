// app/terms/page.tsx
import TermsConditionPage from "@/src/components/views/terms/page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | NovelAuthor",
  description: "Terms and Conditions for using NovelAuthor platform",
};

export default function TermsPage() {
  return <TermsConditionPage />;
}

// components/TermsConditionPage.tsx
