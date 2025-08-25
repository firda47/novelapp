import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import {
  Clock,
  Coins,
  Gift,
  Percent,
  Settings,
  Save,
  Loader2,
  CalendarIcon,
  AlignLeft,
  FileText,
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
import ContainerIcons from "@/src/components/atoms/ContainerIcon";
import Switch from "@/src/components/form/switch/Switch";
import {
  UpdatePaymentCountdownConfigRequest,
  UpdatePaymentCountdownConfigRequestSchema,
} from "@/src/lib/validations/app-mobile-config-validation";
import TextArea from "@/src/components/form/input/TextArea";

interface PaymentCountdownConfigSheetProps {
  config: UpdatePaymentCountdownConfigRequest;
  onUpdate?: (data: UpdatePaymentCountdownConfigRequest) => Promise<void>;
}

export const PaymentCountdownConfigSheet = ({
  config,
  onUpdate,
}: PaymentCountdownConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdatePaymentCountdownConfigRequest>({
    resolver: zodResolver(UpdatePaymentCountdownConfigRequestSchema),
    defaultValues: {
      ...config,
    },
  });

  const onSubmit = async (data: UpdatePaymentCountdownConfigRequest) => {
    try {
      toast.loading("Updating countdown configuration...");
      await onUpdate?.(data);
      toast.dismiss();
      toast.success("Countdown configuration updated successfully");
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
          Configure Countdown
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:w-[580px] overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              <Clock className="h-5 w-5" />
            </div>
            Payment Countdown Configuration
          </SheetTitle>
        </SheetHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 py-6">
          {/* Basic Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons variant="blue">
                <Clock className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Basic Settings</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="flex items-center justify-between">
                <Label htmlFor="is_enable">Enable Countdown</Label>
                <Controller
                  name="is_enable"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      defaultChecked={field.value ?? false}
                      onChange={field.onChange}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Controller
                  name="duration"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="duration"
                      type="number"
                      min={0}
                      placeholder="30"
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(
                          value === "" ? undefined : Number(value)
                        );
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>

          {/* Coin Rewards */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons variant="yellow">
                <Coins className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Coin Rewards</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="coin">Base Coins</Label>
                  <Controller
                    name="coin"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="coin"
                        type="number"
                        min={0}
                        placeholder="0"
                        onChange={(e) => {
                          const value = e.target.value;
                          field.onChange(
                            value === "" ? undefined : Number(value)
                          );
                        }}
                      />
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bonus_coin">Bonus Coins</Label>
                  <Controller
                    name="bonus_coin"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="bonus_coin"
                        type="number"
                        min={0}
                        placeholder="0"
                        onChange={(e) => {
                          const value = e.target.value;
                          field.onChange(
                            value === "" ? undefined : Number(value)
                          );
                        }}
                      />
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="percentage_coin">Percentage Bonus</Label>
                  <Controller
                    name="percentage_coin"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="percentage_coin"
                        type="number"
                        min={0}
                        placeholder="0"
                        onChange={(e) => {
                          const value = e.target.value;
                          field.onChange(
                            value === "" ? undefined : Number(value)
                          );
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons>
                <FileText className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Labels</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="label_en">English Label</Label>
                  <Controller
                    name="label_en"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="label_en"
                        placeholder="Countdown in English"
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value || null)}
                      />
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="label_id">Indonesian Label</Label>
                  <Controller
                    name="label_id"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="label_id"
                        placeholder="Countdown in Indonesian"
                        value={field.value || ""}
                        onChange={(e) => field.onChange(e.target.value || null)}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Descriptions */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 pl-4">
              <ContainerIcons>
                <AlignLeft className="h-4 w-4" />
              </ContainerIcons>
              <h3 className="font-medium">Descriptions</h3>
            </div>

            <div className="space-y-4 pl-6">
              <div className="space-y-2">
                <Label htmlFor="description_en">English Description</Label>
                <Controller
                  name="description_en"
                  control={control}
                  render={({ field }) => (
                    <TextArea
                      {...field}
                      id="description_en"
                      placeholder="English description"
                      rows={3}
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e || null)}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description_id">Indonesian Description</Label>
                <Controller
                  name="description_id"
                  control={control}
                  render={({ field }) => (
                    <TextArea
                      {...field}
                      id="description_id"
                      placeholder="Indonesian description"
                      rows={3}
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e || null)}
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
