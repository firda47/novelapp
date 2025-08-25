"use client";

import { updateFollowSocialMediaConfigAction } from "@/src/lib/action/app-config-action";
import {
  FollowSocialMediaConfigResponse,
  UpdateFollowSocialMediaConfigRequest,
} from "@/src/lib/validations/app-mobile-config-validation";
import { SessionProps } from "@/src/types";
import { useState } from "react";
import { toast } from "sonner";
import { ConfigHeader } from "../ConfigHeader";
import { SocialMediaConfigDisplay } from "../ConfigDisplay";
import { SocialMediaConfigSheet } from "../sheet-conf/EditSocialMediaConfig";

type FollowSocialConfigClientProps = SessionProps & {
  initialConfig: FollowSocialMediaConfigResponse | null;
};

export function FollowSocialConfigClient({
  initialConfig,
  session,
}: FollowSocialConfigClientProps) {
  const [config, setConfig] = useState(initialConfig);

  const handleUpdateConfig = async (
    e: UpdateFollowSocialMediaConfigRequest
  ) => {
    try {
      const isDifferent = JSON.stringify(config) !== JSON.stringify(e);
      if (!isDifferent) {
        toast.error("No changes detected");
        return;
      }

      const response = await updateFollowSocialMediaConfigAction(e, session);
      if (response.status_code !== 200) {
        toast.error(response.message, {
          description: response.payload.errors
            ?.map((d) => `${d.field}: ${d.message}`)
            .join(", "),
        });
        return;
      }

      setConfig(response.payload.data);
      toast.success("Follow social media config updated successfully");
    } catch (error) {
      toast.error("Failed to update configuration");
    }
  };

  return (
    <div className="mt-6">
      <ConfigHeader>
        <SocialMediaConfigSheet
          config={config!}
          onUpdate={handleUpdateConfig}
        />
      </ConfigHeader>
      <SocialMediaConfigDisplay config={config!} />
    </div>
  );
}
