import photos from '../data/blurb-photos.json';

type Entry = { width: number; height: number; base?: string; widths?: number[] };
export type BlurbPhoto = { src: string; srcset?: string; width?: number; height?: number };

// The blurb column is at most about 780px wide.
export const BLURB_PHOTO_SIZES = '(max-width: 850px) 92vw, 780px';

// The lighter copy of a photo, written by scripts/optimize-blurb-photos.mjs.
// A photo that has not been processed yet is shown from its original address.
export const blurbPhoto = (src = ''): BlurbPhoto => {
  const entry = (photos as Record<string, Entry>)[src];
  if (!entry) return { src };
  const { base, widths, width, height } = entry;
  if (!base || !widths) return { src, width, height };
  return {
    src: `${base}-${widths.at(-1)}.webp`,
    srcset: widths.map((size) => `${base}-${size}.webp ${size}w`).join(', '),
    width, height,
  };
};
