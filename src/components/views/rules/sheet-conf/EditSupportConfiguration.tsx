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
import { Shield, FileText, Mail, Settings, Loader2, Save } from "lucide-react";
import { cn } from "@/lib/utils";
import { UpdateSupportConfigRequest } from "@/src/lib/dtos/app-mobile-config-dto";
import { UpdateSupportConfigRequestSchema } from "@/src/lib/validations/app-mobile-config-validation";
import TextArea from "@/src/components/form/input/TextArea";

interface SupportConfigSheetProps {
  config: UpdateSupportConfigRequest;
  onUpdate?: (data: UpdateSupportConfigRequest) => Promise<void>;
  children?: React.ReactNode;
}

export const SupportConfigSheet = ({
  config,
  onUpdate,
  children,
}: SupportConfigSheetProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<UpdateSupportConfigRequest>({
    resolver: zodResolver(UpdateSupportConfigRequestSchema),
    defaultValues: {
      ...config,
    },
  });

  const onSubmit = async (data: UpdateSupportConfigRequest) => {
    try {
      toast.loading("Updating support configuration...");
      await onUpdate?.(data);
      toast.dismiss();
      toast.success("Support configuration updated successfully");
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
            Configure Support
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
              <Shield className="h-5 w-5" />
            </div>
            Support Configuration
          </SheetTitle>
        </SheetHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 py-6 px-4"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="privacy_policy">Privacy Policy</Label>
              <Controller
                name="privacy_policy"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2 items-center">
                      <div className="p-2 rounded-lg bg-gray-100">
                        <Shield className="h-4 w-4" />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        URL or content
                      </span>
                    </div>
                    <TextArea
                      {...field}
                      id="privacy_policy"
                      defaultValue={config.privacy_policy}
                      placeholder="Privacy policy content or URL"
                      rows={5}
                    />
                  </div>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="terms_and_condition">Terms & Conditions</Label>
              <Controller
                name="terms_and_condition"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2 items-center">
                      <div className="p-2 rounded-lg bg-gray-100">
                        <FileText className="h-4 w-4" />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        URL or content
                      </span>
                    </div>
                    <TextArea
                      {...field}
                      id="terms_and_condition"
                      defaultValue={config.terms_and_condition}
                      placeholder="Terms and conditions content or URL"
                      rows={5}
                    />
                  </div>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email_support">Support Email</Label>
              <Controller
                name="email_support"
                control={control}
                render={({ field }) => (
                  <div className="flex gap-2 items-center">
                    <div className="p-2 rounded-lg bg-gray-100">
                      <Mail className="h-4 w-4" />
                    </div>
                    <Input
                      {...field}
                      id="email_support"
                      type="email"
                      placeholder="support@example.com"
                    />
                  </div>
                )}
              />
              {errors.email_support && (
                <p className="text-sm text-red-500">
                  {errors.email_support.message}
                </p>
              )}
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
