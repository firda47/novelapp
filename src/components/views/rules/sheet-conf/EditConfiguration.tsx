import { memo, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  Settings,
  Smartphone,
  Coins,
  Gift,
  BookOpen,
  Clock,
  Loader2,
  Save,
  CalendarDays,
  Star,
  Share2,
  Users,
  PackagePlus,
  Package,
  ExternalLink,
  Globe,
  Construction,
  Tag,
  Calendar,
  Key,
  UserPlus,
  AwardIcon,
} from "lucide-react";
import {
  ApplicationMobileConfig,
  ApplicationMobileConfigResponse,
  // UpdateMobileAppConfigRequest,
} from "@/src/lib/dtos/app-mobile-config-dto";
import Switch from "../../../form/switch/Switch";
import Label from "../../../form/Label";
import {
  ApplicationMobileConfigResponseSchema,
  UpdateMobileAppConfigRequestSchema,
} from "@/src/lib/validations/app-mobile-config-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../../form/input/InputField";
import { Col } from "../../../atoms/Col";
import ContainerIcons from "../../../atoms/ContainerIcon";
import { toast } from "sonner";
import { z } from "zod";
export type UpdateMobileAppConfigRequest = z.infer<
  typeof UpdateMobileAppConfigRequestSchema
>;
interface MobileConfigDisplayProps {
  config: ApplicationMobileConfig;
  onUpdateConfig?: (data: UpdateMobileAppConfigRequest) => Promise<void>;
}

