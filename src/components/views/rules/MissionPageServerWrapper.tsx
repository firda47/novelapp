import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import ErrorComponent from "../../atoms/ErrorComponent";
import { getActiveMissions } from "@/src/lib/services/server/app-mobile-config-service";
import MissionsClient from "./MissionClient";
import { MissionResponse } from "@/src/lib/dtos/app-mobile-config-dto";

export default async function MissionPageServerWrapper() {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  if (session.user.role === "user") {
    return (
      <ErrorComponent
        error={"Unauthorize"}
        title={"doe'st noth have an acces"}
      />
    );
  }
  const response = await getActiveMissions(session.accessToken);
  if (response.status_code !== 200) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response.message}
      />
    );
  }

  return (
    <MissionsClient
      initialMissions={response.payload.data || ([] as MissionResponse[])}
      token={session.accessToken}
    />
  );
}
