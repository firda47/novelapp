import { ChildrenProps, PendingProps as PendingState } from "@/src/types";
import { memo } from "react";
import { Loader } from "lucide-react";

type TransitionIconProps = PendingState & ChildrenProps;
export const TransitionIcon = memo(
  ({ isPending, children }: TransitionIconProps) => (
    <>
      {isPending ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : children}
    </>
  )
);
