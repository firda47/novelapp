import Image from "next/image";

export default function ContentSection() {
  return (
    <section className="py-16 md:py-32 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8 md:space-y-16">
        <h2 className="relative z-10 max-w-2xl text-4xl font-bold text-gray-900 lg:text-5xl dark:text-white">
          Our author platform brings together all your creative tools
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="relative mb-8 sm:mb-0">
            <div className="bg-gradient-to-br from-gray-200 to-transparent dark:from-gray-700 aspect-video relative rounded-xl overflow-hidden p-px">
              <Image
                src="/author-dashboard-dark.png"
                className="hidden rounded-lg object-cover dark:block"
                alt="Author dashboard interface dark theme"
                width={1200}
                height={800}
                priority
              />
              <Image
                src="/author-dashboard-light.png"
                className="rounded-lg object-cover shadow-lg dark:hidden"
                alt="Author dashboard interface light theme"
                width={1200}
                height={800}
                priority
              />
            </div>
          </div>

          <div className="relative space-y-6">
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              This isn’t just another writing app—it’s your creative partner.
              Whether you’re outlining your first idea or managing a growing
              reader base, we provide the support and tools you need to thrive
              as a writer
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                It's a complete ecosystem
              </span>{" "}
              — designed to support authors at every stage of their creative
              journey.
            </p>

            <p className="text-gray-600 dark:text-gray-300 text-lg">
              From drafting your first chapter to publishing your completed
              novel, we provide all the tools you need to bring your stories to
              life.
            </p>

            <div className="pt-8">
              <blockquote className="border-l-4 border-indigo-500 pl-6 text-gray-700 dark:text-gray-300">
                <p className="italic text-lg">
                  "With this platform, I finally found the freedom to write my
                  way and get paid for it. It's like having a personal
                  publishing studio at my fingertips."
                </p>

                <div className="mt-6 space-y-2">
                  <cite className="block font-medium text-gray-900 dark:text-white">
                    — Liam Carter, Indie Author & Storytelling Coach
                  </cite>
                </div>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
