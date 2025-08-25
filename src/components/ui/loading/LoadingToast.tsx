// components/ui/loading-toast.tsx (advanced version)
import { motion } from "framer-motion";
import { Loader, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import LoadingIndicator from "./LoadingIndicator";

interface LoadingToastProps {
  t?: number;
  title?: string;
  description?: string;
  progress?: number; // 0-100
  className?: string;
}

// Exemple Usage
// Example with progress updates
// const showProgressToast = () => {
//     const toastId = toast.custom((t) => (
//       <LoadingToast
//         t={t}
//         title="Uploading Novel"
//         progress={0}
//       />
//     ));

//     // Simulate progress updates
//     let progress = 0;
//     const interval = setInterval(() => {
//       progress += 10;
//       toast.custom((t) => (
//         <LoadingToast
//           t={t}
//           title="Uploading Novel"
//           progress={Math.min(progress, 100)}
//         />
//       ), { id: toastId });

//       if (progress >= 100) {
//         clearInterval(interval);
//       }
//     }, 500);
//   };
export const LoadingToast = ({
  t,
  title = "Processing",
  description = "Please wait...",
  progress,
  className,
}: LoadingToastProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={cn(
        "flex w-full flex-col gap-3 p-4 rounded-md shadow-lg",
        "bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800",
        "max-w-sm",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="h-6 w-6" />
        </motion.div>

        <div className="flex-1 space-y-1">
          <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            {title}
          </h3>
          {description && (
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {description}
            </p>
          )}
        </div>
      </div>

      {progress !== undefined && (
        <div className="h-1.5 w-full rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="h-full bg-blue-500 rounded-full"
          />
        </div>
      )}
    </motion.div>
  );
};
