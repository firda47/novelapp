import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import {
  Smartphone,
  Tablet,
  Coins,
  Lock,
  Settings,
  Save,
  Loader2,
} from "lucide-react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { cn } from "@/lib/utils";
import {
  UpdateRewardedAdsConfigRequest,
  UpdateRewardedAdsConfigRequestSchema,
} from "@/src/lib/validations/app-mobile-config-validation";
import ContainerIcons from "@/src/components/atoms/ContainerIcon";
import Switch from "@/src/components/form/switch/Switch";

interface RewardedAdsConfigSheetProps {
  config: UpdateRewardedAdsConfigRequest;
  onUpdate?: (data: UpdateRewardedAdsConfigRequest) => Promise<void>;
}

export const RewardedAdsConfigSheet = ({
  config,
  onUpdate,
}: RewardedAdsConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdateRewardedAdsConfigRequest>({
    resolver: zodResolver(UpdateRewardedAdsConfigRequestSchema),
    defaultValues: {
      ...config,
    },
  });

  const onSubmit = async (data: UpdateRewardedAdsConfigRequest) => {
    try {
      toast.loading("Updating rewarded ads configuration...");
      await onUpdate?.(data);
      toast.dismiss();
      toast.success("Rewarded ads configuration updated successfully");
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
        <Button variant="outline" className="gap-2">
          <Settings className="h-4 w-4" />
          Configure Rewarded Ads
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:w-[580px] overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              <Coins className="h-5 w-5" />
            </div>
            Rewarded Ads Configuration
          </SheetTitle>
        </SheetHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 py-6">
          {/* Ad Unit IDs */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons variant="blue">
                <Smartphone className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Ad Unit IDs</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="space-y-2">
                <Label htmlFor="rewarded_ads_unit_id_android">
                  Android Ad Unit ID
                </Label>
                <Controller
                  name="rewarded_ads_unit_id_android"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="rewarded_ads_unit_id_android"
                      placeholder="ca-app-pub-3940256099942544/5224354917"
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rewarded_ads_unit_id_ios">iOS Ad Unit ID</Label>
                <Controller
                  name="rewarded_ads_unit_id_ios"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="rewarded_ads_unit_id_ios"
                      placeholder="ca-app-pub-3940256099942544/1712485313"
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
                    />
                  )}
                />
              </div>
            </div>
          </div>

          {/* Platform Toggles */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons>
                <Tablet className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Platform Settings</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between space-y-2">
                  <Label htmlFor="rewarded_ads_android">
                    Android Rewarded Ads
                  </Label>
                  <Controller
                    name="rewarded_ads_android"
                    control={control}
                    render={({ field }) => (
                      <Switch
                        defaultChecked={field.value ?? false}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>

                <div className="flex items-center justify-between space-y-2">
                  <Label htmlFor="rewarded_ads_ios">iOS Rewarded Ads</Label>
                  <Controller
                    name="rewarded_ads_ios"
                    control={control}
                    render={({ field }) => (
                      <Switch
                        defaultChecked={field.value ?? false}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Rewards Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons variant="yellow">
                <Coins className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Rewards Settings</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="rewarded_ads_coins">Coins Per Ad</Label>
                  <Controller
                    name="rewarded_ads_coins"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        defaultValue={field.value ?? 0}
                        id="rewarded_ads_coins"
                        type="number"
                        min={0}
                        placeholder="10"
                        value={
                          field.value === null || field.value === undefined
                            ? ""
                            : field.value
                        }
                        onChange={(e) => {
                          const value = e.target.value;
                          field.onChange(value === "" ? null : Number(value));
                        }}
                      />
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="max_rewarded_ads">Daily Ad Limit</Label>
                  <Controller
                    name="max_rewarded_ads"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="max_rewarded_ads"
                        type="number"
                        min={0}
                        defaultValue={field.value ?? 0}
                        placeholder="5"
                        value={
                          field.value === null || field.value === undefined
                            ? ""
                            : field.value
                        }
                        onChange={(e) => {
                          const value = e.target.value;
                          field.onChange(value === "" ? null : Number(value));
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Chapter Unlock Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons variant="purple">
                <Lock className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Chapter Unlock</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between space-y-2">
                  <Label htmlFor="rewarded_ads_unlock_chapter_android">
                    Android
                  </Label>
                  <Controller
                    name="rewarded_ads_unlock_chapter_android"
                    control={control}
                    render={({ field }) => (
                      <Switch
                        defaultChecked={field.value ?? false}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>

                <div className="flex items-center justify-between space-y-2">
                  <Label htmlFor="rewarded_ads_unlock_chapter_ios">iOS</Label>
                  <Controller
                    name="rewarded_ads_unlock_chapter_ios"
                    control={control}
                    render={({ field }) => (
                      <Switch
                        defaultChecked={field.value ?? false}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="max_rewarded_ads_unlock_chapter">
                  Daily Unlock Limit
                </Label>
                <Controller
                  name="max_rewarded_ads_unlock_chapter"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="max_rewarded_ads_unlock_chapter"
                      type="number"
                      min={0}
                      placeholder="3"
                      value={
                        field.value === null || field.value === undefined
                          ? ""
                          : field.value
                      }
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(value === "" ? null : Number(value));
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>

          <SheetFooter>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="gap-2 w-full sm:w-auto"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
};
