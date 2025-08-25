"use client";

import { useState } from "react";

import { toast } from "sonner";
import { updateAppConfig } from "@/src/lib/services/server/app-mobile-config-service";
import {
  ApplicationMobileConfig,
  ApplicationMobileConfigResponse,
  PaymentSubscriptionConfigResponse,
  SupportConfigResponse,
  UpdateMobileAppConfigRequest,
  UpdatePaymentSubscriptionConfigRequest,
  UpdateSupportConfigRequest,
} from "@/src/lib/dtos/app-mobile-config-dto";
import { ConfigDisplay } from "../ConfigDisplay";
import EditConfigSection from "../sheet-conf/EditConfiguration";
import { Separator } from "@/components/ui/separator";
import {
  updateMobileAppConfigAction,
  updatePaymentSubscriptionConfigAction,
  updateSupportConfigAction,
} from "@/src/lib/action/app-config-action";
import { SessionProps } from "@/src/types";
import {
  PaymentSubscriptionConfigDisplay,
  SupportConfigDisplay,
} from "../PaymentConfigDisplay";
import { PaymentSubscriptionConfigSheet } from "../sheet-conf/EditSubscriptionConf";
import { ConfigHeader } from "../ConfigHeader";
import { SupportConfigSheet } from "../sheet-conf/EditSupportConfiguration";
// import MobileConfigDisplay from "./DisplayConfig";

type MobileConfigClientProps = SessionProps & {
  initialConfig: SupportConfigResponse;
};

export default function SupportConfigClient({
  initialConfig,
  session,
}: MobileConfigClientProps) {
  const [config, setConfig] = useState(initialConfig);

  const handleUpdateConfig = async (e: UpdateSupportConfigRequest) => {
    try {
      const isDifferentUpdated = JSON.stringify(config) !== JSON.stringify(e);
      if (!isDifferentUpdated) {
        toast.error("No changes detected");
        return;
      }
      const response = await updateSupportConfigAction(e, session);
      if (response.status_code !== 200) {
        toast.error(response.message, {
          description: response.payload.errors
            ?.map((d) => `${d.field}: ${d.message}`)
            .join(", "),
        });
      } else {
        if (response.payload.data) {
          setConfig(response.payload.data);
        }

        toast.success("Configuration updated successfully");
      }
    } catch (error) {
      toast.error("Failed to update configuration");
    }
  };

  return (
    <div className="mt-6">
      <ConfigHeader>
        <SupportConfigSheet config={config} onUpdate={handleUpdateConfig} />
      </ConfigHeader>
      <SupportConfigDisplay config={config!} />;
    </div>
  );
}
