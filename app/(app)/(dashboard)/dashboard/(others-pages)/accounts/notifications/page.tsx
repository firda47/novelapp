import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { Separator } from "@/components/ui/separator";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import { NotificationFormSkeleton } from "@/src/components/skeleton/NotificationFormSkeleton";
import { NotificationsForm } from "@/src/components/views/accounts/NotifiactionForm";
import { newUserRepository } from "@/src/lib/repository/user-repository";
import { getUserSettings } from "@/src/lib/services/server/user-service";
import { getServerSession } from "next-auth";
import { cookies } from "next/headers";
import { Fragment, Suspense } from "react";

export default function SettingsNotificationsPage() {
  return (
    <Fragment>
      <div>
        <h3 className="text-lg font-medium">Notifications</h3>
        <p className="text-sm text-muted-foreground">
          Configure how you receive notifications.
        </p>
      </div>
      <Separator />
      <Suspense fallback={<NotificationFormSkeleton />}>
        <NotificationsSettingsServerWrapper />
      </Suspense>
    </Fragment>
  );
}

async function NotificationsSettingsServerWrapper() {
  const session = await getServerSession(authOptions);

  if (!session || !session.accessToken) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }
  const repo = newUserRepository();
  const resp = await repo.getUserSettings(cookies(), session);

  if (resp.status_code !== 200 || !resp.payload.data) {
    return (
      <ErrorComponent error={resp.payload.errors[0]} title={resp.message} />
    );
  }

  return <NotificationsForm session={session} settings={resp.payload.data} />;
}
