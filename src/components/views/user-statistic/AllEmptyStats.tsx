import { BookOpen, Link2, PenTool, Rocket, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ReactNode } from "react";
import { DynamicLoadingIndicator } from "../../ui/loading/LoadingIndicator";

export function EmptyNovelStats({ isAuthor = false }: { isAuthor?: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-12 px-4 text-center">
      <div className="max-w-2xl mx-auto">
        {/* Illustration */}
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-full p-6 inline-block mb-8">
          <BookOpen className="w-16 h-16 text-purple-600 dark:text-purple-400" />
        </div>

        {/* Title & Description */}
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white/90 mb-4">
          {isAuthor ? "Your Writing Journey Starts Here!" : "No Novels Yet"}
        </h2>

        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto">
          {isAuthor
            ? "You haven't published any novels yet. Start your writing journey today and track your progress here!"
            : "This author hasn't published any novels yet or has chosen to keep their statistics private."}
        </p>

        {/* Action Steps */}

        {isAuthor && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <InfoCard
              link="/dashboard/novels/repository"
              linkText="Start Writing"
              description="Start writing and publish your masterpiece"
              title="Create Your First Novel"
              icon={
                <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full p-3 inline-block mb-4">
                  <PenTool className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              }
            />

            <InfoCard
              icon={
                <div className="bg-purple-100 dark:bg-purple-900/30 rounded-full p-3 inline-block">
                  <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
              }
              title="Learn About Monetization"
              description="Discover how to earn from your writing"
              link="/monetization-guide"
              linkText="Learn More"
            />

            <InfoCard
              icon={
                <div className="bg-amber-100 dark:bg-amber-900/30 rounded-full p-3 inline-block">
                  <Rocket className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
              }
              title="Get Writing Tips"
              description="Improve your writing with our resources"
              link="/writing-resources"
              linkText="Explore Resources"
            />
          </div>
        )}
        {/* Additional Encouragement */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 p-6 rounded-xl border border-purple-200 dark:border-purple-800/50">
          <p className="text-purple-600 dark:text-purple-400 font-medium">
            {isAuthor
              ? "Every bestselling author started with a single word. Your story matters!"
              : "Check back later to see this author's published works and achievements."}
          </p>
        </div>
      </div>
    </div>
  );
}

interface InfoCardProps {
  icon?: ReactNode;
  title?: string;
  description?: string;
  link: string;
  linkText: string;
}

export default function InfoCard({
  icon,
  title,
  description,
  link,
  linkText,
}: InfoCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between">
      <div>
        {icon && <div className="mb-4">{icon}</div>}
        {title && <h3 className="font-semibold mb-2">{title}</h3>}
        {description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {description}
          </p>
        )}
      </div>
      <Button asChild variant="outline" className="w-full flex-row mt-4">
        <Link href={link}>
          <DynamicLoadingIndicator>
            <Link2 className="mr-2 h-4 w-4" />
            {linkText}
          </DynamicLoadingIndicator>
        </Link>
      </Button>
    </div>
  );
}
