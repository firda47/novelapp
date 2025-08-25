import { ProfileFormSkeleton } from "@/src/components/skeleton/ProfileFormSkeleton";
import ProfileSkeleton from "@/src/components/skeleton/UserProfileSkeleton";
import ProfileServerWrapper from "@/src/components/user-profile/ProvileServerWrapper";

import { Metadata } from "next";

import { NextRequest } from "next/server";
import React, { Fragment, Suspense } from "react";

export const metadata: Metadata = {
  title: "User Profile",
  description: "Manage your profile details and settings.",
};

export default async function ProfilePage() {
  return (
    <Fragment>
      <div>
        <h3 className="text-lg font-medium">Profile</h3>
        <p className="text-sm text-muted-foreground">
          This is how others will see you on the site.
        </p>
      </div>
      <Suspense fallback={<ProfileFormSkeleton />}>
        <ProfileServerWrapper />
      </Suspense>
    </Fragment>
  );
}
