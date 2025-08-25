import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className: string;
}

export const Card = ({ children, className }: CardProps) => (
  <div
    className={cn(
      "rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800",
      className
    )}
  >
    {children}
  </div>
);

interface CardTitleProps {
  children: ReactNode;
}

export const CardTitle = ({ children }: CardTitleProps) => <p>{children}</p>;
interface CardHeaderProps {
  children: ReactNode;
  className: string;
}

export const CardHeader = ({ children, className }: CardHeaderProps) => (
  <div className={cn("flex flex-col items-center", className)}>{children}</div>
);

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export const CardContent = ({ children, className = "" }: CardContentProps) => (
  <div className={cn("mt-2", className)}>{children}</div>
);

export const CardDecorator = ({ children }: { children: ReactNode }) => (
  <div className="relative mx-auto size-36 transition-all duration-300 [--color-border:color-mix(in_oklab,var(--color-gray-200)_10%,transparent)] group-hover:[--color-border:color-mix(in_oklab,var(--color-indigo-200)_20%,transparent)] dark:[--color-border:color-mix(in_oklab,var(--color-gray-700)_15%,transparent)] dark:group-hover:bg-white/5 dark:group-hover:[--color-border:color-mix(in_oklab,var(--color-indigo-500)_20%,transparent)]">
    <div
      aria-hidden
      className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px] rounded-lg"
    />
    <div
      aria-hidden
      className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-100/50 dark:to-gray-800/50 rounded-lg"
    />
    <div className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-gray-800">
      {children}
    </div>
  </div>
);
