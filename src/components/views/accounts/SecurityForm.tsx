"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { toast } from "sonner";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  Form,
  FormMessage,
} from "@/components/ui/form";
import Input from "../../form/input/InputField";
import { Button } from "@/components/ui/button";
import {
  CardHeader,
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { signOut } from "next-auth/react";
import { Fragment, useCallback, useMemo, useState, useTransition } from "react";
import { AlertCircle, EyeIcon, Key, Loader2, Lock } from "lucide-react";
import { EyeCloseIcon } from "@/src/icons";
import { Session } from "next-auth";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  deleteAccount,
  requestDeleteAccount,
  verifyDeleteAccount,
} from "@/src/lib/services/server/auth-service";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { updateUserAction } from "@/src/lib/action/user-action";

const SecuritysFormSchema = z.object({
  old_password: z
    .string()
    .min(6, { message: "Current password must be at least 6 characters." }),
  new_password: z
    .string()
    .min(6, { message: "New password must be at least 6 characters." })
    .regex(/[A-Z]/, {
      message: "New password must contain at least one uppercase letter.",
    })
    .regex(/[0-9]/, {
      message: "New password must contain at least one number.",
    }),
});

type SecuritysFormValues = z.infer<typeof SecuritysFormSchema>;

// This can come from your database or API.
const defaultValues: Partial<SecuritysFormValues> = {
  old_password: "",
  new_password: "",
};
export function SecuritysForm({
  session,
  supabasemode,
}: {
  session: Session;
  supabasemode: boolean;
}) {
  const form = useForm<SecuritysFormValues>({
    resolver: zodResolver(SecuritysFormSchema),
    defaultValues,
    mode: "onChange",
  });
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");

  const setPreview = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, [setShowPassword]);
  const onSubmit = useCallback(
    async (data: SecuritysFormValues) => {
      if (!session?.accessToken || !session?.deviceID) {
        toast.error("Please log in");

        return;
      }

      startTransition(async () => {
        try {
          const response = await updateUserAction(
            {
              old_password: data.old_password,
              new_password: data.new_password,
            },
            session!,
            session.deviceID!
          );

          if (response.message && response.payload?.errors.length > 0) {
            toast.error(
              response.payload?.errors[0].message ??
                "Failed to  Updated your password"
            );
          } else if (response.payload?.data) {
            toast.success("Password updated successfully");
            // Reset form
            form.reset(defaultValues);
            // Sign out
            try {
              await signOut({ redirect: true, callbackUrl: "/signin" });
              toast.success("Let's Relogin to try it works");
            } catch (error) {
              console.error("Sign out error:", error);
              toast.error(
                "Password updated, but failed to log out. Please log out manually."
              );
            }
          } else {
            toast.error("Unexpected response format");
            console.error("Unexpected response:", response);
          }
        } catch (error) {
          console.error("Update password error:", error);
          toast.error("Failed to update password");
        }
      });
    },
    [session, form]
  );
  const previewPass = useMemo(() => {
    return showPassword ? "text" : "password";
  }, [showPassword]);
  const onRequestDelete = useCallback(() => {
    if (!session?.accessToken) {
      toast.error("Please log in");
      return;
    }

    startTransition(async () => {
      try {
        const response = await requestDeleteAccount(session.accessToken!);
        if (response.status === "error") {
          toast.error(response.message, {
            description: response.payload?.errors
              ?.map((d) => `${d.field}: ${d.message}`)
              .join(", "),
          });
        } else {
          toast.success("OTP sent to your email");
          setIsOtpDialogOpen(true);
        }
      } catch (error) {
        console.error("Request delete account error:", error);
        toast.error("Failed to request account deletion");
      }
    });
  }, [session]);

  const onVerifyDelete = useCallback(async () => {
    if (otp.length !== 6) {
      setOtpError("OTP must be 6 digits");
      return;
    }

    if (!session?.accessToken) {
      setOtpError("Authentication required");
      return;
    }

    startTransition(async () => {
      try {
        const response = await verifyDeleteAccount(
          { otp_code: otp },
          session.accessToken!
        );
        if (
          response.status === "error" &&
          response.message?.toLowerCase() !== "OTP already verified"
        ) {
          switch (response.message?.toLowerCase()) {
            case "user not found":
              setOtpError("No account found.");
              break;
            case "invalid otp":
              setOtpError("Incorrect OTP.");
              break;
            case "otp expired":
              setOtpError("OTP has expired.");
              break;
            case "otp type mismatch":
              setOtpError("Invalid OTP type.");
              break;

              break;
            case "account already deleted":
              setOtpError("Account already deleted.");
              break;
            default:
              setOtpError(response.message || "Verification failed.");
          }
          return;
        }

        // Proceed to delete account
        try {
          const deleteResponse = await deleteAccount(session.accessToken!);
          if (deleteResponse.status === "error") {
            toast.error(deleteResponse.message);
          } else {
            toast.success("Account deleted successfully");
            setIsOtpDialogOpen(false);
            setOtp("");
            setOtpError("");
            await signOut({ redirect: true, callbackUrl: "/signin" });
          }
        } catch (error) {
          console.error("Delete account error:", error);
          toast.error("Failed to delete account");
        }
      } catch (error) {
        console.error("Verify OTP error:", error);
        setOtpError("Failed to verify OTP");
      }
    });
  }, [otp, session]);

  return (
    <>
      <div className="max-w-md">
        <Card className="border-none shadow-none bg-transparent">
          <CardHeader className="p-0">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold">
                  Password
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-gray-400">
                  Change your password here. After saving, you'll be logged out.
                </CardDescription>
              </div>
              <Button
                type="button"
                onClick={setPreview}
                variant="ghost"
                size="icon"
                className="rounded-full text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                {showPassword ? (
                  <EyeIcon className="h-5 w-5" />
                ) : (
                  <EyeCloseIcon className="h-5 w-5" />
                )}
                <span className="sr-only">Toggle password visibility</span>
              </Button>
            </div>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="old_password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">
                      Current Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={previewPass}
                          placeholder="Enter current password"
                          className="pr-10"
                          {...field}
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                          <Lock className="h-4 w-4" />
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="new_password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">
                      New Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={previewPass}
                          placeholder="Enter new password"
                          className="pr-10"
                          {...field}
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                          <Key className="h-4 w-4" />
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Password"
                )}
              </Button>
            </form>
          </Form>
        </Card>

        {!supabasemode && (
          <Fragment>
            <Card className="border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-900/10 rounded-xl">
              <CardHeader className="p-6">
                <CardTitle className="text-lg font-semibold text-red-600 dark:text-red-400">
                  Delete Account
                </CardTitle>
                <CardDescription className="text-sm text-red-500 dark:text-red-400">
                  Permanently delete your account and data. This action cannot
                  be undone.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <AlertDialog
                  open={isDeleteDialogOpen}
                  onOpenChange={setIsDeleteDialogOpen}
                >
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="destructive"
                      disabled={isPending}
                      className="w-full bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 shadow-md"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Delete Account"
                      )}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="max-w-md rounded-xl">
                    <AlertDialogHeader>
                      <div className="flex items-center gap-3">
                        <AlertCircle className="h-6 w-6 text-red-500" />
                        <AlertDialogTitle className="text-lg font-semibold">
                          Are you absolutely sure?
                        </AlertDialogTitle>
                      </div>
                      <AlertDialogDescription className="text-sm text-gray-600 dark:text-gray-400 pt-2">
                        This will permanently delete your account and remove
                        your data from our servers. An OTP will be sent to your
                        email for verification.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={onRequestDelete}
                        disabled={isPending}
                        className="bg-red-600 hover:bg-red-700 focus:ring-red-500 dark:bg-red-700 dark:hover:bg-red-800"
                      >
                        {isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Requesting...
                          </>
                        ) : (
                          "Continue"
                        )}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>

            {/* OTP Dialog */}
            <Dialog open={isOtpDialogOpen} onOpenChange={setIsOtpDialogOpen}>
              <DialogContent className="max-w-sm rounded-xl">
                <DialogHeader>
                  <DialogTitle className="text-lg font-semibold">
                    Verify OTP
                  </DialogTitle>
                  <DialogDescription className="text-sm text-gray-600 dark:text-gray-400">
                    Enter the 6-digit OTP sent to{" "}
                    <span className="font-medium text-gray-900 dark:text-white">
                      {session?.user?.email || "your email"}
                    </span>
                    .
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="flex justify-center">
                    <InputOTP
                      maxLength={6}
                      value={otp}
                      onChange={setOtp}
                      className="gap-2"
                      containerClassName="gap-1"
                    >
                      <InputOTPGroup className="gap-1">
                        {[...Array(6)].map((_, i) => (
                          <InputOTPSlot
                            key={i}
                            index={i}
                            className="h-12 w-12 border-2 text-lg font-medium rounded-lg"
                          />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  {otpError && (
                    <p className="text-red-500 text-sm text-center">
                      {otpError}
                    </p>
                  )}
                </div>
                <DialogFooter>
                  <Button
                    onClick={onVerifyDelete}
                    disabled={isPending || otp.length !== 6}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      "Verify OTP"
                    )}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Fragment>
        )}
      </div>
    </>
  );
}
