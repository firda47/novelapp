import { Separator } from "@/components/ui/separator";
import { AppearanceForm } from "@/src/components/views/accounts/AppearanceForm";
import { Fragment } from "react";

export default function SettingsAppearancePage() {
  return (
    <Fragment>
      <div>
        <h3 className="text-lg font-medium">Appearance</h3>
        <p className="text-sm text-muted-foreground">
          Customize the appearance of the app. Automatically switch between day
          and night themes.
        </p>
      </div>
      <Separator />
      <AppearanceForm />
    </Fragment>
  );
}
