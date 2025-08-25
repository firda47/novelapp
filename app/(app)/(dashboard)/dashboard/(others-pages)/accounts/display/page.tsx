import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { Separator } from "@/components/ui/separator";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import { ShareProfileSettingsSkeleton } from "@/src/components/skeleton/ShareProfileSettingsSkeleton";
import ShareProfileSettings from "@/src/components/views/accounts/DisplayForm";
import { newUserRepository } from "@/src/lib/repository/user-repository";
import { getUserSettings } from "@/src/lib/services/server/user-service";
import { getServerSession } from "next-auth";
import { cookies } from "next/headers";
import { Fragment, Suspense } from "react";

export default function SettingsDisplayPage() {
  return (
    <Fragment>
      <div>
        <h3 className="text-lg font-medium">Display</h3>
        <p className="text-sm text-muted-foreground">
          Turn items on or off to control what&apos;s displayed in the app.
        </p>
      </div>
      <Separator />
      <Suspense fallback={<ShareProfileSettingsSkeleton />}>
        <ShareProfileSettingsServerWrapper />
      </Suspense>
    </Fragment>
  );
}

async function ShareProfileSettingsServerWrapper() {
  const session = await getServerSession(authOptions);

  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }

  const repo = newUserRepository();

  const resp = await repo.getUserSettings(
    cookies(),

    session!
  );

  if (resp.status_code !== 200 || !resp.payload.data) {
    return (
      <ErrorComponent error={resp.payload.errors[0]} title={resp.message} />
    );
  }

  return (
    <ShareProfileSettings session={session} settings={resp.payload.data} />
  );
}
