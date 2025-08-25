"use client";
import { timeAgo } from "@/src/utils/timeAgo";

import { useEffect, useState } from "react";

export function FormattedDate({ date }: { date: Date }) {
  const [relative, setRelative] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      setRelative(timeAgo(date));
    };

    update(); // initial
    const interval = setInterval(update, 60000); // update tiap menit

    return () => clearInterval(interval);
  }, [date]);

  return <>{relative ?? formatStaticDate(date)}</>;
}

function formatStaticDate(date: Date) {
  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
