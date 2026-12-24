import type { Metadata } from "next";

/**
 * Paging for the resource libraries: the page number in the URL, the slice it
 * selects and the metadata that goes with it. The markup stays in each page,
 * since the libraries do not share a card or a grid.
 */

export type SearchParams = Record<string, string | string[] | undefined>;

export type LibraryPageProps = { searchParams: Promise<SearchParams> };

/** Pages needed for `count` items; an empty library still has one. */
export function countPages(count: number, perPage: number) {
  return Math.max(1, Math.ceil(count / perPage));
}

/** Clamps whatever arrived in a page param to a real page number. */
export function resolvePage(
  raw: string | string[] | undefined,
  totalPages: number,
) {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number.parseInt(value ?? "1", 10);
  if (!Number.isFinite(parsed)) return 1;
  return Math.min(Math.max(parsed, 1), totalPages);
}

/** The items on one page. `page` is 1-based. */
export function pageItems<T>(items: readonly T[], page: number, perPage: number) {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}

/**
 * A library that is one flat list under a single `?page=N` param. The experts
 * view pages each of its sections separately, so it uses the helpers above
 * instead.
 */
export function createLibraryPager<T>({
  path,
  items,
  perPage,
  title,
  description,
}: {
  path: string;
  items: readonly T[];
  perPage: number;
  title: string;
  description: string;
}) {
  const totalPages = countPages(items.length, perPage);

  /** Page 1 canonicalises to the bare path, so there is no `?page=1` URL. */
  const href = (page: number) => (page > 1 ? `${path}?page=${page}` : path);

  return {
    totalPages,
    href,

    /** The requested page number, clamped, and its items. */
    async resolve(searchParams: Promise<SearchParams>) {
      const current = resolvePage((await searchParams).page, totalPages);
      return { current, items: pageItems(items, current, perPage) };
    },

    async metadata(searchParams: Promise<SearchParams>): Promise<Metadata> {
      const current = resolvePage((await searchParams).page, totalPages);
      return {
        title: current > 1 ? `${title}, page ${current}` : title,
        description,
        alternates: { canonical: href(current) },
      };
    },
  };
}
