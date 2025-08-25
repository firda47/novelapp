"use client";

import { useState } from "react";

import { toast } from "sonner";
import { updateAppConfig } from "@/src/lib/services/server/app-mobile-config-service";
import {
  ApplicationMobileConfig,
  ApplicationMobileConfigResponse,
  PaymentEventConfigResponse,
  UpdateMobileAppConfigRequest,
  UpdatePaymentEventConfigRequest,
} from "@/src/lib/dtos/app-mobile-config-dto";
import { ConfigDisplay } from "../ConfigDisplay";
import EditConfigSection from "../sheet-conf/EditConfiguration";
import { Separator } from "@/components/ui/separator";
import {
  updateMobileAppConfigAction,
  updatePaymentEventConfigAction,
} from "@/src/lib/action/app-config-action";
import { SessionProps } from "@/src/types";
import { PaymentEventConfigDisplay } from "../PaymentConfigDisplay";
import { PaymentEventConfigSheet } from "../sheet-conf/EditPaymentEventConf";
import { ConfigHeader } from "../ConfigHeader";
// import MobileConfigDisplay from "./DisplayConfig";

type MobileConfigClientProps = SessionProps & {
  initialConfig: PaymentEventConfigResponse | null;
};

export default function PaymentEventClient({
  initialConfig,
  session,
}: MobileConfigClientProps) {
  const [config, setConfig] = useState(initialConfig);

  const handleUpdateConfig = async (e: UpdatePaymentEventConfigRequest) => {
    try {
      const isDifferentUpdated = JSON.stringify(config) !== JSON.stringify(e);
      if (!isDifferentUpdated) {
        toast.error("No changes detected");
        return;
      }
      const response = await updatePaymentEventConfigAction(e, session);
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
        <PaymentEventConfigSheet
          config={config!}
          onUpdate={handleUpdateConfig}
        />
      </ConfigHeader>
      <PaymentEventConfigDisplay config={config!} />;
    </div>
  );
}
