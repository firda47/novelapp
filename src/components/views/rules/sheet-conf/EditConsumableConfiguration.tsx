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
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Package,
  PackagePlus,
  Gift,
  Percent,
  Star,
  User,
  Coins,
  Settings,
  Loader2,
  Save,
  FileText,
  NotebookTabs,
  AlignLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { UpdatePaymentConsumableConfigRequest } from "@/src/lib/dtos/app-mobile-config-dto";
import { UpdatePaymentConsumableConfigRequestSchema } from "@/src/lib/validations/app-mobile-config-validation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface PaymentConsumableConfigSheetProps {
  config: UpdatePaymentConsumableConfigRequest;
  onUpdate?: (data: UpdatePaymentConsumableConfigRequest) => Promise<void>;
  children?: React.ReactNode;
}

export const PaymentConsumableConfigSheet = ({
  config,
  onUpdate,
  children,
}: PaymentConsumableConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdatePaymentConsumableConfigRequest>({
    resolver: zodResolver(UpdatePaymentConsumableConfigRequestSchema),
    defaultValues: config,
  });

  const onSubmit = async (data: UpdatePaymentConsumableConfigRequest) => {
    try {
      toast.loading("Updating consumable configuration...");
      await onUpdate?.(data);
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

  const renderPackageFields = (
    prefix: string,
    icon: React.ReactNode,
    isSpecial = false
  ) => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor={`${prefix}_coin`}>Base Coins</Label>
          <Controller
            name={
              `${prefix}_coin` as keyof UpdatePaymentConsumableConfigRequest
            }
            control={control}
            render={({ field }) => (
              <div className="flex gap-2 items-center">
                <div className="p-2 rounded-lg bg-gray-100">
                  <Coins className="h-4 w-4" />
                </div>
                <Input
                  {...field}
                  id={`${prefix}_coin`}
                  type="number"
                  min={0}
                  placeholder="0"
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value === "" ? undefined : Number(value));
                  }}
                />
              </div>
            )}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`${prefix}_bonus_coin`}>Bonus Coins</Label>
          <Controller
            name={
              `${prefix}_bonus_coin` as keyof UpdatePaymentConsumableConfigRequest
            }
            control={control}
            render={({ field }) => (
              <div className="flex gap-2 items-center">
                <div className="p-2 rounded-lg bg-green-100 text-green-600">
                  <Gift className="h-4 w-4" />
                </div>
                <Input
                  {...field}
                  id={`${prefix}_bonus_coin`}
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
          <Label htmlFor={`${prefix}_percentage_coin`}>Percentage</Label>
          <Controller
            name={
              `${prefix}_percentage_coin` as keyof UpdatePaymentConsumableConfigRequest
            }
            control={control}
            render={({ field }) => (
              <div className="flex gap-2 items-center">
                <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                  <Percent className="h-4 w-4" />
                </div>
                <Input
                  {...field}
                  id={`${prefix}_percentage_coin`}
                  type="number"
                  min={0}
                  placeholder="0"
                  //   rightIcon="%"
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value === "" ? undefined : Number(value));
                  }}
                />
              </div>
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${prefix}_label_en`}>English Label</Label>
          <Controller
            name={
              `${prefix}_label_en` as keyof UpdatePaymentConsumableConfigRequest
            }
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id={`${prefix}_label_en`}
                placeholder="English label"
              />
            )}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`${prefix}_label_id`}>Indonesian Label</Label>
          <Controller
            name={
              `${prefix}_label_id` as keyof UpdatePaymentConsumableConfigRequest
            }
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id={`${prefix}_label_id`}
                placeholder="Indonesian label"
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
            Configure Packages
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
              <Package className="h-5 w-5" />
            </div>
            Consumable Packages Configuration
          </SheetTitle>
        </SheetHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 py-6 px-4"
        >
          <Tabs defaultValue="regular" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="regular">Regular</TabsTrigger>
              <TabsTrigger value="special">Special</TabsTrigger>
              <TabsTrigger value="labels">Labels</TabsTrigger>
            </TabsList>

            <TabsContent value="regular" className="space-y-6">
              <div>
                <h3 className="font-medium flex items-center gap-2 mb-4">
                  <Package className="h-4 w-4" />
                  Standard Packages
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3">
                      Small Package
                    </h4>
                    {renderPackageFields("coin_small", <Package />)}
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3">
                      Medium Package
                    </h4>
                    {renderPackageFields("coin_medium", <Package />)}
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3">
                      Large Package
                    </h4>
                    {renderPackageFields("coin_large", <Package />)}
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3">
                      XL Package
                    </h4>
                    {renderPackageFields("coin_xl", <PackagePlus />)}
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3">
                      Mega Package
                    </h4>
                    {renderPackageFields("coin_mega", <PackagePlus />)}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="special" className="space-y-6">
              <div>
                <h3 className="font-medium flex items-center gap-2 mb-4">
                  <Star className="h-4 w-4" />
                  Special Packages
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3">
                      Legend Package
                    </h4>
                    {renderPackageFields("coin_legend", <Star />, true)}
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-3">
                      Beginner Package
                    </h4>
                    {renderPackageFields("coin_beginner", <User />, true)}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="labels">
              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 mb-4">
                  <AlignLeft className="h-4 w-4" />
                  Package Labels
                </h3>
                <div className="grid grid-cols-1 gap-6">
                  {[
                    { id: "small", name: "Small Package" },
                    { id: "medium", name: "Medium Package" },
                    { id: "large", name: "Large Package" },
                    { id: "xl", name: "XL Package" },
                    { id: "mega", name: "Mega Package" },
                    { id: "legend", name: "Legend Package" },
                    { id: "beginner", name: "Beginner Package" },
                  ].map(({ id, name }) => (
                    <div key={id} className="space-y-4">
                      <h4 className="text-sm font-medium">{name}</h4>
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`label_en_coin_${id}`}>
                            English Label
                          </Label>
                          <Controller
                            name={
                              `label_en_coin_${id}` as keyof UpdatePaymentConsumableConfigRequest
                            }
                            control={control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                id={`label_en_coin_${id}`}
                                placeholder={`${name} (EN)`}
                              />
                            )}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`label_id_coin_${id}`}>
                            Indonesian Label
                          </Label>
                          <Controller
                            name={
                              `label_id_coin_${id}` as keyof UpdatePaymentConsumableConfigRequest
                            }
                            control={control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                id={`label_id_coin_${id}`}
                                placeholder={`${name} (ID)`}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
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
