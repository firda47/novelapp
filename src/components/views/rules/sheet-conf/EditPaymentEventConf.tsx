import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { z } from "zod";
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
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import {
  CalendarIcon,
  Coins,
  FileText,
  Loader2,
  Save,
  Settings,
} from "lucide-react";
import TextArea from "@/src/components/form/input/TextArea";
import { UpdatePaymentEventConfigRequest } from "@/src/lib/dtos/app-mobile-config-dto";
import { UpdatePaymentEventConfigRequestSchema } from "@/src/lib/validations/app-mobile-config-validation";
import ContainerIcons from "@/src/components/atoms/ContainerIcon";

interface PaymentEventConfigSheetProps {
  config: UpdatePaymentEventConfigRequest;
  onUpdate?: (data: UpdatePaymentEventConfigRequest) => Promise<void>;
}

export const PaymentEventConfigSheet = ({
  config,
  onUpdate,
}: PaymentEventConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdatePaymentEventConfigRequest>({
    resolver: zodResolver(UpdatePaymentEventConfigRequestSchema),
    defaultValues: {
      ...config,
    },
  });

  const onSubmit = async (data: UpdatePaymentEventConfigRequest) => {
    try {
      toast.loading("Updating event configuration...");
      await onUpdate?.(data);
      toast.dismiss();
      toast.success("Event configuration updated successfully");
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
          Configure Event
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:w-[580px] overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              <CalendarIcon className="h-5 w-5" />
            </div>
            Event Configuration
          </SheetTitle>
        </SheetHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 py-6">
          {/* Event Details */}
          <div className="space-y-4">
            <PaddingLeft>
              <h3 className="font-medium flex items-center gap-2">
                <ContainerIcons>
                  <CalendarIcon className="h-4 w-4" />
                </ContainerIcons>
                Event Details
              </h3>
            </PaddingLeft>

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
                        placeholder="Event name in English"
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
                        placeholder="Event name in Indonesian"
                      />
                    )}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Start Time</Label>
                  <Controller
                    name="start_time"
                    control={control}
                    render={({ field }) => (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value
                              ? new Date(field.value).toLocaleString()
                              : "Select start date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={
                              field.value ? new Date(field.value) : undefined
                            }
                            onSelect={(date) =>
                              field.onChange(date?.toISOString())
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label>End Time</Label>
                  <Controller
                    name="end_time"
                    control={control}
                    render={({ field }) => (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value
                              ? new Date(field.value).toLocaleString()
                              : "Select end date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={
                              field.value ? new Date(field.value) : undefined
                            }
                            onSelect={(date) =>
                              field.onChange(date?.toISOString())
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Coin Rewards */}
          <div className="space-y-4">
            <PaddingLeft>
              <h3 className="font-medium flex items-center gap-2">
                <ContainerIcons>
                  <Coins className="h-4 w-4" />
                </ContainerIcons>
                Coin Rewards
              </h3>
            </PaddingLeft>
            <div className="space-y-4 pl-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 items-center">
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
                        // rightIcon="%"
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Descriptions */}
          <div className="space-y-4">
            <PaddingLeft>
              <h3 className="font-medium flex items-center gap-2">
                <ContainerIcons>
                  <FileText className="h-4 w-4" />
                </ContainerIcons>
                Descriptions
              </h3>
            </PaddingLeft>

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
                      defaultValue={config.description_en}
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
                      defaultValue={config.description_id}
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

function PaddingLeft({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-3 pl-4">{children}</div>;
}
