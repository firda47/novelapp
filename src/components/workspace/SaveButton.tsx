import { useActionContext } from "@/src/context/ActionContext";
import Button from "../ui/button/Button";
import { Save } from "lucide-react";
import { useLoadingContext } from "@/src/context/LoadingContext";
import LoadingIndicator from "../ui/loading/LoadingIndicator";
import { ResponsiveButton } from "../atoms/responsive-button";
import { TransitionIcon } from "../atoms/TransitionIcon";

export default function SaveButton() {
  const { triggerAction } = useActionContext();
  const { isLoading } = useLoadingContext();
  return (
    <ResponsiveButton
      variant="default"
      onClick={triggerAction}
      disabled={isLoading}
      icon={!isLoading ? <Save className="h-4 w-4" /> : <LoadingIndicator />}
      hoverContent={
        <div className="space-y-1">
          <h4 className="text-sm font-semibold">
            {isLoading ? "Saving in progress..." : "Save Novel"}
          </h4>
          <p className="text-sm">
            {isLoading
              ? "Please wait while we save your changes"
              : "Save all current changes to this Novel"}
          </p>
        </div>
      }
    >
      Save
    </ResponsiveButton>
  );
}
