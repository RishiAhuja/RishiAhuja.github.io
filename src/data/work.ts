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

// Shareable detail pages; there is deliberately no public work directory.
export const workEntries = [POGO, SHELF] as const;
