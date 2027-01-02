import { getCollection } from 'astro:content';
import { publishedBlurbs, blurbPath, blurbPublishedAt } from './blurbs';
import { getWritings, writingPath } from './blogs';
import { pubPath } from './research';
import { workEntries } from '../data/work';

export const xmlEscape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export async function canonicalPages() {
  const papers = await getCollection('research');
  return [
    { path: '/' }, { path: '/research' }, { path: '/writings' }, { path: '/blurb' },
    { path: '/talks' }, { path: '/places' }, { path: '/community' }, { path: '/flutter-bootcamp' }, { path: '/flutter-bootcamp/curriculum' }, { path: '/along-the-way' }, { path: '/colophon' }, { path: '/archive' }, { path: '/links' }, { path: '/resume' }, { path: '/machine' }, { path: '/stats' },
    ...workEntries.map((work) => ({ path: work.path })),
    ...papers.map((paper) => ({path: pubPath(paper.slug), lastmod: paper.data.page_updated ?? paper.data.published_date ?? paper.data.sort_date})),
    ...publishedBlurbs().map((note) => ({path: blurbPath(note.slug), lastmod: new Date(`${note.publishedDate}T00:00:00Z`)})),
    ...(await getWritings()).map((post) => ({path: writingPath(post.slug), lastmod: post.data.updated ?? post.data.dateAdded})),
  ] as { path: string; lastmod?: Date }[];
}

export async function feedEntries() {
  return [
    // Papers enter the feed when accepted, so subscribers hear about them first.
    ...(await getCollection('research')).map((paper) => ({ title: paper.data.title, description: paper.data.tldr, path: pubPath(paper.slug), date: paper.data.sort_date, category: 'Research', original: undefined })),
    ...(await getWritings()).map((post) => ({ title: post.data.title, description: post.data.brief, path: writingPath(post.slug), date: post.data.dateAdded, category: 'Writing', original: post.data.hashnodeUrl })),
    ...publishedBlurbs().map((note) => ({ title: note.title, description: note.subtitle || note.description, path: blurbPath(note.slug), date: new Date(blurbPublishedAt(note)), category: 'Blurbs', original: undefined })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());
}
