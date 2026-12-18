import type { MetadataRoute } from 'next';
import { allPaths, expanded, isNoindex, origin } from './seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const articleDates = new Map(
    expanded
      .filter(({ path }) => path.startsWith('blogs/'))
      .map(({ path, datePublished, dateModified }) => [path, dateModified ?? datePublished]),
  );

  return [...new Set([...allPaths, 'book-a-meeting'])].filter(path => !isNoindex(path)).map(path => {
    const lastModified = articleDates.get(path);
    return {
      url: new URL('/' + path, origin).href,
      ...(lastModified ? { lastModified } : {}),
    };
  });
}
