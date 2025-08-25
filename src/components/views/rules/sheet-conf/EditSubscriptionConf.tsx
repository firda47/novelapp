import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  CalendarDays,
  Coins,
  Gift,
  Settings,
  Loader2,
  Save,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { UpdatePaymentSubscriptionConfigRequest } from "@/src/lib/dtos/app-mobile-config-dto";
import { UpdatePaymentSubscriptionConfigRequestSchema } from "@/src/lib/validations/app-mobile-config-validation";

interface PaymentSubscriptionConfigSheetProps {
  config: UpdatePaymentSubscriptionConfigRequest;
  onUpdate?: (data: UpdatePaymentSubscriptionConfigRequest) => Promise<void>;
  children?: React.ReactNode;
}

export const PaymentSubscriptionConfigSheet = ({
  config,
  onUpdate,
  children,
}: PaymentSubscriptionConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdatePaymentSubscriptionConfigRequest>({
    resolver: zodResolver(UpdatePaymentSubscriptionConfigRequestSchema),
    defaultValues: config,
  });

  const onSubmit = async (data: UpdatePaymentSubscriptionConfigRequest) => {
    try {
      toast.loading("Updating subscription configuration...");
      await onUpdate?.(data);
      toast.dismiss();
      toast.success("Subscription configuration updated successfully");
    } catch (error) {
      toast.dismiss();
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      toast.error("Failed to update configuration", {
        description: errorMessage,
      });
    }
  };

  const renderSubscriptionFields = (
    prefix: string,
    duration: string,
    icon: React.ReactNode
  ) => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${prefix}_package`}>Package Price</Label>
          <Controller
            name={
              `${prefix}_package` as keyof UpdatePaymentSubscriptionConfigRequest
            }
            control={control}
            render={({ field }) => (
              <div className="flex gap-2 items-center">
                <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                  <Coins className="h-4 w-4" />
                </div>
                <Input
                  {...field}
                  id={`${prefix}_package`}
                  type="number"
                  min={0}
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value === "" ? undefined : Number(value));
                  }}
                  placeholder="0"
                />
              </div>
            )}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`check_in_${prefix}_package`}>Daily Reward</Label>
          <Controller
            name={
              `check_in_${prefix}_package` as keyof UpdatePaymentSubscriptionConfigRequest
            }
            control={control}
            render={({ field }) => (
              <div className="flex gap-2 items-center">
                <div className="p-2 rounded-lg bg-green-100 text-green-600">
                  <Gift className="h-4 w-4" />
                </div>
                <Input
                  {...field}
                  id={`check_in_${prefix}_package`}
                  type="number"
                  min={0}
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value === "" ? undefined : Number(value));
                  }}
                  placeholder="0"
                />
              </div>
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`total_check_in_${prefix}_package`}>
            Total Check-in Days
          </Label>
          <Controller
            name={
              `total_check_in_${prefix}_package` as keyof UpdatePaymentSubscriptionConfigRequest
            }
            control={control}
            render={({ field }) => (
              <div className="flex gap-2 items-center">
                <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
                  <CalendarDays className="h-4 w-4" />
                </div>
                <Input
                  {...field}
                  id={`total_check_in_${prefix}_package`}
                  type="number"
                  min={0}
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value === "" ? undefined : Number(value));
                  }}
                  placeholder={`Total ${duration} days`}
                />
              </div>
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`label_en_${prefix}_package`}>English Label</Label>
          <Controller
            name={
              `label_en_${prefix}_package` as keyof UpdatePaymentSubscriptionConfigRequest
            }
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id={`label_en_${prefix}_package`}
                placeholder={`${duration} package (EN)`}
              />
            )}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`label_id_${prefix}_package`}>Indonesian Label</Label>
          <Controller
            name={
              `label_id_${prefix}_package` as keyof UpdatePaymentSubscriptionConfigRequest
            }
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id={`label_id_${prefix}_package`}
                placeholder={`${duration} package (ID)`}
              />
            )}
          />
        </div>
      </div>
    </div>
  );

  return (
    <Sheet>
      <SheetTrigger asChild>
        {children || (
          <Button variant="outline" className="gap-2">
            <Settings className="h-4 w-4" />
            Configure Subscriptions
          </Button>
        )}
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:w-[600px] overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              <Calendar className="h-5 w-5" />
            </div>
            Subscription Packages Configuration
          </SheetTitle>
        </SheetHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 py-6 px-4"
        >
          <Tabs defaultValue="weekly" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="yearly">Yearly</TabsTrigger>
            </TabsList>

            <TabsContent value="weekly" className="space-y-6">
              <div>
                <h3 className="font-medium flex items-center gap-2 mb-4">
                  <Clock className="h-4 w-4" />
                  Weekly Subscription
                </h3>
                {renderSubscriptionFields("weekly", "Weekly", <Clock />)}
              </div>
            </TabsContent>

            <TabsContent value="monthly" className="space-y-6">
              <div>
                <h3 className="font-medium flex items-center gap-2 mb-4">
                  <CalendarDays className="h-4 w-4" />
                  Monthly Subscription
                </h3>
                {renderSubscriptionFields(
                  "monthly",
                  "Monthly",
                  <CalendarDays />
                )}
              </div>
            </TabsContent>

            <TabsContent value="yearly" className="space-y-6">
              <div>
                <h3 className="font-medium flex items-center gap-2 mb-4">
                  <Calendar className="h-4 w-4" />
                  Yearly Subscription
                </h3>
                {renderSubscriptionFields("yearly", "Yearly", <Calendar />)}
              </div>
            </TabsContent>
          </Tabs>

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
