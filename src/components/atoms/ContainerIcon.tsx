import { memo } from "react";
type Variant =
  | "blue"
  | "gray"
  | "black"
  | "green"
  | "indigo"
  | "yellow"
  | "purple"
  | "pink";

interface ContainerIconsProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

const variantClasses: Record<
  Variant,
  { bg: string; text: string; darkBg: string; darkText: string }
> = {
  blue: {
    bg: "bg-blue-100",
    text: "text-blue-600",
    darkBg: "dark:bg-blue-900/30",
    darkText: "dark:text-blue-400",
  },
  gray: {
    bg: "bg-gray-100",
    text: "text-gray-600",
    darkBg: "dark:bg-gray-900/30",
    darkText: "dark:text-gray-400",
  },
  black: {
    bg: "bg-black/10",
    text: "text-black",
    darkBg: "dark:bg-black/50",
    darkText: "dark:text-black",
  },
  green: {
    bg: "bg-green-100",
    text: "text-green-600",
    darkBg: "dark:bg-green-900/30",
    darkText: "dark:text-green-400",
  },
  indigo: {
    bg: "bg-indigo-100",
    text: "text-indigo-600",
    darkBg: "dark:bg-indigo-900/30",
    darkText: "dark:text-indigo-400",
  },
  yellow: {
    bg: "bg-yellow-100",
    text: "text-yellow-600",
    darkBg: "dark:bg-yellow-900/30",
    darkText: "dark:text-yellow-400",
  },
  purple: {
    bg: "bg-purple-100",
    text: "text-purple-600",
    darkBg: "dark:bg-purple-900/30",
    darkText: "dark:text-purple-400",
  },

  pink: {
    bg: "bg-pink-100",
    text: "text-pink-600",
    darkBg: "dark:bg-pink-900/30",
    darkText: "dark:text-pink-400",
  },
};

const ContainerIcons = memo(
  ({ children, variant = "blue", className }: ContainerIconsProps) => {
    const classes = variantClasses[variant];
    return (
      <div
        className={
          `flex items-center justify-center rounded-lg ` +
          `${classes?.bg ?? variantClasses["gray"]["bg"]} ${classes?.text ?? variantClasses["gray"]["text"]} ${classes?.darkBg ?? variantClasses["gray"]["darkBg"]} ${classes?.darkText ?? variantClasses["gray"]["darkText"]}` +
          ` ${className}`
        }
      >
        {children}
      </div>
    );
  }
);

ContainerIcons.displayName = "ContainerIcons";
export default ContainerIcons;
