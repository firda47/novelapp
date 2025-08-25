"use client";
import { signIn } from "next-auth/react";
import React, {
  Fragment,
  memo,
  useCallback,
  useReducer,
  useState,
  useTransition,
} from "react";
import Checkbox from "../form/input/Checkbox";
import PasswordInputField from "../atoms/MemoizePasswordField";
import TextInputField from "../atoms/MemoizeTextField";
import { useRouter } from "next/navigation";
import Form from "../form/Form";
import { getOrCreateDeviceId } from "@/src/utils/generate";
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
import {
  CloudLightning,
  Link2,
  Loader,
  Send,
  SparklesIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ContainerIcons from "../atoms/ContainerIcon";
import PendingFallback from "../atoms/PendingFallback";
interface FormState {
  email: string;
  password: string;
  loading: boolean;
  error: string | null;
  showPassword: boolean;
  isChecked: boolean;
}

type FormAction =
  | { type: "SET_FIELD"; field: keyof FormState; value: string | boolean }
  | { type: "SET_LOADING"; value: boolean }
  | { type: "TOGGLE_PASSWORD" };

// Reducer function
const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "SET_LOADING":
      return { ...state, loading: action.value };
    case "TOGGLE_PASSWORD":
      return { ...state, showPassword: !state.showPassword };
    default:
      return state;
  }
};

