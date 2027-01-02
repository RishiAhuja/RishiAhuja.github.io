import { getCollection, type CollectionEntry } from 'astro:content';
import { blurbPosts } from '../data/blurb';
import { paperArtwork, writingArtwork, blurbArtwork } from './artwork';
import { PORTRAIT } from './constants';
import { paperAwardMarks, pubPath } from './research';
import { getWritings } from './blogs';
import { publishedBlurbs } from './blurbs';
import { COURSE } from '../data/teaching';
import type { OgCard } from './og';
import { workEntries } from '../data/work';

const dateLabel = (date: Date) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  }).format(date);

// The same collections and publication filter used by the actual page routes.
export async function getOgCards(): Promise<OgCard[]> {
  const [papers, writings] = await Promise.all([
    getCollection('research'), getWritings(),
  ]);
  papers.sort((a: CollectionEntry<'research'>, b: CollectionEntry<'research'>) => b.data.sort_date.valueOf() - a.data.sort_date.valueOf());
  writings.sort((a: CollectionEntry<'blogs'>, b: CollectionEntry<'blogs'>) => b.data.dateAdded.valueOf() - a.data.dateAdded.valueOf());

  return [
    {
      path: '/', kind: 'home', title: 'Rishi Ahuja',
      eyebrow: 'Hello', subtitle: 'Undergraduate researcher',
      metadata: 'NIT Jalandhar', artwork: PORTRAIT,
    },
    {
      path: '/research', kind: 'index', title: 'Research', eyebrow: 'Rishi Ahuja',
      subtitle: 'Benchmarks and papers on evaluating AI systems against the claims they actually make.',
      metadata: `${papers.length} papers`,
      cover: papers[0]?.data.cover,
      artwork: papers[0] && paperArtwork(papers[0].slug)?.heroWebp,
    },
    {
      path: '/writings', kind: 'index', title: 'Writing', eyebrow: 'Rishi Ahuja',
      subtitle: 'Systems, protocols, and models.',
      metadata: `${writings.length} posts · Systems & machine learning`,
      cover: writings[0]?.data.cover,
      artwork: writings[0] && writingArtwork(writings[0].slug)?.heroWebp,
    },
    {
      path: '/blurb', kind: 'index', title: 'Blurbs', eyebrow: 'Rishi Ahuja',
      subtitle: 'Conference journeys, things I’m building, and experiences along the way.',
      metadata: `${publishedBlurbs().length} blurbs`, cover: publishedBlurbs()[0]?.cover,
      artwork: blurbArtwork(publishedBlurbs()[0]?.slug)?.heroWebp,
    },
    { path: '/talks', kind: 'index', title: 'Talks', eyebrow: 'Rishi Ahuja', subtitle: 'Talks, posters, and lectures: where I have presented my research and taught.', metadata: 'ICLR · IJCAI–ECAI · WSDM', cover: 'lavender' },
    { path: '/places', kind: 'index', title: 'Places', eyebrow: 'Rishi Ahuja', subtitle: 'Where research, hackathons, and work have taken me.', metadata: 'Bremen · Rio de Janeiro · India', cover: 'sage' },
    { path: '/community', kind: 'index', title: 'Community', eyebrow: 'Rishi Ahuja', subtitle: 'Teaching, mentoring, and building developer communities.', metadata: 'GDGC · HackMol · Flutter', cover: 'mint' },
    { path: '/flutter-bootcamp', kind: 'index', title: 'Applied Mobile Engineering', eyebrow: 'Flutter Bootcamp', subtitle: 'Fourteen lectures, from your first widgets to signed releases.', metadata: `${COURSE.date} · 23+ hours`, cover: 'blue', artwork: '/images/teaching/lecture-01.webp' },
    { path: COURSE.curriculum, kind: 'index', title: 'Course curriculum', eyebrow: 'Applied Mobile Engineering', subtitle: 'Flutter, Dart, mobile systems, and the assignments across fourteen sessions.', metadata: `${COURSE.date} · Flutter Bootcamp`, cover: 'blue', artwork: '/images/teaching/lecture-01.webp' },
    { path: '/along-the-way', kind: 'index', title: 'Along the way', eyebrow: 'Rishi Ahuja', subtitle: 'Places I have studied at, worked with or presented at so far.', metadata: 'Universities · Labs · Companies · Conferences', cover: 'sand' },
    { path: '/colophon', kind: 'index', title: 'Colophon', eyebrow: 'Rishi Ahuja', subtitle: 'How this site is made, and the choices behind it.', metadata: 'Type · Colour · Artwork · Code', cover: 'sand' },
    { path: '/archive', kind: 'index', title: 'Archive', eyebrow: 'Rishi Ahuja', subtitle: 'Every version of this site since 2021, and earlier résumés.', metadata: 'Five versions since 2021', cover: 'mist' },
    { path: '/links', kind: 'index', title: 'Links', eyebrow: 'Rishi Ahuja', subtitle: 'Find me elsewhere, get in touch, or explore my work.', metadata: 'Research · Engineering · Teaching', cover: 'sky' },
    { path: '/resume', kind: 'index', title: 'Résumés', eyebrow: 'Rishi Ahuja', subtitle: 'Engineering experience and academic work.', metadata: 'Research CV · Engineering résumé', cover: 'rose' },
    { path: '/machine', kind: 'index', title: 'Machine', eyebrow: 'Rishi Ahuja', subtitle: 'A readable profile with current research, experience, teaching, and links.', metadata: 'Profile · Research · Experience · Teaching', cover: 'mist' },
    { path: '/stats', kind: 'index', title: 'Statistics', eyebrow: 'Rishi Ahuja', subtitle: 'Visitor counts and daily activity across the history of this portfolio.', metadata: 'Visitors · Page views · Daily history', cover: 'blue' },
    { path: '/404', kind: 'index', title: 'This address couldn’t be found.', eyebrow: 'Rishi Ahuja', subtitle: 'Head home to explore my work.', metadata: '404' },
    ...workEntries.map((work): OgCard => ({ path: work.path, kind: 'work', title: work.name, eyebrow: 'Work · Rishi Ahuja', subtitle: work.tagline, metadata: work.metadata, cover: work.cover, artwork: work.artwork })),
    ...papers.map((paper: CollectionEntry<'research'>): OgCard => ({
      path: pubPath(paper.slug), kind: 'research', eyebrow: 'Research',
      title: paper.data.short_name,
      subtitle: paper.data.title.startsWith(`${paper.data.short_name}:`)
        ? paper.data.title.slice(paper.data.short_name.length + 1).trim()
        : paper.data.title,
      metadata: paper.data.venue, cover: paper.data.cover,
      artwork: paperArtwork(paper.slug)?.heroWebp,
      badge: paperAwardMarks(paper.data)[0],
    })),
    ...writings.map((post: CollectionEntry<'blogs'>): OgCard => ({
      path: `/writings/${post.slug}`, kind: 'writing', eyebrow: 'Writing',
      title: post.data.title, subtitle: post.data.brief,
      metadata: `${dateLabel(post.data.dateAdded)} · ${post.data.readTimeInMinutes} min read`,
      cover: post.data.cover, artwork: writingArtwork(post.slug)?.heroWebp,
      author: post.data.author,
    })),
    ...blurbPosts.filter((post) => post.status === 'published').map((post): OgCard => ({
      path: `/blurb/${post.slug}`, kind: 'blurb', eyebrow: 'Blurb',
      title: post.title, subtitle: post.subtitle || post.description,
      cover: post.cover, artwork: blurbArtwork(post.slug)?.heroWebp,
      metadata: [
        dateLabel(new Date(`${post.publishedDate}T00:00:00Z`)),
        post.readTime && `${post.readTime} min read`,
      ].filter(Boolean).join(' · '),
    })),
  ];
}
