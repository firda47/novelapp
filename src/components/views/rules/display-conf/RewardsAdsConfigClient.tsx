"use client";

import { updateRewardedAdsConfigAction } from "@/src/lib/action/app-config-action";
import {
  RewardedAdsConfigResponse,
  UpdateRewardedAdsConfigRequest,
} from "@/src/lib/validations/app-mobile-config-validation";
import { SessionProps } from "@/src/types";
import { useState } from "react";
import { toast } from "sonner";
import { ConfigHeader } from "../ConfigHeader";
import { RewardedAdsConfigDisplay } from "../ConfigDisplay";
import { RewardedAdsConfigSheet } from "../sheet-conf/RewardAdsConfig";

type RewardedAdsConfigClientProps = SessionProps & {
  initialConfig: RewardedAdsConfigResponse | null;
};

export function RewardedAdsConfigClient({
  initialConfig,
  session,
}: RewardedAdsConfigClientProps) {
  const [config, setConfig] = useState(initialConfig);

  const handleUpdateConfig = async (e: UpdateRewardedAdsConfigRequest) => {
    try {
      const isDifferent = JSON.stringify(config) !== JSON.stringify(e);
      if (!isDifferent) {
        toast.error("No changes detected");
        return;
      }

      const response = await updateRewardedAdsConfigAction(e, session);
      if (response.status_code !== 200) {
        toast.error(response.message, {
          description: response.payload.errors
            ?.map((d) => `${d.field}: ${d.message}`)
            .join(", "),
        });
        return;
      }

      setConfig(response.payload.data);
      toast.success("Rewarded ads config updated successfully");
    } catch (error) {
      toast.error("Failed to update configuration");
    }
  };

  return (
    <div className="mt-6">
      <ConfigHeader>
        <RewardedAdsConfigSheet
          config={config!}
          onUpdate={handleUpdateConfig}
        />
      </ConfigHeader>
      <RewardedAdsConfigDisplay config={config!} />
    </div>
  );
}
