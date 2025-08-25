import { cn } from "@/lib/utils";

export const Col = ({
  children,
  className,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <div className={cn(className, "flex-col space-y-1 items-start")}>
    {children}
  </div>
);
