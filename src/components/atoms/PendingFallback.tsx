import { ChildrenProps, PendingProps } from "@/src/types";
import { Loader } from "lucide-react";
import React, { memo } from "react";

type Props = ChildrenProps & PendingProps;

const PendingFallback = memo(({ children, isPending }: Props) => {
  return (
    <>{isPending ? <Loader className="h-4 w-4 animate-spin" /> : children}</>
  );
});

export default PendingFallback;
