import { Fragment, Suspense } from "react";
import { HeroHeader } from "@/src/components/views/overview/HeroHeader";
import FooterSection from "@/src/components/views/overview/FooterSection";
import Constant from "@/src/constants";
import AppHeaderSkeleton from "@/src/components/skeleton/AppHeaderSkeleton";
import { PUBLIC_ROUTES } from "@/src/constants/seed";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Fragment>
      {/* {showHeader && <HeroHeader />} */}
      <Suspense fallback={<AppHeaderSkeleton />}>
        <HeaderSkeletonWrapper />
      </Suspense>
      <main className="pt-[72px] px-4 sm:px-6 md:px-8 lg:px-10">
        {children}
      </main>

      <FooterSection />
    </Fragment>
  );
}

async function HeaderSkeletonWrapper() {
  return <HeroHeader nav={PUBLIC_ROUTES} />;
}

export default Layout;
