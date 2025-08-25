import { cn } from "@/lib/utils"; // Adjust this import path as needed
import { ComponentPropsWithoutRef, ReactNode } from "react";
import NextLink from "next/link";
// Base typography props
type TypographyProps = {
  children: ReactNode;
  className?: string;
};

// Title component
const Title = ({
  children,
  className,
  ...props
}: TypographyProps & ComponentPropsWithoutRef<"h1">) => {
  return (
    <h1
      className={cn(
        "text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 lg:text-5xl",
        className
      )}
      {...props}
    >
      {children}
    </h1>
  );
};

// Subtitle component
const Subtitle = ({
  children,
  className,
  ...props
}: TypographyProps & ComponentPropsWithoutRef<"h2">) => {
  return (
    <h2
      className={cn(
        "text-2xl font-semibold tracking-tight text-gray-800 dark:text-gray-200 lg:text-3xl",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  );
};

// Description component
const Description = ({
  children,
  className,
  ...props
}: TypographyProps & ComponentPropsWithoutRef<"p">) => {
  return (
    <p
      className={cn(
        "text-lg text-gray-600 dark:text-gray-400 md:text-xl",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
};

// Paragraph component
const Paragraph = ({
  children,
  className,
  ...props
}: TypographyProps & ComponentPropsWithoutRef<"p">) => {
  return (
    <p
      className={cn("text-base text-gray-700 dark:text-gray-300 ", className)}
      {...props}
    >
      {children}
    </p>
  );
};

// Link component
const Link = ({ children, className, ...props }: TypographyProps & any) => {
  return (
    <NextLink
      className={cn(
        "font-medium text-primary-600 underline-offset-4 hover:underline dark:text-primary-500",
        className
      )}
      {...props}
    >
      {children}
    </NextLink>
  );
};

// Label component
const Label = ({
  children,
  className,
  ...props
}: TypographyProps & ComponentPropsWithoutRef<"span">) => {
  return (
    <span
      className={cn(
        "text-sm font-medium leading-none text-gray-500 dark:text-gray-400",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

// Small text component
const Small = ({
  children,
  className,
  ...props
}: TypographyProps & ComponentPropsWithoutRef<"small">) => {
  return (
    <small
      className={cn(
        "text-sm font-light text-gray-500 dark:text-gray-400",
        className
      )}
      {...props}
    >
      {children}
    </small>
  );
};

// Sticky header example like your request
const StickyHeader = ({
  children,
  className,
  ...props
}: TypographyProps & ComponentPropsWithoutRef<"h1">) => {
  return (
    <h1
      className={cn(
        "sticky top-0 z-[10] flex items-center justify-between border-b bg-background/50 p-6 text-4xl font-bold backdrop-blur-lg",
        className
      )}
      {...props}
    >
      {children}
    </h1>
  );
};

// Compose the Typography component
export const Typography = {
  Title,
  Subtitle,
  Description,
  Paragraph,
  Link,
  Label,
  Small,
  StickyHeader,
};

export type Typography = typeof Typography;
