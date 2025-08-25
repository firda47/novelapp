import { Separator } from "@/components/ui/separator";
import DefaultPageLayout from "@/src/layout/DefaultPage";
import React, { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DefaultPageLayout
      pageTitle="Storage Summary"
      title="Storage Overview for Studio.fiksiplus.com and Fiksi + Mobile"
      description="View a detailed summary of storage usage for web studio.fiksiplus.com and Fiksi + Mobile applications, including used and available storage space."
    >
      <Separator />
      {children}
    </DefaultPageLayout>
  );
}
