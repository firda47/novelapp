"use client"; // Error boundaries must be Client Components

import ErrorComponent from "@/src/components/atoms/ErrorComponent";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  <ErrorComponent
    error={error}
    title="Whoops, something went wrong"
    onRetry={() => reset()}
  />;
}
