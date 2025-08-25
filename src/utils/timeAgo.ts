export function timeAgo(date: Date | string | null) {
  if (!date) return "unkwon date";
  const now = new Date();
  const inputDate = new Date(date);
  const diffInMs = now.getTime() - inputDate.getTime();

  if (diffInMs < 0) {
    return "Just Now";
  }

  const diffInSecs = Math.floor(diffInMs / 1000);
  const diffInMins = Math.floor(diffInSecs / 60);
  const diffInHours = Math.floor(diffInMins / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInSecs < 60) {
    return diffInSecs + "s ago";
  } else if (diffInMins < 60) {
    return diffInMins + " min ago";
  } else if (diffInHours < 24) {
    return diffInHours + "h ago";
  } else if (diffInDays === 1) {
    return "Yesterday";
  } else {
    return diffInDays + " days ago";
  }
}
export function formatNumber(num: number): string {
  return num.toLocaleString("id-ID", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
};
export function convertToISOString(input: any): string {
  if (input instanceof Date) return input.toISOString();
  if (typeof input?.toDate === "function") return input.toDate().toISOString();
  if (input?.seconds !== undefined && input?.nanoseconds !== undefined) {
    return new Date(
      input.seconds * 1000 + input.nanoseconds / 1_000_000
    ).toISOString();
  }
  return new Date().toISOString(); // fallback
}

export function isFirestoreTimestamp(
  value: any
): value is { seconds: number; nanoseconds: number } {
  return (
    typeof value === "object" &&
    value !== null &&
    "seconds" in value &&
    "nanoseconds" in value
  );
}
export function toDate(
  val: Date | { seconds: number; nanoseconds: number }
): Date {
  return val instanceof Date
    ? val
    : new Date(val.seconds * 1000 + val.nanoseconds / 1_000_000);
}
