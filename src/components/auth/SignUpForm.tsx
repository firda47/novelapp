"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import SeperatorText from "../atoms/SeperatorText";
import { toast } from "sonner";
import Checkbox from "../form/input/Checkbox";
import Link from "next/link";
import { ChevronLeftIcon, Send } from "lucide-react";
import LoadingIndicator from "../ui/loading/LoadingIndicator";
import { signUpServerAction } from "@/src/lib/action/auth-action";

// Define the form schema with Zod
const formSchema = z.object({
  firstName: z.string().min(2, {
    message: "First name must be at least 2 characters.",
  }),
  lastName: z.string().min(2, {
    message: "Last name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
  isChecked: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions.",
  }),
});

// Define form data type based on schema
type FormData = z.infer<typeof formSchema>;

export default function SignUpForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [lastTriedEmail, setLastTriedEmail] = useState("");

  // Initialize the form
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      isChecked: false,
    },
  });

  // Toggle password visibility
  const togglePassword = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  // Handle form submission
  const onSubmit = async (data: FormData) => {
    // Prevent submission if email matches last tried email
    if (data.email === lastTriedEmail) {
      form.setError("email", {
        type: "manual",
        message: "You have already attempted to sign up with this email.",
      });
      return;
    }

    try {
      const username = `${data.firstName} ${data.lastName}`;
      const response = await signUpServerAction({
        display_name: username,
        email: data.email,
        password: data.password,
      });
      // console.log("🚀 ~ onSubmit ~ response:", response);

      if (response.status_code !== 201) {
        if (
          response.payload.errors[0].message.toLowerCase().includes("email")
        ) {
          setLastTriedEmail(data.email);
          form.setError("email", {
            type: "manual",
            message: response.payload.errors[0].message,
          });
        } else {
          toast.error(response.payload.errors[0].message);
        }
        return;
      }
      toast("Success", {
        description: "Account created successfully!",
        action: {
          label: "Go to Signin",
          onClick: () => router.push("/signin"),
        },
      });
    } catch (error: any) {
      const errorMessage = error.message || "An unexpected error occurred";
      if (errorMessage.toLowerCase().includes("email")) {
        setLastTriedEmail(data.email);
        form.setError("email", {
          type: "manual",
          message: errorMessage,
        });
      } else {
        toast("Error", {
          description: errorMessage,
        });
      }
    }
  };

  return (
    <Layout>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your first name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your last name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                  />
                </FormControl>
                <FormDescription>
                  <button
                    type="button"
                    onClick={togglePassword}
                    className="text-sm text-gray-600 hover:text-gray-800"
                  >
                    {showPassword ? "Hide" : "Show"} password
                  </button>
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="isChecked"
            render={({ field }) => (
              <FormItem className="flex items-center gap-3">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onChange={field.onChange}
                    disabled={form.formState.isSubmitting}
                  />
                </FormControl>
                <FormLabel className="text-sm">
                  By creating an account, you agree to the Terms and Conditions,
                  and our Privacy Policy.
                </FormLabel>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="w-full bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300"
          >
            {form.formState.isSubmitting ? (
              <LoadingIndicator />
            ) : (
              <Send className="h-4 w-4" />
            )}

            {form.formState.isSubmitting ? "Signing Up..." : "Sign Up"}
          </Button>
        </form>
      </Form>
    </Layout>
  );
}

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-col flex-1 lg:w-1/2 w-full overflow-y-auto no-scrollbar">
    <HeaderPrevBack />
    <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
      <div>
        <Tagline />
        <div>
          <AlternativeSignUp />
          <SeperatorText text="or" />
          {children}
          <TaglineHaveAnAccount />
        </div>
      </div>
    </div>
  </div>
);

const GoogleIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M18.7511 10.1944C18.7511 9.47495 18.6915 8.94995 18.5626 8.40552H10.1797V11.6527H15.1003C15.0011 12.4597 14.4654 13.675 13.2749 14.4916L13.2582 14.6003L15.9087 16.6126L16.0924 16.6305C17.7788 15.1041 18.7511 12.8583 18.7511 10.1944Z"
      fill="#4285F4"
    />
    <path
      d="M10.1788 18.75C12.5895 18.75 14.6133 17.9722 16.0915 16.6305L13.274 14.4916C12.5201 15.0068 11.5081 15.3666 10.1788 15.3666C7.81773 15.3666 5.81379 13.8402 5.09944 11.7305L4.99473 11.7392L2.23868 13.8295L2.20264 13.9277C3.67087 16.786 6.68674 18.75 10.1788 18.75Z"
      fill="#34A853"
    />
    <path
      d="M5.10014 11.7305C4.91165 11.186 4.80257 10.6027 4.80257 9.99992C4.80257 9.3971 4.91165 8.81379 5.09022 8.26935L5.08523 8.1534L2.29464 6.02954L2.20333 6.0721C1.5982 7.25823 1.25098 8.5902 1.25098 9.99992C1.25098 11.4096 1.5982 12.7415 2.20333 13.9277L5.10014 11.7305Z"
      fill="#FBBC05"
    />
    <path
      d="M10.1789 4.63331C11.8554 4.63331 12.9864 5.34303 13.6312 5.93612L16.1511 3.525C14.6035 2.11528 12.5895 1.25 10.1789 1.25C6.68676 1.25 3.67088 3.21387 2.20264 6.07218L5.08953 8.26943C5.81381 6.15972 7.81776 4.63331 10.1789 4.63331Z"
      fill="#EB4335"
    />
  </svg>
);

const XIcon = () => (
  <svg
    width="21"
    className="fill-current"
    height="20"
    viewBox="0 0 21 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M15.6705 1.875H18.4272L12.4047 8.75833L19.4897 18.125H13.9422L9.59717 12.4442L4.62554 18.125H1.86721L8.30887 10.7625L1.51221 1.875H7.20054L11.128 7.0675L15.6705 1.875ZM14.703 16.475H16.2305L6.37054 3.43833H4.73137L14.703 16.475Z" />
  </svg>
);

const HeaderPrevBack = () => (
  <div className="w-full max-w-md sm:pt-10 mx-auto mb-5">
    <Link
      href="/"
      className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
    >
      <ChevronLeftIcon />
      Back to dashboard
    </Link>
  </div>
);

const Tagline = () => (
  <div className="mb-5 sm:mb-8">
    <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
      Sign Up
    </h1>
    <p className="text-sm text-gray-500 dark:text-gray-400">
      Enter your email and password to sign up!
    </p>
  </div>
);

const AlternativeSignUp = () => (
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
    <button className="inline-flex items-center justify-center gap-3 py-3 text-sm font-normal text-gray-700 transition-colors bg-gray-100 rounded-lg px-7 hover:bg-gray-200 hover:text-gray-800 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10">
      <GoogleIcon />
      Sign up with Google
    </button>
    <button className="inline-flex items-center justify-center gap-3 py-3 text-sm font-normal text-gray-700 transition-colors bg-gray-100 rounded-lg px-7 hover:bg-gray-200 hover:text-gray-800 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10">
      <XIcon />
      Sign up with X
    </button>
  </div>
);

const TaglineHaveAnAccount = () => (
  <div className="mt-5">
    <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
      Already have an account?
      <Link
        href="/signin"
        className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
      >
        Sign In
      </Link>
    </p>
  </div>
);
