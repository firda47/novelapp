"use client";

import { useState } from "react";

import { toast } from "sonner";
import {
  PaymentConsumableConfigResponse,
  UpdatePaymentConsumableConfigRequest,
} from "@/src/lib/dtos/app-mobile-config-dto";
import { updatePaymentConsumableConfigAction } from "@/src/lib/action/app-config-action";
import { SessionProps } from "@/src/types";
import { PaymentConsumableConfigSheet } from "../sheet-conf/EditConsumableConfiguration";
import { PaymentConfigDisplay } from "../PaymentConfigDisplay";
import { ConfigHeader } from "../ConfigHeader";
// import MobileConfigDisplay from "./DisplayConfig";

type ConsumableConfigClientProps = SessionProps & {
  initialConfig: PaymentConsumableConfigResponse | null;
};

export default function ConsumableConfigClient({
  initialConfig,
  session,
}: ConsumableConfigClientProps) {
  const [config, setConfig] = useState(initialConfig);

  const handleUpdateConfig = async (
    e: UpdatePaymentConsumableConfigRequest
  ) => {
    try {
      const isDifferentUpdated = JSON.stringify(config) !== JSON.stringify(e);
      if (!isDifferentUpdated) {
        toast.error("No changes detected");
        return;
      }
      const response = await updatePaymentConsumableConfigAction(e, session);
      if (response.status_code !== 200) {
        toast.error(response.message, {
          description: response.payload.errors
            ?.map((d) => `${d.field}: ${d.message}`)
            .join(", "),
        });
      } else {
        setConfig(response.payload.data);

        toast.success("Configuration updated successfully");
      }
    } catch (error) {
      toast.error("Failed to update configuration");
    }
  };

  return (
    <div className="mt-6">
      <ConfigHeader>
        <PaymentConsumableConfigSheet
          config={config!}
          onUpdate={handleUpdateConfig}
        ></PaymentConsumableConfigSheet>
      </ConfigHeader>
      <PaymentConfigDisplay config={config!} />;
    </div>
  );
}
