import { Controller, UseFormReturn } from "react-hook-form";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Save, Loader2, UserCog } from "lucide-react";
import ContainerIcons from "@/src/components/atoms/ContainerIcon";
import { Col } from "@/src/components/atoms/Col";
import { UpdateUserRoleRequest } from "@/src/lib/dtos/user-dto";

type UpdateUserRoleSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  form: UseFormReturn<UpdateUserRoleRequest>;
  isPending: boolean;
  handleUpdateRole: () => void;
};

export default function UpdateUserRoleSheet({
  open,
  onOpenChange,
  form,
  isPending,
  handleUpdateRole,
}: UpdateUserRoleSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:w-[540px] overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ContainerIcons variant="blue">
              <UserCog className="h-5 w-5" />
            </ContainerIcons>
            Update User Roles
          </SheetTitle>
        </SheetHeader>
        <form onSubmit={handleUpdateRole} className="grid gap-6 py-6 px-4">
          <Col>
            <Label htmlFor="role">Role</Label>
            <Controller
              name="role"
              control={form.control}
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  disabled={isPending}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="creator">Creator</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {form.formState.errors.role && (
              <span className="text-red-500 text-sm">
                {form.formState.errors.role.message}
              </span>
            )}
          </Col>
          <SheetFooter className="mt-4">
            <Button
              type="submit"
              disabled={isPending}
              className="w-full sm:w-auto gap-2"
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {isPending ? "Updating..." : "Update Roles"}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
