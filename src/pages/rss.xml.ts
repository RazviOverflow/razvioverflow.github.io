import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/profile';

export const GET: APIRoute = async (context) => {
  const writeups = (await getCollection('writeups'))
    .filter((w) => !w.data.isIndex)
    .sort((a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0));

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: writeups.map((w) => ({
      title: w.data.title,
      description: w.data.description,
      pubDate: w.data.date ?? new Date('2020-01-01'),
      link: `/${w.data.legacySlug}`,
    })),
  });
};
