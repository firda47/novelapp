import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import PaymentSubscriptionClient from "@/src/components/views/rules/display-conf/SubscriptionClient";
import GenresPageServerWrapper from "@/src/components/views/rules/GenresPageServerWrapper";
import { PaymentSubscriptionConfigDisplay } from "@/src/components/views/rules/PaymentConfigDisplay";
import {
  getPaymentEventConfigAction,
  getPaymentSubscriptionConfigAction,
} from "@/src/lib/action/app-config-action";
import { getServerSession } from "next-auth";
import { Suspense } from "react";

export default function GenresPage() {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <PaymentSubscriptionConfigServerWrapper />
    </Suspense>
  );
}
async function PaymentSubscriptionConfigServerWrapper() {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  if (session.user.role === "user") {
    return (
      <ErrorComponent
        error={"Unauthorize"}
        title={"doe'st noth have an acces"}
      />
    );
  }
  const response = await getPaymentSubscriptionConfigAction(session);
  if (response.status_code !== 200 && !response.payload.data) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response.message}
      />
    );
  }

  return (
    <PaymentSubscriptionClient
      initialConfig={response.payload.data!}
      session={session}
    />
  );
}
