import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import { Smartphone, Tablet, Settings, Save, Loader2 } from "lucide-react";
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
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  BannerAdsConfigResponse,
  BannerAdsConfigResponseSchema,
  UpdateBannerAdsConfigRequest,
  UpdateBannerAdsConfigRequestSchema,
} from "@/src/lib/validations/app-mobile-config-validation";
import ContainerIcons from "@/src/components/atoms/ContainerIcon";
import { UpdateMobileAppConfigRequest } from "./EditConfiguration";

interface BannerAdsConfigSheetProps {
  config: BannerAdsConfigResponse;
  onUpdate?: (data: UpdateBannerAdsConfigRequest) => Promise<void>;
}

export const BannerAdsConfigSheet = ({
  config,
  onUpdate,
}: BannerAdsConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdateBannerAdsConfigRequest>({
    resolver: zodResolver(UpdateBannerAdsConfigRequestSchema),
    defaultValues: {
      ...config,
    },
  });

  const onSubmit = async (data: UpdateBannerAdsConfigRequest) => {
    try {
      toast.loading("Updating banner ads configuration...");
      await onUpdate?.(data);
      toast.dismiss();
      toast.success("Banner ads configuration updated successfully");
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
          Configure Banner Ads
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:w-[580px] overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              <Smartphone className="h-5 w-5" />
            </div>
            Banner Ads Configuration
          </SheetTitle>
        </SheetHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 py-6">
          {/* Android Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons className="w-8 h-8" variant="green">
                <Smartphone className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Android Settings</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="space-y-2">
                <Label htmlFor="banner_ads_unit_id_android">Ad Unit ID</Label>
                <Controller
                  name="banner_ads_unit_id_android"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="banner_ads_unit_id_android"
                      placeholder="ca-app-pub-3940256099942544/6300978111"
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
                    />
                  )}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="banner_ads_android">Enable Banner Ads</Label>
                <Controller
                  name="banner_ads_android"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={field.value ?? false}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
              </div>
            </div>
          </div>

          {/* iOS Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons variant="blue">
                <Tablet className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">iOS Settings</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="space-y-2">
                <Label htmlFor="banner_ads_unit_id_ios">Ad Unit ID</Label>
                <Controller
                  name="banner_ads_unit_id_ios"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="banner_ads_unit_id_ios"
                      placeholder="ca-app-pub-3940256099942544/2934735716"
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
                    />
                  )}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="banner_ads_ios">Enable Banner Ads</Label>
                <Controller
                  name="banner_ads_ios"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={field.value ?? false}
                      onCheckedChange={field.onChange}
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
