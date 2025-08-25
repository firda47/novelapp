import { motion, AnimatePresence } from "framer-motion";
import { XIcon } from "lucide-react"; // Atau icon close dari library yang Anda gunakan
import { useMemo } from "react";

// Komponen ErrorItem untuk setiap pesan error
const ErrorItem = ({
  error,
  onDismiss,
}: {
  error: { field: string; message: string };
  onDismiss?: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, x: 50 }}
    transition={{ duration: 0.3 }}
    className="flex items-start justify-between p-3 mb-2 text-sm text-red-700 bg-red-50 rounded-lg dark:bg-red-900/20 dark:text-red-200"
  >
    <div>
      <span className="font-medium capitalize">
        {error.field.replace("_", " ")}:
      </span>{" "}
      {error.message}
    </div>
    {onDismiss && (
      <button
        onClick={onDismiss}
        className="ml-2 text-red-500 hover:text-red-700 dark:hover:text-red-300"
        aria-label="Dismiss error"
      >
        <XIcon className="w-4 h-4" />
      </button>
    )}
  </motion.div>
);

// Komponen utama ErrorList
export const ErrorList = ({
  error,
  errors,
  onDismiss,
}: {
  error: string;
  errors: { field: string; message: string }[] | string | null;
  onDismiss?: (index?: number) => void;
}) => {
  // Handle berbagai format error (array, string, atau null)
  const normalizedErrors = useMemo(() => {
    if (!errors) return [];
    if (typeof errors === "string") return [{ field: "form", message: errors }];
    return Array.isArray(errors) ? errors : [];
  }, [errors]);

  // Jika tidak ada error, return null
  if (normalizedErrors.length === 0) return null;

  return (
    <div className="mt-4 space-y-2">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex items-start justify-between p-3 mb-2 text-sm text-red-700 bg-red-50 rounded-lg dark:bg-red-900/20 dark:text-red-200"
      >
        {error}
      </motion.p>
      <AnimatePresence initial={false}>
        {normalizedErrors.map(
          (error: { field: string; message: string }, index: number) => (
            <ErrorItem
              key={`${error.field}-${index}`}
              error={error}
              onDismiss={onDismiss ? () => onDismiss(index) : undefined}
            />
          )
        )}
      </AnimatePresence>
    </div>
  );
};

export default ErrorList;
