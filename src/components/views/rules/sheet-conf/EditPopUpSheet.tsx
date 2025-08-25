import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import {
  Smartphone,
  Tablet,
  Image,
  Link,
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
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  PopUpOtherAppConfigResponse,
  UpdatePopUpOtherAppConfigRequest,
  UpdatePopUpOtherAppConfigRequestSchema,
} from "@/src/lib/validations/app-mobile-config-validation";
import ContainerIcons from "@/src/components/atoms/ContainerIcon";

interface PopUpOtherAppConfigSheetProps {
  config: PopUpOtherAppConfigResponse;
  onUpdate?: (data: UpdatePopUpOtherAppConfigRequest) => Promise<void>;
}

export const PopUpOtherAppConfigSheet = ({
  config,
  onUpdate,
}: PopUpOtherAppConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdatePopUpOtherAppConfigRequest>({
    resolver: zodResolver(UpdatePopUpOtherAppConfigRequestSchema),
    defaultValues: {
      ...config,
    },
  });

  const onSubmit = async (data: UpdatePopUpOtherAppConfigRequest) => {
    try {
      toast.loading("Updating pop-up app configuration...");
      await onUpdate?.(data);
      toast.dismiss();
      toast.success("Pop-up app configuration updated successfully");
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
          Configure Pop-Up App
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
            Pop-Up Other App Configuration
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
              <div className="flex items-center justify-between">
                <Label htmlFor="other_app_android">Enable Pop-Up</Label>
                <Controller
                  name="other_app_android"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={field.value ?? false}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="other_app_url_android">App Store URL</Label>
                <Controller
                  name="other_app_url_android"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="other_app_url_android"
                      placeholder="https://play.google.com/store/apps/details?id=com.example.app"
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="other_app_image_android">Image URL</Label>
                <Controller
                  name="other_app_image_android"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="other_app_image_android"
                      placeholder="https://example.com/image.png"
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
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
              <div className="flex items-center justify-between">
                <Label htmlFor="other_app_ios">Enable Pop-Up</Label>
                <Controller
                  name="other_app_ios"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={field.value ?? false}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="other_app_url_ios">App Store URL</Label>
                <Controller
                  name="other_app_url_ios"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="other_app_url_ios"
                      placeholder="https://apps.apple.com/us/app/example-app/id123456789"
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="other_app_image_ios">Image URL</Label>
                <Controller
                  name="other_app_image_ios"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="other_app_image_ios"
                      placeholder="https://example.com/image.png"
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e.target.value || null)}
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
