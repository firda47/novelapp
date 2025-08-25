import { Typography } from "@/components/ui/typography";
import ContainerIcons from "./ContainerIcon";
import { Separator } from "@/components/ui/separator";

export function HeaderComp(payload: {
  icon: React.ReactNode;
  title: string;
  description: string;
  smallTag?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <ContainerIcons variant="gray" className="w-10 h-10">
        {payload.icon}
      </ContainerIcons>
      <div>
        <p className="text-lg md:text-xl">{payload.title}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {payload.description}
        </p>
        {payload.smallTag && (
          <Typography.Small>{payload.smallTag}</Typography.Small>
        )}
        <Separator className="mt-2" />
      </div>
    </div>
  );
}
