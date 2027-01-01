import { caseHeroes } from './case-heroes';
import { caseBy } from './site';

export const workMonitor = {
  widths: [960, 1440, 1920, 2560, 2880],
  sizes: '(max-width: 820px) 99vw, 66vw',
};

export const workPhone = {
  widths: [390, 780],
  sizes: '(max-width: 820px) 27vw, 18vw',
};

// Keep titles, screen assets and destinations in sync with the case studies.
export const workShowcase = [
  {
    slug: 'bear-claw-usa',
    tag: 'Website & label design',
    copy: 'We designed the labels and built a website where contractors can request a quote from the jobsite.',
  },
  {
    slug: 'carla-funk-photography',
    tag: 'Website & custom Studio',
    copy: 'We built a private Studio so Carla can update all 11 photo collections herself.',
  },
  {
    slug: 'the-lampstand-va',
    tag: 'Pro bono redesign',
    copy: 'We’re redesigning the site so families can find support and professionals can make a referral.',
  },
].map(({ slug, tag, copy }) => {
  const { desktop, mobile, imageDescription } = caseHeroes[slug];
  if (!desktop || !mobile) throw new Error('Missing Work showcase screens for ' + slug);
  return {
    title: caseBy(slug).title,
    href: '/work/' + slug + '/',
    tag,
    copy,
    desktop,
    mobile,
    imageDescription,
  };
});
