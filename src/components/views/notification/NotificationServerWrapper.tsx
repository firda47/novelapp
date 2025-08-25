import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import ErrorComponent from "../../atoms/ErrorComponent";
import { getNotifications } from "@/src/lib/services/server/notification-service";
import { GetNotificationsRequest } from "@/src/lib/dtos/notification-dto";
import ListNotifications from "./ListNotifications";
import { newNotificationRepository } from "@/src/lib/repository/notification-repository";
import { cookies } from "next/headers";

export default async function NotificationServerWrapper({
  params,
}: {
  params: Promise<{ notification_status: string }>;
}) {
  const [resolvedParams, session] = await Promise.all([
    params,
    getServerSession(authOptions),
  ]);
  if (!session || !session.accessToken) {
    return <ErrorComponent error={"unauthorized"} title={"Unauthorized"} />;
  }

  if (
    resolvedParams.notification_status !== "read" &&
    resolvedParams.notification_status !== "unread"
  ) {
    return (
      <ErrorComponent
        error={"Cannot Found Page you want"}
        title={"Not Found"}
      />
    );
  }
  const request: GetNotificationsRequest = {
    fields: [
      "notification_id",
      "source_user_id",
      "type",
      "title",
      "message",
      "redirect_url",
      "is_read",
      "created_at",
    ],
    filters: [
      {
        field: "is_read",
        op: "equal",
        value: resolvedParams.notification_status === "read",
      },
    ],
    sort_by: "created_at_desc",
    page: 1,
    limit: 10,
  };
  const repo = newNotificationRepository();
  const response = await repo.getNotifications(cookies(), request, session);

  if (response.status_code !== 200) {
    return (
      <ErrorComponent
        error={response.payload.errors[0]}
        title={response.message}
      />
    );
  }
  return (
    <ListNotifications
      initialNotifications={response.payload.data ?? []}
      accessToken={session.accessToken}
      initialPage={request.page}
      initialLimit={request.limit}
      session={session}
      notificationStatus={
        resolvedParams.notification_status as "read" | "unread"
      }
    />
  );
}
