"use client";

import { updatePaymentCountdownConfigAction } from "@/src/lib/action/app-config-action";
import {
  PaymentCountdownConfigResponse,
  UpdatePaymentCountdownConfigRequest,
} from "@/src/lib/validations/app-mobile-config-validation";
import { SessionProps } from "@/src/types";
import { useState } from "react";
import { toast } from "sonner";
import { ConfigHeader } from "../ConfigHeader";
import { PaymentCountdownConfigDisplay } from "../ConfigDisplay";
import { PaymentCountdownConfigSheet } from "../sheet-conf/EditCountdownConfig";

type PaymentCountdownConfigClientProps = SessionProps & {
  initialConfig: PaymentCountdownConfigResponse | null;
};

export function PaymentCountdownConfigClient({
  initialConfig,
  session,
}: PaymentCountdownConfigClientProps) {
  const [config, setConfig] = useState(initialConfig);

  const handleUpdateConfig = async (e: UpdatePaymentCountdownConfigRequest) => {
    try {
      const isDifferent = JSON.stringify(config) !== JSON.stringify(e);
      if (!isDifferent) {
        toast.error("No changes detected");
        return;
      }

      const response = await updatePaymentCountdownConfigAction(e, session);
      if (response.status_code !== 200) {
        toast.error(response.message, {
          description: response.payload.errors
            ?.map((d) => `${d.field}: ${d.message}`)
            .join(", "),
        });
        return;
      }

      setConfig(response.payload.data);
      toast.success("Payment countdown config updated successfully");
    } catch (error) {
      toast.error("Failed to update configuration");
    }
  };

  return (
    <div className="mt-6">
      <ConfigHeader>
        <PaymentCountdownConfigSheet
          config={config!}
          onUpdate={handleUpdateConfig}
        />
      </ConfigHeader>
      <PaymentCountdownConfigDisplay config={config!} />
    </div>
  );
}