// Initial state
const initialState: FormState = {
  email: "",
  password: "",
  loading: false,
  error: null,
  showPassword: false,
  isChecked: false,
};
export default function SignInForm() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const deviceID = getOrCreateDeviceId();

  const [state, dispatch] = useReducer(formReducer, initialState);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showRefreshModal, setShowRefreshModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const handleChange = useCallback(
    (field: keyof FormState) => (value: string | boolean) => {
      dispatch({ type: "SET_FIELD", field, value });
    },
    []
  );
  const togglePassword = useCallback(() => {
    dispatch({ type: "TOGGLE_PASSWORD" });
  }, []);

  const handleError = useCallback((message: string) => {
    setModalMessage(message);
    setShowRefreshModal(true);
    dispatch({ type: "SET_FIELD", field: "error", value: message });
    dispatch({ type: "SET_LOADING", value: false });
  }, []);

  const validateEmail = useCallback(
    (email: string): boolean => {
      const regEmail =
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      if (!regEmail.test(email)) {
        handleError(`The email you entered is invalid: ${email}`);
        return false;
      }
      return true;
    },
    [handleError]
  );

  const validatePassword = useCallback(
    (password: string): boolean => {
      if (!password) {
        handleError("All fields are required");
        return false;
      }
      if (password.length < 6) {
        handleError("Password must be at least 8 characters");
        return false;
      }
      return true;
    },
    [handleError]
  );
  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const { email, password, isChecked: keepItLogin } = state;

      dispatch({ type: "SET_LOADING", value: true });

      if (!validateEmail(email)) {
        handleError(
          "The email you entered is invalid. Please check the format of your email address."
        );
        return;
      }

      if (!validatePassword(password)) {
        return;
      }

      try {
        const result = await signIn("credentials", {
          redirect: false,
          email,
          password,
          deviceID,
        });

        if (result?.error) {
          dispatch({ type: "SET_FIELD", field: "error", value: result.error });
          if (result.error.includes("account not activated")) {
            startTransition(() => {
              router.refresh();
              // startTransition(() => {
              //   router.push(
              //     `/verify-otp?email=${email}&type=email_verification`
              //   );
              // });
            });
            setModalMessage(
              "Your account needs activation. We're redirecting you to the verification page..."
            );
            setShowRefreshModal(true);
            return;
          }
          return;
        }

        startTransition(() => {
          // router.refresh();
          startTransition(() => {
            setModalMessage(
              "Hi welcome back to Studio Fiksi+! Your creative journey awaits..."
            );
            setShowWelcomeModal(true);
            // router.push("/dashboard");
          });
        });
      } catch (err: any) {
        // console.log("🚀 ~ err:", err);
        dispatch({
          type: "SET_FIELD",
          field: "error",
          value: err.message || "An unexpected error occurred.",
        });
      } finally {
        dispatch({ type: "SET_LOADING", value: false });
      }
    },
    [dispatch, deviceID, state, validateEmail, validatePassword]
  );

  const handleRefresh = () => {
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <Fragment>
      <Form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <div>
            <TextInputField
              label="Email"
              id="email"
              name="email"
              type="email"
              // value={state.email}
              placeholder="Enter your email"
              onChange={handleChange("email")}
              disabled={state.loading}
              required
            />
          </div>
          <div>
            <PasswordInputField
              label="Password"
              value={state.password}
              placeholder="Enter your password"
              showPassword={state.showPassword}
              onChange={handleChange("password")}
              togglePassword={togglePassword}
              disabled={state.loading}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <MemoizeCheecked
              isChecked={state.isChecked}
              handleChange={handleChange}
            />
          </div>
          <div>
            <Button
              // size="full"
              // isLoading={state.loading || isPending}
              disabled={state.loading || !state.email || !state.password}
              // type="submit"
              // startIcon={<DynamicLoadingIndicator />}

              className="
            flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600
            "
            >
              {state.loading ? (
                <Loader className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              Sign in
            </Button>
            {state.error && (
              <p className="my-1.5 text-xs  text-error-800 border-error-500 focus:ring-3 focus:ring-error-500/10  dark:text-error-400 dark:border-error-500">
                {state.error}
              </p>
            )}
          </div>
        </div>
      </Form>
      <AlertDialog open={showWelcomeModal} onOpenChange={setShowWelcomeModal}>
        <AlertDialogContent
          className="
    bg-white dark:bg-gray-900 
    border border-gray-200 dark:border-gray-700 
    rounded-lg shadow-xl
    max-w-md w-[calc(100%-2rem)] mx-4
  "
        >
          <AlertDialogHeader>
            <div className="flex items-center justify-center mb-4">
              <ContainerIcons className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30">
                <SparklesIcon className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </ContainerIcons>
            </div>
            <AlertDialogTitle
              className="
        text-2xl font-bold text-center 
        text-gray-900 dark:text-white
        mb-2
      "
            >
              Welcome to Studio Fiksi+
            </AlertDialogTitle>
            <AlertDialogDescription
              className="
        text-gray-600 dark:text-gray-300 
        text-center px-4
        leading-relaxed
      "
            >
              {modalMessage ||
                "Welcome back to Studio Fiksi+! Your creative journey awaits."}
              <br />
              <br />
              Where your stories come to life and find their audience. Unleash
              your imagination and craft compelling narratives that captivate
              readers worldwide.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4">
            <Button
              onClick={handleRefresh}
              className="
          w-full
          bg-purple-600 hover:bg-purple-700 
          dark:bg-purple-700 dark:hover:bg-purple-800
          text-white
          py-3 px-4
          rounded-lg
          font-medium
          transition-colors
          focus-visible:ring-2 focus-visible:ring-purple-500
          focus-visible:outline-none
        "
            >
              <PendingFallback isPending={state.loading || isPending}>
                <Link2 className="mr-2 h-4 w-4" />
              </PendingFallback>
              Begin Your Writing Journey
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Refresh Modal */}
      <AlertDialog open={showRefreshModal} onOpenChange={setShowRefreshModal}>
        <AlertDialogContent
          className="
    bg-white dark:bg-gray-900 
    border border-gray-200 dark:border-gray-700 
    rounded-lg shadow-xl
    max-w-md w-[calc(100%-2rem)] mx-4
  "
        >
          <AlertDialogHeader>
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30">
                <CloudLightning className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <AlertDialogTitle
              className="
        text-xl font-bold text-center 
        text-gray-900 dark:text-white
        mb-2
      "
            >
              Action Required
            </AlertDialogTitle>
            <AlertDialogDescription
              className="
        text-gray-600 dark:text-gray-300 
        text-center px-4
        leading-relaxed
      "
            >
              {modalMessage ||
                "We need to refresh your session to ensure optimal performance."}
              <br />
              <br />A quick refresh will help everything run smoothly and ensure
              you have the best writing experience possible. Your work will be
              preserved.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4">
            <AlertDialogCancel
              className="
        w-full
        bg-transparent hover:bg-gray-100 
        dark:hover:bg-gray-800
        text-gray-700 dark:text-gray-300
        border border-gray-300 dark:border-gray-600
        py-2 px-4
        rounded-lg
        font-medium
        transition-colors
        mr-2
        focus-visible:ring-2 focus-visible:ring-gray-500
        focus-visible:outline-none
      "
            >
              Not Now
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRefresh}
              className="
          w-full
          bg-blue-600 hover:bg-blue-700 
          dark:bg-blue-700 dark:hover:bg-blue-800
          text-white
          py-3 px-4
          rounded-lg
          font-medium
          transition-colors
          focus-visible:ring-2 focus-visible:ring-blue-500
          focus-visible:outline-none
        "
            >
              Refresh Now
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Fragment>
  );
}

const MemoizeCheecked = memo(
  ({
    isChecked,
    handleChange,
  }: {
    isChecked: boolean;
    handleChange: Function;
  }) => (
    <div className="flex items-center gap-3">
      <Checkbox checked={isChecked} onChange={handleChange("isChecked")} />

      <span className="block font-normal text-gray-700 text-theme-sm dark:text-gray-400">
        Keep me logged in
      </span>
    </div>
  )
);
