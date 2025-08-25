import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import ContainerIcons from "@/src/components/atoms/ContainerIcon";
import Switch from "@/src/components/form/switch/Switch";
import {
  UpdateFollowSocialMediaConfigRequest,
  UpdateFollowSocialMediaConfigRequestSchema,
} from "@/src/lib/validations/app-mobile-config-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import {
  Settings,
  Facebook,
  Instagram,
  Youtube,
  Loader2,
  Save,
  BookType,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";

interface SocialMediaConfigSheetProps {
  config: UpdateFollowSocialMediaConfigRequest;
  onUpdate?: (data: UpdateFollowSocialMediaConfigRequest) => Promise<void>;
}
function normalizeConfigDefaults(
  config: Partial<UpdateFollowSocialMediaConfigRequest>
): UpdateFollowSocialMediaConfigRequest {
  return {
    facebook_url: config.facebook_url ?? "",
    instagram_url: config.instagram_url ?? "",
    tiktok_url: config.tiktok_url ?? "",
    youtube_url: config.youtube_url ?? "",

    follow_facebook_android: config.follow_facebook_android ?? false,
    follow_facebook_ios: config.follow_facebook_ios ?? false,
    follow_facebook_coins: config.follow_facebook_coins ?? 0,

    follow_instagram_android: config.follow_instagram_android ?? false,
    follow_instagram_ios: config.follow_instagram_ios ?? false,
    follow_instagram_coins: config.follow_instagram_coins ?? 0,

    follow_tiktok_android: config.follow_tiktok_android ?? false,
    follow_tiktok_ios: config.follow_tiktok_ios ?? false,
    follow_tiktok_coins: config.follow_tiktok_coins ?? 0,

    follow_youtube_android: config.follow_youtube_android ?? false,
    follow_youtube_ios: config.follow_youtube_ios ?? false,
    follow_youtube_coins: config.follow_youtube_coins ?? 0,
  };
}

export const SocialMediaConfigSheet = ({
  config,
  onUpdate,
}: SocialMediaConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdateFollowSocialMediaConfigRequest>({
    resolver: zodResolver(UpdateFollowSocialMediaConfigRequestSchema),
    defaultValues: normalizeConfigDefaults(config),
  });

  const onSubmit = async (data: UpdateFollowSocialMediaConfigRequest) => {
    try {
      toast.loading("Updating social media configuration...");
      await onUpdate?.(data);
      toast.dismiss();
      toast.success("Social media configuration updated successfully");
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
          Configure Social Media
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:w-[580px] overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              <Facebook className="h-5 w-5" />
            </div>
            Social Media Configuration
          </SheetTitle>
        </SheetHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 py-6">
          {/* Facebook Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons variant="blue">
                <Facebook className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Facebook Settings</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="space-y-2">
                <Label htmlFor="facebook_url">Facebook URL</Label>
                <Controller
                  name="facebook_url"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="facebook_url"
                      placeholder="https://facebook.com/yourpage"
                      value={
                        field.value === null || field.value === undefined
                          ? ""
                          : field.value
                      }
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(value === "" ? null : value);
                      }}
                    />
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between space-y-2">
                  <Label htmlFor="follow_facebook_android">Android</Label>
                  <Controller
                    name="follow_facebook_android"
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
                  <Label htmlFor="follow_facebook_ios">iOS</Label>
                  <Controller
                    name="follow_facebook_ios"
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
                <Label htmlFor="follow_facebook_coins">Reward Coins</Label>
                <Controller
                  name="follow_facebook_coins"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      value={field.value ?? ""}
                      id="follow_instagram_coins"
                      type="number"
                      placeholder="0"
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

          {/* Instagram Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons variant="pink">
                <Instagram className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Instagram Settings</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="space-y-2">
                <Label htmlFor="instagram_url">Instagram URL</Label>
                <Controller
                  name="instagram_url"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="instagram_url"
                      placeholder="https://instagram.com/yourpage"
                      value={
                        field.value === null || field.value === undefined
                          ? ""
                          : field.value
                      }
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(value === "" ? null : value);
                      }}
                    />
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between space-y-2">
                  <Label htmlFor="follow_instagram_android">Android</Label>
                  <Controller
                    name="follow_instagram_android"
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
                  <Label htmlFor="follow_instagram_ios">iOS</Label>
                  <Controller
                    name="follow_instagram_ios"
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
                <Label htmlFor="follow_instagram_coins">Reward Coins</Label>
                <Controller
                  name="follow_instagram_coins"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      //   value={field.value ?? ""}
                      id="follow_instagram_coins"
                      type="number"
                      placeholder="0"
                      value={
                        field.value === null || field.value === undefined
                          ? 0
                          : field.value
                      }
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(value === "" ? null : value);
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>

          {/* TikTok Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons>
                <BookType className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">TikTok Settings</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="space-y-2">
                <Label htmlFor="tiktok_url">TikTok URL</Label>
                <Controller
                  name="tiktok_url"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="tiktok_url"
                      placeholder="https://tiktok.com/@yourpage"
                      value={
                        field.value === null || field.value === undefined
                          ? ""
                          : field.value
                      }
                      //   onChange={(e) => {
                      //     const value = e.target.value;
                      //     field.onChange(value === "" ? null : Number(value));
                      //   }}
                    />
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between space-y-2">
                  <Label htmlFor="follow_tiktok_android">Android</Label>
                  <Controller
                    name="follow_tiktok_android"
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
                  <Label htmlFor="follow_tiktok_ios">iOS</Label>
                  <Controller
                    name="follow_tiktok_ios"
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
                <Label htmlFor="follow_tiktok_coins">Reward Coins</Label>
                <Controller
                  name="follow_tiktok_coins"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="follow_tiktok_coins"
                      type="number"
                      placeholder="0"
                      value={
                        field.value === null || field.value === undefined
                          ? ""
                          : field.value
                      }
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(value === "" ? null : Number(value));
                      }}
                    ></Input>
                  )}
                />
              </div>
            </div>
          </div>

          {/* YouTube Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons variant="pink" className="w-10 h-10">
                <Youtube className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">YouTube Settings</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="space-y-2">
                <Label htmlFor="youtube_url">YouTube URL</Label>
                <Controller
                  name="youtube_url"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="youtube_url"
                      placeholder="https://youtube.com/yourchannel"
                      value={
                        field.value === null || field.value === undefined
                          ? ""
                          : field.value
                      }
                      //   onChange={(e) => {
                      //     const value = e.target.value;
                      //     field.onChange(value === "" ? null : Number(value));
                      //   }}
                    />
                  )}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between space-y-2">
                  <Label htmlFor="follow_youtube_android">Android</Label>
                  <Controller
                    name="follow_youtube_android"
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
                  <Label htmlFor="follow_youtube_ios">iOS</Label>
                  <Controller
                    name="follow_youtube_ios"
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
                <Label htmlFor="follow_youtube_coins">Reward Coins</Label>
                <Controller
                  name="follow_youtube_coins"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="follow_youtube_coins"
                      type="number"
                      min={0}
                      placeholder="0"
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
