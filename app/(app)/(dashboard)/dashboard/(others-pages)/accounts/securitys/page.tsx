import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ErrorComponent from "@/src/components/atoms/ErrorComponent";
import { SecuritysForm } from "@/src/components/views/accounts/SecurityForm";
import { MODE } from "@/src/lib/config/config";
import { getServerSession } from "next-auth";
import { Fragment } from "react";

export default async function SecurityPage() {
  return (
    <Fragment>
      <div>
        <h3 className="text-lg font-medium">Securitys</h3>
        <p className="text-sm text-muted-foreground">
          This is how others will see you on the site.
        </p>
      </div>
      <SecurityFormServerWrapper />
    </Fragment>
  );
}
async function SecurityFormServerWrapper() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <ErrorComponent error="unauthorized" title="Unauthorized" />;
  }

  return <SecuritysForm session={session} supabasemode={MODE === "supabase"} />;
}
