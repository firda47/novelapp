import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "./Skeleton";

export const ConfigSkeletonPage = ({ className }: { className?: string }) => {
  return (
    <div className={`container mx-auto p-4 ${className}`}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
        {/* App Info Section */}
        <Card className="lg:col-span-3 shadow-none border-none">
          <CardContent className="space-y-4">
            <SectionTitle title="Basic Information" />
            <SkeletonList count={3} />

            <SectionTitle title="Feature Toggles" />
            <SkeletonList count={2} />
          </CardContent>
        </Card>

        {/* Ads & Coins Section */}
        <Card className="lg:col-span-2 shadow-none border-none">
          <CardHeader>
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-2/3 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <SkeletonList count={2} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SkeletonList count={4} />
            </div>
          </CardContent>
        </Card>

        {/* Rewards Section */}
        <Card className="lg:col-span-1 shadow-none border-none">
          <CardHeader>
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-2/3 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <SkeletonList count={5} />
          </CardContent>
        </Card>

        {/* Reading & Web Section */}
        <Card className="lg:col-span-2 shadow-none border-none">
          <CardHeader>
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-2/3 mt-2" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SkeletonList count={4} />
            </div>
          </CardContent>
        </Card>

        {/* System Info Section */}
        <Card className="lg:col-span-1 shadow-none border-none">
          <CardHeader>
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-2/3 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <SkeletonList count={3} />
          </CardContent>
        </Card>

        {/* Daily Rewards Section */}
        <Card className="lg:col-span-3 shadow-none border-none">
          <CardHeader>
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-2/3 mt-2" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 gap-4">
              <SkeletonList count={7} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const SectionTitle = ({ title }: { title: string }) => (
  <div className="mb-3">
    <Skeleton className="h-4 w-1/3" />
  </div>
);

const SkeletonList = ({ count }: { count: number }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="flex items-center justify-between rounded-lg border p-4"
      >
        <div className="flex items-center gap-3">
          <Skeleton className="h-6 w-6 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-48" />
          </div>
        </div>
        <Skeleton className="h-6 w-12 rounded" />
      </div>
    ))}
  </>
);
