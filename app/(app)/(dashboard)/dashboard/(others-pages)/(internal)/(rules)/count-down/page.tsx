// app/dashboard/settings/payment-countdown/page.tsx
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import { getPaymentCountdownConfigAction } from "@/src/lib/action/app-config-action";
import { PaymentCountdownConfigClient } from "@/src/components/views/rules/display-conf/CountDownConfigClient";

export default function PaymentCountdownConfigPage() {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <PaymentCountdownConfigServerWrapper />
    </Suspense>
  );
}

async function PaymentCountdownConfigServerWrapper() {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  if (session.user.role === "user") {
    return (
      <ErrorComponent error={"Unauthorized"} title={"You don't have access"} />
    );
  }

  const response = await getPaymentCountdownConfigAction(session);
  if (response.status_code !== 200 || !response.payload.data) {
    return (
      <ErrorComponent
        error={response.payload.errors?.[0] || "Unknown Error"}
        title={response.message}
      />
    );
  }

  return (
    <PaymentCountdownConfigClient
      session={session}
      initialConfig={response.payload.data}
    />
  );
}
