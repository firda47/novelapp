"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { toast } from "sonner";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  Form,
  FormMessage,
} from "@/components/ui/form";
import Input from "../../form/input/InputField";
import { Button } from "@/components/ui/button";
import { Session } from "next-auth";
import { ProfileImageUploader } from "./ProfileImageUploader";
import { useCallback, useMemo, useState, useTransition } from "react";
import { UpdateUserRequestSchema } from "@/src/lib/validations/user-validation";

type ProfileFormValues = z.infer<typeof UpdateUserRequestSchema>;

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
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { verifyOTP } from "@/src/lib/services/server/auth-service";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { UpdateUserRequest } from "@/src/lib/dtos/user-dto";
import { updateUser } from "@/src/lib/services/server/user-service";
import Badge from "../../ui/badge/Badge";
import { updateUserAction } from "@/src/lib/action/user-action";
import { useClientSession } from "@/src/context/SessionContext";
import { signOut } from "next-auth/react";

interface ProfileFormProps {
  session: Session;
  profile: UserDynamicResponse;
  supabaseMode: boolean;
}

export function ProfileForm({
  session: initialSession,
  profile,
  supabaseMode,
}: ProfileFormProps) {
  const { updateSession } = useClientSession();
  // const { update } = useSession();
  const [isPending, startTransition] = useTransition();
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false);
  const [isEmailAlertOpen, setIsEmailAlertOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const isUserOrCreator =
    initialSession?.user?.role === "user" ||
    initialSession?.user?.role === "creator";
  // Memoize initial values
  const initialValues = useMemo<ProfileFormValues>(
    () => ({
      email: profile?.email,
      display_name: profile?.display_name ?? "",
      photo_url: profile?.photo_url ?? undefined,
      role: undefined,
      old_password: undefined,
      new_password: undefined,
    }),
    [profile]
  );

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(UpdateUserRequestSchema),
    defaultValues: initialValues,
    mode: "onSubmit",
  });

  // Memoize getChangedFields
  const getChangedFields = useCallback(
    (data: ProfileFormValues): UpdateUserRequest => {
      const changed: UpdateUserRequest = {};
      if (
        data.display_name !== initialValues.display_name &&
        data.display_name
      ) {
        changed.display_name = data.display_name;
      }
      if (data.email !== initialValues.email && data.email) {
        changed.email = data.email;
      }
      if (data.photo_url !== initialValues.photo_url && data.photo_url) {
        changed.photo_url = data.photo_url;
      }

      if (data.role) {
        changed.role = data.role;
      }
      if (data.old_password) {
        changed.old_password = data.old_password;
      }
      if (data.new_password) {
        changed.new_password = data.new_password;
      }
      return changed;
    },
    [initialValues]
  );

  // Handle profile update
  const handleUpdateProfile = useCallback(
    async (data: UpdateUserRequest) => {
      if (!initialSession?.accessToken || !initialSession?.deviceID) {
        toast.error("Please log in");
        // console.error("Missing accessToken or deviceID", {
        //   accessToken: initialSession?.accessToken,
        //   deviceID: initialSession?.deviceID,
        // });
        return;
      }

      if (Object.keys(data).length === 0) {
        toast.error("No changes to update");

        // console.log("DATA", data);
        return;
      }

      startTransition(async () => {
        try {
          const response = await updateUserAction(
            data,
            initialSession!,
            initialSession.deviceID!
          );
          // console.log("RESPONSE UPDATET USERS", response);
          startTransition(async () => {
            if (response.message && response.payload?.errors.length > 0) {
              if (
                response.message === "please verify new email with OTP" &&
                data.email
              ) {
                setPendingEmail(data.email);
                setIsEmailAlertOpen(true);
                setIsOtpDialogOpen(true);
              } else if (
                response.message ===
                  "you must validate your current OTP before requesting a new one" &&
                data.email
              ) {
                setPendingEmail(data.email);
                setIsOtpDialogOpen(true);
              } else {
                toast.error(response.message, {
                  description: response.payload.errors
                    ?.map((d) => `${d.field}: ${d.message}`)
                    .join(", "),
                });
              }
            } else if (response.payload.data) {
              toast.success("Profile updated successfully");
              toast.success("Let's Relogin to try it works");

              // Update session
              try {
                await updateSession({
                  email: response?.payload?.data?.email,
                  display_name: response?.payload?.data?.display_name,
                  photo_url: response?.payload?.data?.photo_url,
                });

                await signOut({ redirect: true, callbackUrl: "/signin" });
                // // Reset form
                // form.reset({
                //   ...initialValues,
                //   email: response.payload.data.email,
                //   display_name: response.payload.data.display_name,
                //   photo_url: response.payload.data.photo_url,
                // });
              } catch (updateError) {
                // console.error("Failed to update session:", updateError);
                toast.error("Profile updated, but session refresh failed");
              }
            } else {
              toast.error("Unexpected response format");
              console.error("Unexpected response:", response);
            }
          });
        } catch (error) {
          console.error("Update profile error:", error);
          toast.error("Failed to update profile");
        }
      });
    },
    [initialSession, updateSession, form, initialValues]
  );

  // Handle form submit
  const onSubmit = useCallback(
    async (data: ProfileFormValues) => {
      const changedFields = getChangedFields(data);

      if (Object.keys(changedFields).length === 0) {
        return;
      }
      if (
        !supabaseMode &&
        changedFields.email &&
        changedFields.email !== initialValues.email &&
        !confirmDialog
      ) {
        setIsEmailAlertOpen(true);
        return;
      }
      await handleUpdateProfile(changedFields);
    },
    [getChangedFields, handleUpdateProfile, isEmailAlertOpen, initialValues]
  );

  const handleImageUploaded = useCallback(
    async (url: string) => {
      // console.log("HANDLE IMAGE UPLOAD CALLED");
      if (url === initialValues.photo_url) {
        // console.log("Same image, no update required.");
        return;
      }
      form.setValue("photo_url", url, { shouldValidate: true });
      const changedFields = getChangedFields({
        ...form.getValues(),
        photo_url: url,
      });

      if (Object.keys(changedFields).length === 0) {
        // console.log("No image changes to update", "URL", url);
        return;
      }
      // console.log("URL;", url, "Change Fields", changedFields);
      await handleUpdateProfile(changedFields);
    },
    [form, getChangedFields, handleUpdateProfile]
  );

  // Handle OTP verification
  const onVerifyOTP = useCallback(async () => {
    if (otp.length !== 6) {
      setOtpError("OTP must be 6 digits");
      return;
    }

    if (!initialSession?.accessToken || !pendingEmail) {
      setOtpError("Authentication required");
      return;
    }

    startTransition(async () => {
      try {
        const response = await verifyOTP({
          email: pendingEmail,
          otp_type: "change_email",
          otp_code: otp,
        });

        if (response.status_code !== 200) {
          switch (response.message?.toLowerCase()) {
            case "user_id not found":
              setOtpError("No account found with this email.");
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
            case "account already active":
              setOtpError("Account is already active.");
              break;
            case "otp already verified":
              setOtpError("This OTP has been used.");
              break;
            case "security data not found":
              setOtpError("Security verification failed.");
              break;
            case "failed to verify otp":
              setOtpError("Verification failed.");
              break;
            default:
              setOtpError(response.message || "An error occurred.");
          }
          return;
        }

        // Retry update email
        await handleUpdateProfile({ email: pendingEmail });
        setIsOtpDialogOpen(false);
        setOtp("");
        setOtpError("");
        setPendingEmail(null);
        toast.success("Email updated successfully");
      } catch (error) {
        // console.error("OTP verification error:", error);
        setOtpError("Failed to verify OTP");
      }
    });
  }, [otp, pendingEmail, initialSession, handleUpdateProfile]);

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit, (errors) => {
            // console.log("Validation errors:", errors);
          })}
          className="space-y-8"
        >
          <div className="flex flex-col items-center gap-6">
            <FormField
              control={form.control}
              name="photo_url"
              render={({ field }) => (
                <FormItem className="flex flex-col items-center">
                  <FormLabel>Profile Photo</FormLabel>
                  <ProfileImageUploader
                    url={field.value || null}
                    supabasemode={supabaseMode}
                    onImageUploaded={handleImageUploaded}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="display_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your username" {...field} />
                </FormControl>
                <FormDescription>
                  This is your public display name (2-20 characters).
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {!supabaseMode && (
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your email" {...field} />
                  </FormControl>
                  <FormDescription>
                    Changing your email requires OTP verification.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          {isUserOrCreator && (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Role</FormLabel>
                <FormDescription>
                  Currently you are in {initialSession.user.role}, you have an
                  Previlages in our apps
                </FormDescription>
              </div>
              <Badge color="dark">{initialSession.user.role}</Badge>
            </FormItem>
          )}
          <Button type="submit" disabled={isPending}>
            {isPending ? "Updating..." : "Update Profile"}
          </Button>
        </form>
      </Form>

      <AlertDialog open={isEmailAlertOpen} onOpenChange={setIsEmailAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Verify Email Change</AlertDialogTitle>
            <AlertDialogDescription>
              An OTP was sent to {pendingEmail || "your new email"}. Please
              check your email to verify this change.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setIsEmailAlertOpen(false);
                setConfirmDialog(true);
              }}
            >
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <Dialog open={isOtpDialogOpen} onOpenChange={setIsOtpDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Verify OTP</DialogTitle>
            <DialogDescription>
              Enter the 6-digit OTP sent to {pendingEmail || "your new email"}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex justify-center">
              <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
            {otpError && (
              <p className="text-red-500 text-sm text-center">{otpError}</p>
            )}
          </div>
          <DialogFooter>
            <Button onClick={onVerifyOTP} disabled={isPending}>
              {isPending ? "Verifying..." : "Verify OTP"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
