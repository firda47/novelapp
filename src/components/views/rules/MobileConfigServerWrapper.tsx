import { getServerSession } from "next-auth";
import ErrorComponent from "../../atoms/ErrorComponent";
import { getAppConfig } from "@/src/lib/services/server/app-mobile-config-service";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import MobileConfigClient from "./display-conf/MobileConfigClient";
import { getMobileAppConfigAction } from "@/src/lib/action/app-config-action";

export default async function MobileConfigPageServerWrapper() {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  const isUserOrCreator =
    session?.user?.role === "user" || session?.user?.role === "creator";
  if (isUserOrCreator) {
    return (
      <ErrorComponent
        error={"Unauthorize"}
        title={"doe'st noth have an acces"}
      />
    );
  }
  const response = await getMobileAppConfigAction(session);
  if (response.status_code !== 200) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response.message}
      />
    );
  }

  return (
    <MobileConfigClient
      initialConfig={response.payload.data}
      session={session}
    />
  );
}
