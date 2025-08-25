import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import ListSkeleton from "@/src/components/skeleton/ListSkeleton";
import LoadingIndicator from "@/src/components/ui/loading/LoadingIndicator";
import ConsumableConfigClient from "@/src/components/views/rules/display-conf/ConsumableConfigClient";
import MissionPageServerWrapper from "@/src/components/views/rules/MissionPageServerWrapper";
import { PaymentConfigDisplay } from "@/src/components/views/rules/PaymentConfigDisplay";
import {
  getPaymentConsumableConfigAction,
  getPopUpOtherAppConfigAction,
} from "@/src/lib/action/app-config-action";
import { newApplicationConfigRepository } from "@/src/lib/repository/app-config-repository";
import { getServerSession } from "next-auth";
import { Suspense } from "react";
import { getBannerAdsConfigAction } from "../../../../../../../../src/lib/action/app-config-action";
import { ConfigSkeletonPage } from "@/src/components/skeleton/ConfigSkeletonPage";
import { BannerAdsConfigDisplay } from "@/src/components/views/rules/ConfigDisplay";
import BannerAdsConfigClient from "@/src/components/views/rules/display-conf/BannerAdsConfiglient";
import { getPopUpOtherAppConfig } from "@/src/lib/services/server/app-config-supabase-service";
import PopUpConfigClient from "@/src/components/views/rules/display-conf/PopupConfigClient";

export default function Page() {
  return (
    <Suspense fallback={<ConfigSkeletonPage />}>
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
  const response = await getPopUpOtherAppConfigAction(session);
  if (response.status_code !== 200 && !response.payload.data) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response.message}
      />
    );
  }

  console.log(
    "🚀 ~ PaymentConfigServerWrapper ~ response.payload.data!:",
    response.payload.data!
  );
  return (
    <PopUpConfigClient
      session={session}
      initialConfig={response.payload.data!}
    />
  );
}
