import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { HOW2STACK_MODULES } from '../data/how2stack';
import {
  COMMUNITY_REPOS,
  INDUSTRY_ARTICLES,
  OPEN_SOURCE_TOOLS,
  PUBLICATIONS,
  SIDE_PROJECTS,
} from '../data/research';
import { TROPHIES } from '../data/trophies';

export const GET: APIRoute = async () => {
  const writeups = await getCollection('writeups');

  const items = [
    {
      title: 'Videos & Community Tutorials Hub',
      description: 'Huntress CTF 2025 Malware Analysis video, How2Stack binary exploitation course, and TryHackMe PWN101 series.',
      category: 'videos',
      tags: ['youtube', 'malware analysis', 'how2stack', 'pwn101', 'huntress'],
      url: '/videos',
      external: false,
    },
    ...writeups.map((w) => ({
      title: w.data.title,
      description: w.data.description,
      category: w.data.series,
      tags: w.data.tags,
      url: `/${w.data.legacySlug}`,
      external: false,
    })),
    ...HOW2STACK_MODULES.map((m) => ({
      title: `How2Stack: ${m.title}`,
      description: m.summary,
      category: 'how2stack',
      tags: m.tags,
      url: `/how2stack#${m.id}`,
      external: false,
    })),
    ...INDUSTRY_ARTICLES.map((a) => ({
      title: a.title,
      description: `${a.venue} (${a.year})`,
      category: 'malware research',
      tags: ['Group-IB', 'Malware Analysis'],
      url: a.url,
      external: true,
    })),
    ...PUBLICATIONS.map((p) => ({
      title: p.title,
      description: `${p.venue} (${p.year})`,
      category: 'publication',
      tags: [p.type, p.year],
      url: `/research#publications`,
      external: false,
    })),
    ...OPEN_SOURCE_TOOLS.map((t) => ({
      title: t.name,
      description: t.tagline,
      category: 'tool',
      tags: t.tags,
      url: `/research#tools`,
      external: false,
    })),
    ...COMMUNITY_REPOS.map((t) => ({
      title: t.name,
      description: t.tagline,
      category: 'community repo',
      tags: t.tags,
      url: `/research#community`,
      external: false,
    })),
    ...SIDE_PROJECTS.map((t) => ({
      title: t.name,
      description: t.tagline,
      category: 'side project',
      tags: t.tags,
      url: `/research#side-projects`,
      external: false,
    })),
    ...TROPHIES.map((t) => ({
      title: `${t.title} (${t.placement})`,
      description: `${t.issuer} · ${t.date}`,
      category: 'trophy room',
      tags: t.categories,
      url: `/trophy-room#${t.id}`,
      external: false,
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
