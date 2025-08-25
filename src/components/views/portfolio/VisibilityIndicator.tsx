import { EyeIcon, EyeOffIcon } from "lucide-react";
import { RevenueVisibility } from "@/src/lib/dtos/user-dto";
import Badge, { BadgeColor } from "../../ui/badge/Badge";

export function VisibilityIndicator({
  visibility,
}: {
  visibility: RevenueVisibility;
}) {
  const config = {
    none: {
      label: "dark",
      color: "gray" as BadgeColor,
      icon: EyeOffIcon,
      tooltip: "Revenue details are hidden",
    },
    "total-only": {
      label: "Summary Only",
      color: "primary" as BadgeColor,
      icon: EyeIcon,
      tooltip: "Only total values are visible",
    },
    detailed: {
      label: "Full Visibility",
      color: "success",
      icon: EyeIcon,
      tooltip: "Detailed revenue data is visible",
    },
  };

  const { label, color, icon: Icon, tooltip } = config[visibility];

  return (
    <div className="tooltip" data-tip={tooltip}>
      <Badge color={color as BadgeColor}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    </div>
  );
}
