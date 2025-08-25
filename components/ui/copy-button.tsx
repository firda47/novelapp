"use client";
import { useCallback, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "./button";
import { toast } from "sonner";

export default function CopyButton({
  value,
  loadingPlaceHolder = "Processed Your coppied",
}: {
  value: string;
  copyable?: boolean;
  loadingPlaceHolder?: string;
}) {
  const [copying, setCopying] = useState<number>(0);

  const onCopy = useCallback(async () => {
    try {
      toast.loading(loadingPlaceHolder);
      await navigator.clipboard.writeText(value);
      setCopying((c) => c + 1);
      setTimeout(() => {
        setCopying((c) => c - 1);
      }, 2000);
      toast.success("Copied to clipboard");
    } catch (err) {
      toast.error("Failed to copy text: ", { description: String(err) });
    }
  }, [value]);

  const variants = {
    visible: { opacity: 1, scale: 1 },
    hidden: { opacity: 0, scale: 0.5 },
  };

  return (
    <Button
      onClick={onCopy}
      aria-label="Copy code"
      variant="ghost"
      className={cn(
        `absolute right-3 top-[0.6rem] z-50 flex size-8 items-center justify-center rounded-md p-0 text-zinc-50 hover:bg-zinc-700 hover:text-zinc-50`
      )}
    >
      <MotionConfig transition={{ duration: 0.15 }}>
        <AnimatePresence initial={false} mode="wait">
          {copying ? (
            <motion.div
              animate="visible"
              exit="hidden"
              initial="hidden"
              key="check"
              variants={variants}
            >
              <Check className="size-3" />
            </motion.div>
          ) : (
            <motion.div
              animate="visible"
              exit="hidden"
              initial="hidden"
              key="copy"
              variants={variants}
            >
              <Copy className="size-3" />
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </Button>
  );
}
