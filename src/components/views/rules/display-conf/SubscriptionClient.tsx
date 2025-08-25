"use client";

import { useState } from "react";

import { toast } from "sonner";
import { updateAppConfig } from "@/src/lib/services/server/app-mobile-config-service";
import {
  ApplicationMobileConfig,
  ApplicationMobileConfigResponse,
  PaymentSubscriptionConfigResponse,
  UpdateMobileAppConfigRequest,
  UpdatePaymentSubscriptionConfigRequest,
} from "@/src/lib/dtos/app-mobile-config-dto";
import { ConfigDisplay } from "../ConfigDisplay";
import EditConfigSection from "../sheet-conf/EditConfiguration";
import { Separator } from "@/components/ui/separator";
import {
  updateMobileAppConfigAction,
  updatePaymentSubscriptionConfigAction,
} from "@/src/lib/action/app-config-action";
import { SessionProps } from "@/src/types";
import { PaymentSubscriptionConfigDisplay } from "../PaymentConfigDisplay";
import { PaymentSubscriptionConfigSheet } from "../sheet-conf/EditSubscriptionConf";
import { ConfigHeader } from "../ConfigHeader";
// import MobileConfigDisplay from "./DisplayConfig";

type MobileConfigClientProps = SessionProps & {
  initialConfig: PaymentSubscriptionConfigResponse;
};

export default function PaymentSubscriptionClient({
  initialConfig,
  session,
}: MobileConfigClientProps) {
  const [config, setConfig] = useState(initialConfig);

  const handleUpdateConfig = async (
    e: UpdatePaymentSubscriptionConfigRequest
  ) => {
    try {
      const isDifferentUpdated = JSON.stringify(config) !== JSON.stringify(e);
      if (!isDifferentUpdated) {
        toast.error("No changes detected");
        return;
      }
      const response = await updatePaymentSubscriptionConfigAction(e, session);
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
        <PaymentSubscriptionConfigSheet
          config={config}
          onUpdate={handleUpdateConfig}
        />
      </ConfigHeader>
      <PaymentSubscriptionConfigDisplay config={config!} />;
    </div>
  );
}
