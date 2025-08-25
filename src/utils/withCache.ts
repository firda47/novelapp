import { unstable_cache } from "next/cache";

type CacheableFunction<T> = () => Promise<T>;

/**
 * Membungkus fungsi async dengan cache dan optional tag
 */
export function withCache<T>(
  fn: CacheableFunction<T>,
  key: string[],
  tags?: string[]
): Promise<T> {
  const cachedFn = unstable_cache(fn, key, {
    tags: tags ?? [],
    revalidate: 10 * 60,
  });

  return cachedFn();
}
