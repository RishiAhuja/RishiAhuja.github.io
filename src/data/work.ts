export const POGO = {
  path: '/work/pogo',
  name: 'Pogo',
  tagline: 'The scenic route to your cluster.',
  description: 'Pogo keeps a way back to campus compute open, so I can check experiments, collect results, and keep working from wherever I am.',
  metadata: 'Campus compute, from anywhere',
  repository: 'https://github.com/RishiAhuja/pogo',
  artwork: '/images/work/pogo/bastion.webp',
  cover: 'blue',
} as const;

export const SHELF = {
  path: '/work/shelf',
  name: 'Shelf',
  tagline: 'Find files by what you remember.',
  description: 'Shelf searches your Downloads by filename, document text, photo metadata, and your own notes. It lives in the macOS menu bar.',
  metadata: 'macOS · Apple Silicon',
  repository: 'https://github.com/RishiAhuja/shelf',
  release: 'https://github.com/RishiAhuja/shelf/releases/tag/v0.1.0-preview.1',
  artwork: '/images/work/shelf/icon.webp',
  cover: 'mist',
} as const;

// Detail pages, reached from Side projects on the homepage. There is no separate work directory.
export const workEntries = [POGO, SHELF] as const;

// Things built mostly for fun. Shown as a short list on the homepage.
export const sideProjects = [
  {
    name: 'FernKit',
    logo: '/images/logos/fernkit.webp',
    url: 'https://fernkit.in',
    description: 'A UI framework in C++ that draws every pixel itself, with its own widgets, layouts, and font rendering. The same app runs on Linux and in the browser.',
    links: [
      { label: 'Code', url: 'https://github.com/RishiAhuja/fern' },
      { label: 'How it works', url: '/writings/go-beneath-the-abstraction-building-interactive-uis-with-fernkit' },
    ],
  },
  {
    name: 'Layr',
    logo: '/images/logos/layr.webp',
    url: 'https://uselayr.com',
    description: 'Reads what a team hears from customers across Slack, calls, and tickets, and turns it into priorities and specs that point back to the evidence. I am building it with three co-founders, and it is in early access.',
    links: [],
  },
  {
    name: SHELF.name,
    logo: '/images/logos/shelf.webp',
    url: SHELF.path,
    description: 'Searches your Downloads folder by filename, document text, photo details, and your own notes. It lives in the macOS menu bar.',
    links: [{ label: 'Code', url: SHELF.repository }],
  },
  {
    name: POGO.name,
    logo: '/images/logos/pogo.webp',
    url: POGO.path,
    description: 'Keeps a connection back to campus compute open, so I can check experiments and collect results from wherever I am.',
    links: [{ label: 'Code', url: POGO.repository }],
  },
] as const;
