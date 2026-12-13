// One studio illustration leads the article. Any diagram in the body belongs to the lesson.
export type ArticleIllustration = { asset: string; alt: string };

// Use the same responsive candidates in the preload and the picture.
// Show the full composition across the article column, including the edges of documents and screens.
export const articleHeroSizes = '(max-width: 600px) calc(100vw - 48px), (max-width: 1439px) 92vw, 1324px';
export const articleHeroWidths = [480, 720, 960, 1280];
export const articleImageQuality = 93;
export const articleCardSizes = '(max-width: 600px) calc(100vw - 48px), (max-width: 900px) 92vw, (max-width: 1439px) 31vw, 442px';
