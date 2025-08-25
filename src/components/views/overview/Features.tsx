import { Settings2, Sparkles, Zap } from "lucide-react";
import { ReactNode } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardDecorator } from "../../atoms/Card";
import { Typography } from "@/components/ui/typography";

export default function Features() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 md:py-32 dark:from-gray-900 dark:to-gray-950">
      <div className="@container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Typography.Title>
            Crafted for the Modern Storyteller{" "}
          </Typography.Title>
          <Typography.Paragraph>
            Advanced tools that simplify your writing process and help your
            imagination flourish.
          </Typography.Paragraph>
        </div>
        <div className="@min-4xl:max-w-full @min-4xl:grid-cols-3 mx-auto mt-12 grid max-w-md gap-8 *:text-center sm:max-w-none md:mt-20">
          <Card className="group hover:border-indigo-300 dark:hover:border-indigo-500">
            <CardHeader className="pb-4">
              <CardDecorator>
                <Zap
                  className="size-6 text-indigo-600 dark:text-indigo-400"
                  aria-hidden
                />
              </CardDecorator>

              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                Up Yours Creativity
              </h3>
            </CardHeader>

            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">
                Enjoy seamless performance—even with large manuscripts—so you
                can stay focused on your creativity.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:border-emerald-300 dark:hover:border-emerald-500">
            <CardHeader className="pb-4">
              <CardDecorator>
                <Settings2
                  className="size-6 text-emerald-600 dark:text-emerald-400"
                  aria-hidden
                />
              </CardDecorator>

              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                Create. Publish. Earn. All in One Place.
              </h3>
            </CardHeader>

            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">
                A dedicated platform for writers to build their literary
                universe, reach readers, and turn passion into income.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:border-purple-300 dark:hover:border-purple-500">
            <CardHeader className="pb-4">
              <CardDecorator>
                <Sparkles
                  className="size-6 text-purple-600 dark:text-purple-400"
                  aria-hidden
                />
              </CardDecorator>

              <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                Smart Monetization Options:{" "}
              </h3>
            </CardHeader>

            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">
                Monetize your content through subscriptions, donations, and
                exclusive releases.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Card Components
