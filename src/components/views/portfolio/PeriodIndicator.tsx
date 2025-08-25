import { Minus } from "lucide-react";
import TimeAgoCell from "../../atoms/TimeAgoCell";

export function PeriodIndicator({
  start,
  end,
}: {
  start?: Date;
  end?: string;
}) {
  if (!start || !end) return null;

  return (
    <div className="text-sm text-gray-500 dark:text-gray-400">
      <TimeAgoCell date={start} />
      <Minus />
      <p>Now</p>
    </div>
  );
}
