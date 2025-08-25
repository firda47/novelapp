import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Constant from "@/src/constants";

export default function LogoAvatar({ src }: { src?: string }) {
  let displayedImage;

  if (!src) {
    displayedImage = Constant.smallLogo;
  } else {
    displayedImage = src;
  }
  return (
    <Avatar>
      <AvatarImage src={displayedImage} />
      <AvatarFallback>
        <div className="h-6 w-6 bg-gray-200 rounded-full dark:bg-gray-700 animate-pulse"></div>
      </AvatarFallback>
    </Avatar>
  );
}
