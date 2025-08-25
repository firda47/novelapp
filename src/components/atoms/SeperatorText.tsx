import { Separator } from "@/components/ui/separator";

interface SeperatorTextProps {
  text: string;
}
export default function SeperatorText({ text }: SeperatorTextProps) {
  return (
    <div className="relative py-3 sm:py-5">
      <div className="absolute inset-0 flex items-center">
        <Separator />
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="p-2 text-gray-400 bg-white dark:bg-gray-900 sm:px-5 sm:py-2">
          {text}
        </span>
      </div>
    </div>
  );
}
