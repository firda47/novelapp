"use client";

import { usePathname } from "next/navigation";
import { Separator } from "@/components/ui/separator";

const configMap: Record<string, { title: string; description: string }> = {
  consumable: {
    title: "Payment Consumable Configuration",
    description: "Manage your consumable payment settings and pricing",
  },
  event: {
    title: "Payment Event Configuration",
    description: "Manage your event-related payment configurations",
  },
  "mobile-config": {
    title: "Application Mobile Configuration",
    description: "Manage mobile app settings and feature toggles",
  },
  subscription: {
    title: "Payment Subscription Configuration",
    description: "Manage your subscription payment settings and plans",
  },
  gift: {
    title: "Gift Configuration",
    description: "Manage gift system configuration and rewards",
  },
  support: {
    title: "Support Configuration",
    description: "Manage support options and contact settings",
  },
  users: {
    title: "Available Users",
    description: "Manage available users for the application",
  },
};

interface DynamicHeaderProps {
  children?: React.ReactNode;
}

export const ConfigHeader = ({ children }: DynamicHeaderProps) => {
  const pathname = usePathname();
  const lastSegment = pathname.split("/").filter(Boolean).pop() || "";
  const config = configMap[lastSegment] ?? {
    title: "Application Configuration",
    description: "Manage your application settings and feature toggles",
  };

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex flex-row items-center justify-between space-y-0.5">
        <div className="items-start text-start space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">{config.title}</h2>
          <p className="text-muted-foreground">{config.description}</p>
        </div>
        {children}
      </div>
      <Separator />
    </div>
  );
};
