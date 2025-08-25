"use client";

import Link from "next/link";

import { z } from "zod";

import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Switch from "../../form/switch/Switch";
import { UserSettingsResponse } from "@/src/lib/dtos/user-dto";
import { Session } from "next-auth";
import { memo, useCallback, useTransition } from "react";
import { updateUserSettings } from "@/src/lib/services/server/user-service";
import { Loader2 } from "lucide-react";
import { ButtonProps } from "react-day-picker";
import { fallbackString } from "@/src/utils/text";
import { updateUserSettingsAction } from "@/src/lib/action/user-action";
const notificationsFormSchema = z.object({
  notification_settings_type: z.enum(["all", "mentions", "none"], {
    required_error: "You need to select a notification type.",
  }),
  mobile_notifications: z.boolean(),
  communication_emails: z.boolean(),
  social_emails: z.boolean(),
  marketing_emails: z.boolean(),
  security_emails: z.boolean(),
  // Fields not edited but required for UserSettingsRequest
  enable_share: z.boolean(),
  revenue_visibility: z.enum(["none", "total-only", "detailed"]),
  revenue_detail_level: z.enum(["monthly", "quarterly", "yearly"]),
  show_top_novels: z.boolean(),
  show_team: z.boolean(),
  time_zone: z.string().min(1, { message: "Time zone is required" }),
});

type NotificationsFormValues = z.infer<typeof notificationsFormSchema>;

export function NotificationsForm({
  settings,
  session,
}: {
  settings: UserSettingsResponse;
  session: Session;
}) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<NotificationsFormValues>({
    resolver: zodResolver(notificationsFormSchema),
    defaultValues: {
      notification_settings_type: fallbackString(
        settings.notification_settings_type,
        "all"
      ) as "all" | "mentions" | "none",
      mobile_notifications: settings.mobile_notifications ?? true,
      communication_emails: settings.communication_emails ?? true,
      social_emails: settings.social_emails ?? true,
      marketing_emails: settings.marketing_emails ?? true,
      security_emails: settings.security_emails ?? true,
      enable_share: settings.enable_share ?? false,
      revenue_visibility: fallbackString(
        settings.revenue_visibility,
        "detailed"
      ) as "none" | "total-only" | "detailed",
      revenue_detail_level: fallbackString(
        settings.revenue_detail_level,
        "yearly"
      ) as "monthly" | "quarterly" | "yearly",
      show_top_novels: settings.show_top_novels ?? false,
      show_team: settings.show_team ?? false,
      time_zone: fallbackString(
        settings.time_zone,
        Intl.DateTimeFormat().resolvedOptions().timeZone
      ),
    },

    mode: "onChange",
  });

  const onSubmit = useCallback(
    async (data: NotificationsFormValues) => {
      if (!session?.accessToken) {
        toast.error("Please log in");
        return;
      }

      if (JSON.stringify(data) === JSON.stringify(settings)) {
        toast.error("No changes detected");
        return;
      }
      startTransition(async () => {
        try {
          const response = await updateUserSettingsAction(data, session!);
          if (response.status === "error") {
            toast.error(response.message, {
              description: response.payload?.errors
                ?.map((d) => `${d.field}: ${d.message}`)
                .join(", "),
            });
          } else {
            toast.success("Notification settings updated successfully");
            form.reset(data); // Update form state with new values
          }
        } catch (error) {
          console.error("Update settings error:", error);
          toast.error("Failed to update notification settings");
        }
      });
    },
    [session, form]
  );
  // console.log("Default settings", settings);
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, (error) => console.log(error))}
        className="space-y-8"
      >
        <FormField
          control={form.control}
          name="notification_settings_type"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Notify me about...</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col space-y-1"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="all" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      All new messages
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="mentions" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Direct messages and mentions
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="none" />
                    </FormControl>
                    <FormLabel className="font-normal">Nothing</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div>
          <h3 className="mb-4 text-lg font-medium">Email Notifications</h3>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="communication_emails"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">
                      Communication emails
                    </FormLabel>
                    <FormDescription>
                      Receive emails about your account activity.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      color="gray"
                      defaultChecked={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="marketing_emails"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">
                      Marketing emails
                    </FormLabel>
                    <FormDescription>
                      Receive emails about new products, features, and more.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      color="gray"
                      defaultChecked={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="social_emails"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Social emails</FormLabel>
                    <FormDescription>
                      Receive emails for friend requests, follows, and more.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      color="gray"
                      defaultChecked={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="security_emails"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Security emails</FormLabel>
                    <FormDescription>
                      Receive emails about your account activity and security.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      color="gray"
                      defaultChecked={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>
        <FormField
          control={form.control}
          name="mobile_notifications"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Switch
                  color="gray"
                  defaultChecked={field.value}
                  onChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>
                  Use different settings for my mobile devices
                </FormLabel>
                <FormDescription>
                  You can manage your mobile notifications in the{" "}
                  <Link href="/examples/forms">mobile settings</Link> page.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />
        {/* <Button type="submit">
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Update notifications
        </Button> */}
        <MemoizeButton type="submit" isLoading={isPending}>
          Save
        </MemoizeButton>
      </form>
    </Form>
  );
}

const MemoizeButton = memo(({ isLoading, ...props }: ButtonProps) => {
  return (
    <Button {...props} disabled={isLoading}>
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {props.children}
    </Button>
  );
});
