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
import { Coins, Gem, Star, Settings, Loader2, Save, Gift } from "lucide-react";
import { UpdateGiftConfigRequest } from "@/src/lib/dtos/app-mobile-config-dto";
import { UpdateGiftConfigRequestSchema } from "@/src/lib/validations/app-mobile-config-validation";

interface GiftConfigSheetProps {
  config: UpdateGiftConfigRequest;
  onUpdate?: (data: UpdateGiftConfigRequest) => Promise<void>;
  children?: React.ReactNode;
}

export const GiftConfigSheet = ({
  config,
  onUpdate,
  children,
}: GiftConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdateGiftConfigRequest>({
    resolver: zodResolver(UpdateGiftConfigRequestSchema),
    defaultValues: config,
  });

  const onSubmit = async (data: UpdateGiftConfigRequest) => {
    try {
      toast.loading("Updating gift configuration...");
      await onUpdate?.(data);
      toast.dismiss();
      toast.success("Gift configuration updated successfully");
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
        {children || (
          <Button variant="outline" className="gap-2">
            <Settings className="h-4 w-4" />
            Configure Gifts
          </Button>
        )}
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:w-[500px] overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-yellow-100 text-yellow-600">
              <Gift className="h-5 w-5" />
            </div>
            Gift Configuration
          </SheetTitle>
        </SheetHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 py-6 px-4"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="coins">Coins</Label>
              <Controller
                name="coins"
                control={control}
                render={({ field }) => (
                  <div className="flex gap-2 items-center">
                    <div className="p-2 rounded-lg bg-yellow-100 text-yellow-600">
                      <Coins className="h-4 w-4" />
                    </div>
                    <Input
                      {...field}
                      id="coins"
                      type="number"
                      min={0}
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(
                          value === "" ? undefined : Number(value)
                        );
                      }}
                      placeholder="Coin amount"
                    />
                  </div>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="diamond">Diamonds</Label>
              <Controller
                name="diamond"
                control={control}
                render={({ field }) => (
                  <div className="flex gap-2 items-center">
                    <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                      <Gem className="h-4 w-4" />
                    </div>
                    <Input
                      {...field}
                      id="diamond"
                      type="number"
                      min={0}
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(
                          value === "" ? undefined : Number(value)
                        );
                      }}
                      placeholder="Diamond amount"
                    />
                  </div>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="star">Stars</Label>
              <Controller
                name="star"
                control={control}
                render={({ field }) => (
                  <div className="flex gap-2 items-center">
                    <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
                      <Star className="h-4 w-4" />
                    </div>
                    <Input
                      {...field}
                      id="star"
                      type="number"
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(
                          value === "" ? undefined : Number(value)
                        );
                      }}
                      min={0}
                      placeholder="Star amount"
                    />
                  </div>
                )}
              />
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
