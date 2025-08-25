import { ProfileForm } from "../views/accounts/ProfileForm";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "../atoms/ErrorComponent";
import { getUserProfile } from "@/src/lib/services/server/user-service";
import { newUserRepository } from "@/src/lib/repository/user-repository";
import { cookies } from "next/headers";
import { MODE } from "@/src/lib/config/config";

export default async function SettingsProfilePage() {
  const session = await getServerSession(authOptions);

  // console.log("session", session);
  if (!session) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }

  const repo = newUserRepository();

  const resp = await repo.getUserProfile(cookies(), session);
  if (resp.status_code !== 200 || !resp.payload.data) {
    return (
      <ErrorComponent error={resp.payload.errors[0]} title={resp.message} />
    );
  }
  // console.log(
  //   "🚀 ~ SettingsProfilePage ~ resp.payload.data:",
  //   resp.payload.data
  // );

  return (
    <ProfileForm
      session={session}
      profile={resp.payload.data}
      supabaseMode={MODE === "supabase"}
    />
  );
}
