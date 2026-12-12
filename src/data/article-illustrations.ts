// One studio illustration leads the article. Any diagram in the body belongs to the lesson.
export type ArticleIllustration = { asset: string; alt: string };

// Use the same responsive candidates in the preload and the picture.
// Even the 1536px originals have at least two pixels per CSS pixel at the widest size.
export const articleHeroSizes = '(max-width: 600px) calc(100vw - 48px), (max-width: 835px) 92vw, (max-width: 959px) 768px, (max-width: 1439px) 43vw, 619px';
export const articleHeroWidths = [480, 720, 960, 1280];
export const articleImageQuality = 93;
export const articleCardSizes = '(max-width: 600px) calc(100vw - 48px), (max-width: 900px) 92vw, (max-width: 1439px) 31vw, 442px';
