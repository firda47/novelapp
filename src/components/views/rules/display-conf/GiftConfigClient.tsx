"use client";

import { useState } from "react";

import { toast } from "sonner";
import {
  GiftConfigResponse,
  UpdateGiftConfigRequest,
} from "@/src/lib/dtos/app-mobile-config-dto";
import { updateGiftConfigAction } from "@/src/lib/action/app-config-action";
import { SessionProps } from "@/src/types";
import { GiftConfigDisplay } from "../PaymentConfigDisplay";
import { ConfigHeader } from "../ConfigHeader";
import { GiftConfigSheet } from "../sheet-conf/EditGiftConfiguration";
// import MobileConfigDisplay from "./DisplayConfig";

type MobileConfigClientProps = SessionProps & {
  initialConfig: GiftConfigResponse;
};

export default function GiftConfigClient({
  initialConfig,
  session,
}: MobileConfigClientProps) {
  const [config, setConfig] = useState(initialConfig);

  const handleUpdateConfig = async (e: UpdateGiftConfigRequest) => {
    try {
      const isDifferentUpdated = JSON.stringify(config) !== JSON.stringify(e);
      if (!isDifferentUpdated) {
        toast.error("No changes detected");
        return;
      }
      const response = await updateGiftConfigAction(e, session);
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
        <GiftConfigSheet config={config} onUpdate={handleUpdateConfig} />
      </ConfigHeader>
      <GiftConfigDisplay config={config!} />;
    </div>
  );
}
