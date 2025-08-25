"use client";
import { ChevronLeftIcon } from "lucide-react";
import PageBreadcrumb from "../common/PageBreadCrumb";
import Button from "../ui/button/Button";
import { useRouter } from "next/navigation";

export default function HeaderWithBackButton({
  pageTitle,
}: {
  pageTitle: string;
}) {
  const router = useRouter();
  return (
    <>
      <Button
        variant="outline"
        onClick={() => router.back()}
        startIcon={<ChevronLeftIcon />}
      >
        Back
      </Button>
      <PageBreadcrumb pageTitle={pageTitle} headerTitle={false} />
    </>
  );
}
