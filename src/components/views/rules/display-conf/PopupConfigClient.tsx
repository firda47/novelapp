"use client";

import { useEffect, useState } from "react";

import { toast } from "sonner";
import { updateAppConfig } from "@/src/lib/services/server/app-mobile-config-service";
import {
  ApplicationMobileConfig,
  ApplicationMobileConfigResponse,
  PaymentConsumableConfigResponse,
  UpdateMobileAppConfigRequest,
  UpdatePaymentConsumableConfigRequest,
} from "@/src/lib/dtos/app-mobile-config-dto";
import {
  BannerAdsConfigDisplay,
  ConfigDisplay,
  PopUpOtherAppConfigDisplay,
} from "../ConfigDisplay";
import EditConfigSection from "../sheet-conf/EditConfiguration";
import { Separator } from "@/components/ui/separator";
import {
  updateBannerAdsConfigAction,
  updateMobileAppConfigAction,
  updatePaymentConsumableConfigAction,
  updatePopUpOtherAppConfigAction,
} from "@/src/lib/action/app-config-action";
import { SessionProps } from "@/src/types";
import { PaymentConsumableConfigSheet } from "../sheet-conf/EditConsumableConfiguration";
import { PaymentConfigDisplay } from "../PaymentConfigDisplay";
import { ConfigHeader } from "../ConfigHeader";
import {
  BannerAdsConfigResponse,
  PopUpOtherAppConfigResponse,
  UpdateBannerAdsConfigRequest,
  UpdatePopUpOtherAppConfigRequest,
} from "@/src/lib/validations/app-mobile-config-validation";
import { BannerAdsConfigSheet } from "../sheet-conf/EditBannerAdsConfig";
import { PopUpOtherAppConfigSheet } from "../sheet-conf/EditPopUpSheet";
// import MobileConfigDisplay from "./DisplayConfig";

type ConsumableConfigClientProps = SessionProps & {
  initialConfig: PopUpOtherAppConfigResponse | null;
};

export default function PopUpConfigClient({
  initialConfig,
  session,
}: ConsumableConfigClientProps) {
  const [config, setConfig] = useState(initialConfig);

  const handleUpdateConfig = async (e: UpdatePopUpOtherAppConfigRequest) => {
    try {
      const isDifferentUpdated = JSON.stringify(config) !== JSON.stringify(e);
      if (!isDifferentUpdated) {
        toast.error("No changes detected");
        return;
      }
      const response = await updatePopUpOtherAppConfigAction(e, session);
      // console.log("🚀 ~ handleUpdateConfig ~ response:", response);
      if (response.status !== "success") {
        toast.error(response.message, {
          description: response.payload.errors
            ?.map((d) => `${d.field}: ${d.message}`)
            .join(", "),
        });
      } else {
        setConfig(response.payload.data);

        // console.log(
        //   "🚀 ~ handleUpdateConfig ~ response.payload.data:",
        //   response.payload.data
        // );
      }
    } catch (error) {
      toast.error("Failed to update configuration");
    }
  };

  return (
    <div className="mt-6">
      <ConfigHeader>
        <PopUpOtherAppConfigSheet
          config={config!}
          onUpdate={handleUpdateConfig}
        />
      </ConfigHeader>
      <PopUpOtherAppConfigDisplay config={config!} />;
    </div>
  );
}
