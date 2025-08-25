import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import LoadingIndicator from "@/src/components/ui/loading/LoadingIndicator";
import MissionPageServerWrapper from "@/src/components/views/rules/MissionPageServerWrapper";
import { PaymentConfigDisplay } from "@/src/components/views/rules/PaymentConfigDisplay";
import PaymentEventClient from "@/src/components/views/rules/display-conf/PaymentEventClient";
import {
  getPaymentConsumableConfigAction,
  getPaymentEventConfigAction,
} from "@/src/lib/action/app-config-action";
import { newApplicationConfigRepository } from "@/src/lib/repository/app-config-repository";
import { getServerSession } from "next-auth";
import { Suspense } from "react";

export default function MissionPage() {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <PaymentConfigServerWrapper />
    </Suspense>
  );
}

async function PaymentConfigServerWrapper() {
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
  const response = await getPaymentEventConfigAction(session);
  if (response.status_code !== 200 && !response.payload.data) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response.message}
      />
    );
  }
  // console.log("PARAMETERS", response.payload.data);
  return (
    <PaymentEventClient
      session={session}
      initialConfig={response.payload.data!}
    />
  );
}
