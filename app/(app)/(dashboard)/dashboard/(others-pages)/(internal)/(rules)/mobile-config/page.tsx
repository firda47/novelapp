import { ConfigSkeletonPage } from "@/src/components/skeleton/ConfigSkeletonPage";
import MobileConfigPageServerWrapper from "@/src/components/views/rules/MobileConfigServerWrapper";
import { Suspense } from "react";

export default function MobileConfigPage() {
  return (
    <Suspense fallback={<ConfigSkeletonPage />}>
      <MobileConfigPageServerWrapper />
    </Suspense>
  );
}
