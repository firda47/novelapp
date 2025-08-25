"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Coins, Share2, BarChart2, Lock, Eye, Loader2 } from "lucide-react";
import Switch from "../../form/switch/Switch";
import { UserSettingsResponse } from "@/src/lib/dtos/user-dto";
import { Session } from "next-auth";
import { memo, useCallback, useTransition } from "react";
import { ButtonProps } from "react-day-picker";
import { updateUserSettingsAction } from "@/src/lib/action/user-action";

const shareProfileFormSchema = z.object({
  enable_share: z.boolean(),
  revenue_visibility: z.enum(["none", "total-only", "detailed"]),
  revenue_detail_level: z.enum(["monthly", "quarterly", "yearly"]),
  show_top_novels: z.boolean(),
  show_team: z.boolean(),
  // Fields not edited but required for UserSettingsRequest
  notification_settings_type: z.enum(["all", "mentions", "none"]),
  mobile_notifications: z.boolean(),
  communication_emails: z.boolean(),
  social_emails: z.boolean(),
  marketing_emails: z.boolean(),
  security_emails: z.boolean(),
  time_zone: z.string().min(1, { message: "Time zone is required" }),
});

type ShareProfileFormValues = z.infer<typeof shareProfileFormSchema>;

export default function ShareProfileSettings({
  settings,
  session,
}: {
  settings: UserSettingsResponse;
  session: Session;
}) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<ShareProfileFormValues>({
    resolver: zodResolver(shareProfileFormSchema),
    defaultValues: {
      enable_share: settings.enable_share,
      revenue_visibility: settings.revenue_visibility,
      revenue_detail_level: settings.revenue_detail_level,
      show_top_novels: settings.show_top_novels,
      show_team: settings.show_team,
      notification_settings_type: settings.notification_settings_type,
      mobile_notifications: settings.mobile_notifications,
      communication_emails: settings.communication_emails,
      social_emails: settings.social_emails,
      marketing_emails: settings.marketing_emails,
      security_emails: settings.security_emails,
      time_zone: settings.time_zone,
    },
    mode: "onChange",
  });

  const { watch } = form;
  const enable_share = watch("enable_share");
  const onSubmit = useCallback(
    async (data: ShareProfileFormValues) => {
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
            toast.success("Share profile settings updated successfully");
            form.reset(data); // Update form state with new values
          }
        } catch (error) {
          console.error("Update settings error:", error);
          toast.error("Failed to update share profile settings");
        }
      });
    },
    [session, form]
  );

  return (
    <div>
      <Card className="p-0 border-none shadow-none bg-transparent">
        <CardHeader className="p-0 border-none shadow-none">
          <CardTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5" />
            Profile Sharing Settings
          </CardTitle>
          <CardDescription>
            Configure what information you want to share when sharing your
            author profile
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 border-none shadow-none">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Enable Sharing Toggle */}
              <FormField
                control={form.control}
                name="enable_share"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">
                        Enable Profile Sharing
                      </FormLabel>
                      <FormDescription>
                        Allow others to view your shared profile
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

              {enable_share && (
                <div className="space-y-6">
                  {/* Revenue Visibility Settings */}
                  <FormField
                    control={form.control}
                    name="revenue_visibility"
                    render={({ field }) => (
                      <FormItem className="space-y-3 rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="flex items-center gap-2 text-base">
                            <Coins className="h-5 w-5" />
                            Revenue Visibility
                          </FormLabel>
                          <FormDescription>
                            Choose what revenue information to share
                          </FormDescription>
                        </div>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-2 mt-2"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="none" />
                              </FormControl>
                              <FormLabel className="font-normal">
                                <div className="flex items-center gap-2">
                                  <Lock className="h-4 w-4" />
                                  Don't show any revenue information
                                </div>
                              </FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="total-only" />
                              </FormControl>
                              <FormLabel className="font-normal">
                                Show only total revenue
                              </FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value="detailed" />
                              </FormControl>
                              <FormLabel className="font-normal">
                                <div className="flex items-center gap-2">
                                  <BarChart2 className="h-4 w-4" />
                                  Show detailed revenue breakdown
                                </div>
                              </FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Revenue Detail Level (conditional) */}
                  {form.watch("revenue_visibility") === "detailed" && (
                    <FormField
                      control={form.control}
                      name="revenue_detail_level"
                      render={({ field }) => (
                        <FormItem className="rounded-lg border p-4">
                          <FormLabel className="flex items-center gap-2">
                            <Eye className="h-5 w-5" />
                            Revenue Detail Level
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select detail level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="monthly">
                                Monthly Breakdown
                              </SelectItem>
                              <SelectItem value="quarterly">
                                Quarterly Breakdown
                              </SelectItem>
                              <SelectItem value="yearly">
                                Yearly Breakdown
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Choose how detailed the revenue information should
                            be
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  {/* Additional Sharing Options */}
                  <FormField
                    control={form.control}
                    name="show_top_novels"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Show Top 5 Novels
                          </FormLabel>
                          <FormDescription>
                            Display your top performing novels by revenue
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
                    name="show_team"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Show Team Members
                          </FormLabel>
                          <FormDescription>
                            Display your team members who contribute to your
                            novels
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
              )}

              <MemoizeButton type="submit" isLoading={isPending}>
                Save
              </MemoizeButton>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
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
