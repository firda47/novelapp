import { useLinkStatus } from "next/link";
import { useEffect } from "react";
import { toast } from "sonner";

const useLoadingToast = () => {
  const { pending } = useLinkStatus();

  useEffect(() => {
    if (pending) {
      const toastId = toast.loading("Loading...", {
        description: "Please wait while we are processing your request.",
      });

      // Simulasi waktu loading, Anda bisa menyesuaikan durasi ini
      const timer = setTimeout(() => {
        toast.dismiss(toastId);
      }, 3000); // Ganti 3000 dengan waktu yang sesuai

      return () => {
        clearTimeout(timer);
        toast.dismiss(toastId);
      };
    }
  }, [pending]);
};

export default useLoadingToast;
