"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
function TimeAgo({
  date,
  classname,
}: {
  classname?: string;
  date: Date | string | null;
}) {
  const [timeAgo, setTimeAgo] = useState<string | null>(null);

  useEffect(() => {
    if (!date) {
      setTimeAgo("unknown date");
      return;
    }

    const inputDate = new Date(date);
    const now = new Date();
    const diffInMs = now.getTime() - inputDate.getTime();

    if (diffInMs < 0) {
      setTimeAgo("Just now");
      return;
    }

    const diffInSecs = Math.floor(diffInMs / 1000);
    const diffInMins = Math.floor(diffInSecs / 60);
    const diffInHours = Math.floor(diffInMins / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    let result = "";

    if (diffInSecs < 60) {
      result = `${diffInSecs}s ago`;
    } else if (diffInMins < 60) {
      result = `${diffInMins} min ago`;
    } else if (diffInHours < 24) {
      result = `${diffInHours}h ago`;
    } else if (diffInDays === 1) {
      result = "Yesterday";
    } else {
      result = `${diffInDays} days ago`;
    }

    setTimeAgo(result);
  }, [date]);

  // Render a placeholder during SSR to avoid hydration issues
  if (timeAgo === null) return <p>Loading...</p>;

  return date && <span className={classname}>{timeAgo}</span>;
}

const TimeAgoCell = dynamic(() => Promise.resolve(TimeAgo), {
  ssr: false, // Disable server-side rendering for this component
});
export default TimeAgoCell;
