export const COVER_WIDTH = 1086;
export const COVER_HEIGHT = 1448;

export type CoverSet = {
  stem: string;
  alt?: string;
  cardAvif: string;
  cardWebp: string;
  heroAvif: string;
  heroWebp: string;
  width: number;
  height: number;
};

const coverSet = (stem: string, alt?: string): CoverSet => ({
  alt,
  stem,
  cardAvif: `/images/covers-opt/${stem}-card.avif`,
  cardWebp: `/images/covers-opt/${stem}-card.webp`,
  heroAvif: `/images/covers-opt/${stem}-hero.avif`,
  heroWebp: `/images/covers-opt/${stem}-hero.webp`,
  width: COVER_WIDTH,
  height: COVER_HEIGHT,
});

const RESEARCH_ARTWORK: Record<string, CoverSet> = {
  ahuja2027continuationanchoring: coverSet("research-continuation-anchoring", "Three overlapping brick-red ink impressions repeat the same small cutout across a pale diagonal stripe."),
  dwivedi2027latentslots: coverSet("research-latent-thinking-slots", "Two sage impressions repeat the same shapes while a dark pine band sweeps past them."),
  ahuja2027scambranch: coverSet('research-scambranch'),
  ahuja2027doubtbench: coverSet('research-doubtbench'),
  ahuja2026icfd31k: coverSet('research-icfd31k'),
  ahuja2026scopebenchpr: coverSet('research-scopebench-pr'),
  ahuja2026retrieval: coverSet('research-temporal-retrieval'),
};

const WRITING_ARTWORK: Record<string, CoverSet> = {
  'bits-of-trust-the-elegance-of-aes': coverSet('writing-aes'),
  art: coverSet('writing-android-runtime'),
  'comprehensive-arch-linux-guide': coverSet('writing-arch-linux-guide'),
  'getting-started-at-bloc-architecture': coverSet('writing-bloc-introduction'),
  'getting-cracked-at-clean-and-bloc-architecture': coverSet('writing-clean-bloc'),
  'go-beneath-the-abstraction-building-interactive-uis-with-fernkit': coverSet('writing-fernkit'),
  'resource-management-with-probabilistic-scheduling-in-the-context-of-linux':
    coverSet('writing-linux-scheduling'),
  'towards-the-modern-transformer-architecture': coverSet('writing-modern-transformer'),
  'building-rosenblatts-perceptron-from-scratch-a-comprehensive-technical-deep-dive':
    coverSet('writing-perceptron-flutter'),
  'shamirs-secret-sharing-scheme-and-multi-party-computation':
    coverSet('writing-shamir-secret-sharing'),
  'your-hardest-hello-world-text-rasterization-1': coverSet('writing-text-rasterization'),
  'you-dont-know-websockets-yet': coverSet('writing-websockets'),
};

export const paperArtwork = (slug: string) => RESEARCH_ARTWORK[slug];

export const writingArtwork = (slug: string) => WRITING_ARTWORK[slug];

const BLURB_ARTWORK: Record<string, CoverSet> = {
  'i-have-it-in-writing': coverSet('blurb-i-have-it-in-writing-v2'),
  'i-miss-college': coverSet('blurb-i-miss-college'),
  'health-update': coverSet('blurb-health-update'),
  'fern': coverSet('blurb-fern'),
  'iclr-2026-rio-de-janeiro': coverSet('blurb-rio-iclr-2026'),
  'cisco-interview': coverSet('blurb-cisco-interview'),
  'my-ijcai-ecai-2026-and-germany-experience-in-bremen': coverSet('blurb-ijcai-ecai-2026-bremen-v2'),
};

export const blurbArtwork = (slug: string) => BLURB_ARTWORK[slug];