const EditConfigSection = memo(
  ({ config, onUpdateConfig }: MobileConfigDisplayProps) => {
    const {
      control,
      handleSubmit,
      formState: { isSubmitting, errors },
    } = useForm<UpdateMobileAppConfigRequest>({
      // @ts-ignore
      resolver: zodResolver(UpdateMobileAppConfigRequestSchema),
      defaultValues: {
        ...config,
      },
    });

    const onSubmit = async (data: UpdateMobileAppConfigRequest) => {
      try {
        toast.loading("Updating configuration...");
        await onUpdateConfig?.(data);
        toast.dismiss();
        toast.success("Configuration updated successfully");
      } catch (error) {
        toast.dismiss();
        const errorMessage =
          error instanceof Error ? error.message : String(error);
        toast.error("Failed to update configuration", {
          description: errorMessage,
        });
      }
    };

    return (
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="default" className="gap-2">
            <Settings className="h-4 w-4" />
            Update Config
          </Button>
        </SheetTrigger>
        <SheetContent
          side="right"
          className="w-full sm:w-[540px] overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <ContainerIcons variant="blue">
                <Settings className="h-5 w-5" />
              </ContainerIcons>
              Update Mobile Configuration
            </SheetTitle>
          </SheetHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 py-6">
            {/* Application Settings */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pl-4">
                <ContainerIcons variant="blue">
                  <Smartphone className="h-4 w-4" />
                </ContainerIcons>
                <h3 className="font-medium">Application Settings</h3>
              </div>
              <div className="space-y-4 pl-9">
                <Col>
                  <Label htmlFor="app_url">App URL</Label>
                  <Controller
                    name="app_url"
                    control={control}
                    render={({ field }) => (
                      <div className="flex gap-2 items-center">
                        <ContainerIcons variant="gray">
                          <ExternalLink className="h-4 w-4" />
                        </ContainerIcons>
                        <Input
                          {...field}
                          id="app_url"
                          className="flex-1"
                          disabled={isSubmitting}
                        />
                      </div>
                    )}
                  />
                </Col>

                <Col>
                  <Label htmlFor="app_version">Version</Label>
                  <Controller
                    name="app_version"
                    control={control}
                    render={({ field }) => (
                      <div className="flex gap-2 items-center">
                        <ContainerIcons variant="gray">
                          <Tag className="h-4 w-4" />
                        </ContainerIcons>
                        <Input
                          {...field}
                          id="app_version"
                          type="number"
                          className="flex-1"
                          disabled={isSubmitting}
                        />
                      </div>
                    )}
                  />
                </Col>

                <Col>
                  <Label>Feature Toggles</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <ContainerIcons variant="gray">
                          <Construction className="h-4 w-4" />
                        </ContainerIcons>
                        <span>Maintenance Mode</span>
                      </div>
                      <Controller
                        name="is_maintenance"
                        control={control}
                        render={({ field }) => (
                          <Switch
                            defaultChecked={field.value}
                            onChange={field.onChange}
                            disabled={isSubmitting}
                          />
                        )}
                      />
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <ContainerIcons variant="gray">
                          <Globe className="h-4 w-4" />
                        </ContainerIcons>
                        <span>Show Web</span>
                      </div>
                      <Controller
                        name="is_show_web"
                        control={control}
                        render={({ field }) => (
                          <Switch
                            defaultChecked={field.value}
                            onChange={field.onChange}
                            disabled={isSubmitting}
                          />
                        )}
                      />
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <ContainerIcons variant="gray">
                          <AwardIcon className="h-4 w-4" />
                        </ContainerIcons>
                        <span>Rewarded Ads</span>
                      </div>
                      <Controller
                        name="rewarded_ads"
                        control={control}
                        render={({ field }) => (
                          <Switch
                            defaultChecked={field.value}
                            onChange={field.onChange}
                            disabled={isSubmitting}
                          />
                        )}
                      />
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <ContainerIcons variant="gray">
                          <Calendar className="h-4 w-4" />
                        </ContainerIcons>
                        <span>Event Shorts Novel</span>
                      </div>
                      <Controller
                        name="event_shorts_novel"
                        control={control}
                        render={({ field }) => (
                          <Switch
                            defaultChecked={field.value}
                            onChange={field.onChange}
                            disabled={isSubmitting}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Col>

                <Col>
                  <Label htmlFor="web_url">Web URL</Label>
                  <Controller
                    name="web_url"
                    control={control}
                    render={({ field }) => (
                      <div className="flex gap-2 items-center">
                        <ContainerIcons variant="gray">
                          <ExternalLink className="h-4 w-4" />
                        </ContainerIcons>
                        <Input
                          {...field}
                          id="web_url"
                          className="flex-1"
                          disabled={isSubmitting}
                        />
                      </div>
                    )}
                  />
                </Col>

                <Col>
                  <Label htmlFor="forgot_password_url">
                    Forgot Password URL
                  </Label>
                  <Controller
                    name="forgot_password_url"
                    control={control}
                    render={({ field }) => (
                      <div className="flex gap-2 items-center">
                        <ContainerIcons variant="gray">
                          <Key className="h-4 w-4" />
                        </ContainerIcons>
                        <Input
                          {...field}
                          id="forgot_password_url"
                          className="flex-1"
                          disabled={isSubmitting}
                        />
                      </div>
                    )}
                  />
                </Col>
              </div>
            </div>

            {/* Coin Packages */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pl-4">
                <ContainerIcons variant="yellow">
                  <Coins className="h-4 w-4" />
                </ContainerIcons>
                <h3 className="font-medium">Coin Packages</h3>
              </div>
              <div className="space-y-4 pl-9">
                {[
                  {
                    field: "coin_small",
                    icon: <Package className="h-4 w-4" />,
                  },
                  {
                    field: "coin_medium",
                    icon: <Package className="h-4 w-4" />,
                  },
                  {
                    field: "coin_large",
                    icon: <Package className="h-4 w-4" />,
                  },
                  {
                    field: "coin_xl",
                    icon: <PackagePlus className="h-4 w-4" />,
                  },
                  {
                    field: "coin_mega",
                    icon: <PackagePlus className="h-4 w-4" />,
                  },
                  { field: "coin_legend", icon: <Star className="h-4 w-4" /> },
                  {
                    field: "coin_beginner",
                    icon: <Star className="h-4 w-4" />,
                  },
                ].map(({ field, icon }) => (
                  <Col key={field}>
                    <Label htmlFor={field} className="capitalize">
                      {field.replace("_", " ")}
                    </Label>
                    <Controller
                      name={field as keyof UpdateMobileAppConfigRequest}
                      control={control}
                      render={({ field: f }) => (
                        <div className="flex gap-2 items-center">
                          <ContainerIcons variant="gray">{icon}</ContainerIcons>
                          <Input
                            {...f}
                            id={field}
                            type="number"
                            className="flex-1"
                            disabled={isSubmitting}
                          />
                        </div>
                      )}
                    />
                  </Col>
                ))}
              </div>
            </div>

            {/* Reward Settings */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pl-4">
                <ContainerIcons variant="purple">
                  <Gift className="h-4 w-4" />
                </ContainerIcons>
                <h3 className="font-medium">Reward Settings</h3>
              </div>
              <div className="space-y-4 pl-9">
                <Col>
                  <Label htmlFor="rewarded_ads_unit_id_android">
                    Android Ad Unit
                  </Label>
                  <Controller
                    name="rewarded_ads_unit_id_android"
                    control={control}
                    render={({ field }) => (
                      <div className="flex gap-2 items-center">
                        <ContainerIcons variant="gray">
                          <Smartphone className="h-4 w-4" />
                        </ContainerIcons>
                        <Input
                          {...field}
                          id="rewarded_ads_unit_id_android"
                          className="flex-1"
                          disabled={isSubmitting}
                        />
                      </div>
                    )}
                  />
                </Col>

                <Col>
                  <Label htmlFor="rewarded_ads_unit_id_ios">iOS Ad Unit</Label>
                  <Controller
                    name="rewarded_ads_unit_id_ios"
                    control={control}
                    render={({ field }) => (
                      <div className="flex gap-2 items-center">
                        <ContainerIcons variant="gray">
                          <Smartphone className="h-4 w-4" />
                        </ContainerIcons>
                        <Input
                          {...field}
                          id="rewarded_ads_unit_id_ios"
                          className="flex-1"
                          disabled={isSubmitting}
                        />
                      </div>
                    )}
                  />
                </Col>

                {[
                  {
                    field: "rewarded_ads_coins",
                    icon: <Coins className="h-4 w-4" />,
                  },
                  {
                    field: "share_with_friends_coins",
                    icon: <Share2 className="h-4 w-4" />,
                  },
                  {
                    field: "rating_apps_coins",
                    icon: <Star className="h-4 w-4" />,
                  },
                  {
                    field: "referral_code_coins",
                    icon: <Users className="h-4 w-4" />,
                  },
                  {
                    field: "fill_referral_code_coins",
                    icon: <UserPlus className="h-4 w-4" />,
                  },
                  {
                    field: "invites_10_friends_coin",
                    icon: <Users className="h-4 w-4" />,
                  },
                  {
                    field: "invites_20_friends_coin",
                    icon: <Users className="h-4 w-4" />,
                  },
                ].map(({ field, icon }) => (
                  <Col key={field}>
                    <Label htmlFor={field} className="capitalize">
                      {field.replace(/_/g, " ")}
                    </Label>
                    <Controller
                      name={field as keyof UpdateMobileAppConfigRequest}
                      control={control}
                      render={({ field: f }) => (
                        <div className="flex gap-2 items-center">
                          <ContainerIcons variant="gray">{icon}</ContainerIcons>
                          <Input
                            {...f}
                            id={field}
                            type="number"
                            className="flex-1"
                            disabled={isSubmitting}
                          />
                        </div>
                      )}
                    />
                  </Col>
                ))}
              </div>
            </div>

            {/* Daily Rewards */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pl-4">
                <ContainerIcons variant="green">
                  <Gift className="h-4 w-4" />
                </ContainerIcons>
                <h3 className="font-medium">Daily Rewards</h3>
              </div>
              <div className="space-y-4 pl-9">
                {[
                  "day_1_daily_reward",
                  "day_2_daily_rewards",
                  "day_3_daily_rewards",
                  "day_4_daily_rewards",
                  "day_5_daily_rewards",
                  "day_6_daily_rewards",
                  "day_7_daily_rewards",
                  "day_7_bonus_reward",
                ].map((field, index) => (
                  <Col key={field}>
                    <Label htmlFor={field}>
                      {field.includes("bonus")
                        ? "Day 7 Bonus"
                        : `Day ${index + 1} Reward`}
                    </Label>
                    <Controller
                      name={field as keyof UpdateMobileAppConfigRequest}
                      control={control}
                      render={({ field: f }) => (
                        <div className="flex gap-2 items-center">
                          <ContainerIcons variant="gray">
                            <CalendarDays className="h-4 w-4" />
                          </ContainerIcons>
                          <Input
                            {...f}
                            id={field}
                            type="number"
                            className="flex-1"
                            disabled={isSubmitting}
                          />
                        </div>
                      )}
                    />
                  </Col>
                ))}
              </div>
            </div>

            {/* Reading Settings */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 pl-4">
                <ContainerIcons variant="indigo">
                  <BookOpen className="h-4 w-4" />
                </ContainerIcons>
                <h3 className="font-medium">Reading Settings</h3>
              </div>
              <div className="space-y-4 pl-9">
                {[
                  {
                    field: "reading_duration_1",
                    icon: <Clock className="h-4 w-4" />,
                  },
                  {
                    field: "reading_coin_1",
                    icon: <Coins className="h-4 w-4" />,
                  },
                  {
                    field: "reading_duration_2",
                    icon: <Clock className="h-4 w-4" />,
                  },
                  {
                    field: "reading_coin_2",
                    icon: <Coins className="h-4 w-4" />,
                  },
                ].map(({ field, icon }) => (
                  <Col key={field}>
                    <Label htmlFor={field} className="capitalize">
                      {field.replace("_", " ")}
                    </Label>
                    <Controller
                      name={field as keyof UpdateMobileAppConfigRequest}
                      control={control}
                      render={({ field: f }) => (
                        <div className="flex gap-2 items-center">
                          <ContainerIcons variant="gray">{icon}</ContainerIcons>
                          <Input
                            {...f}
                            id={field}
                            type="number"
                            className="flex-1"
                            disabled={isSubmitting}
                            placeholder={
                              field.includes("duration") ? "minutes" : "coins"
                            }
                          />
                        </div>
                      )}
                    />
                  </Col>
                ))}
              </div>
            </div>

            <SheetFooter className="mt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto gap-2 relative"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {isSubmitting ? "Updating..." : "Save Changes"}
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    );
  }
);

export default EditConfigSection;
