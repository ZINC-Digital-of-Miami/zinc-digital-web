export type CaseScreensPresentation = {
  slug: string;
  title: string;
  intro: string;
  kind?: 'website' | 'application';
  pages: Array<{
    key: string;
    title: string;
    url?: string;
    detail: string;
    images: { desktop?: string; tablet?: string; mobile?: string };
  }>;
};

export const caseScreens: Record<string, CaseScreensPresentation> = {
  'zinc-fusion-v16': {
    slug: 'zinc-fusion-v16',
    title: 'Inside the forecasting workspace.',
    intro: 'Four connected views from the application in development. Private figures are removed from these portfolio images.',
    kind: 'application',
    pages: [
      {
        key: 'dashboard',
        title: 'Market dashboard',
        detail: 'Soybean-oil futures, related markets, forecast probabilities and source intelligence in one workspace.',
        images: { desktop: 'fusion-v16-dashboard' },
      },
      {
        key: 'strategy',
        title: 'Procurement strategy',
        detail: 'Forecast checkpoints and purchasing scenarios connect market expectations with timing and cost exposure.',
        images: { desktop: 'fusion-v16-strategy' },
      },
      {
        key: 'legislation',
        title: 'Policy intelligence',
        detail: 'Government activity and source priority give procurement decisions their policy context.',
        images: { desktop: 'fusion-v16-legislation' },
      },
      {
        key: 'sentiment',
        title: 'Market sentiment',
        detail: 'Fund positioning, market mood and headline context sit alongside the price and forecast views.',
        images: { desktop: 'fusion-v16-sentiment' },
      },
    ],
  },
  "us-oil-solutions": {
    "slug": "us-oil-solutions",
    "title": "How the service works",
    "intro": "The website preview shows how a kitchen manager can explore the service, check the filtration process and choose an oil on desktop, tablet or phone.",
    "pages": [
      {
        "key": "home",
        "title": "Home",
        "url": "https://usos-website-blush.vercel.app/",
        "detail": "The homepage shows a technician at the fryer and gives managers a direct way to book a walkthrough.",
        "images": {
          "desktop": "case-uos-home-desktop",
          "tablet": "case-uos-home-tablet",
          "mobile": "case-uos-home-mobile"
        }
      },
      {
        "key": "filtration",
        "title": "Oil filtration",
        "url": "https://usos-website-blush.vercel.app/services/filtration/",
        "detail": "The service page walks through the three stages of on-site filtration.",
        "images": {
          "desktop": "case-uos-filtration-desktop",
          "tablet": "case-uos-filtration-tablet",
          "mobile": "case-uos-filtration-mobile"
        }
      },
      {
        "key": "oils",
        "title": "Our oils",
        "url": "https://usos-website-blush.vercel.app/oils/",
        "detail": "The oils page introduces StableMAX, SoyMAX and CanolaMAX alongside the delivery and pickup options.",
        "images": {
          "desktop": "case-uos-oils-desktop",
          "tablet": "case-uos-oils-tablet",
          "mobile": "case-uos-oils-mobile"
        }
      }
    ]
  },
  "the-lampstand-va": {
    "slug": "the-lampstand-va",
    "title": "From the homepage to Night of Hope",
    "intro": "Explore the new homepage in development, then see how the existing site presents the ministry, prevention education and Night of Hope.",
    "pages": [
      {
        "key": "preview",
        "title": "Website preview",
        "url": "https://the-lampstand.vercel.app/",
        "detail": "The proposed homepage puts a referral link beside the introduction to The Lampstand’s work.",
        "images": {
          "desktop": "lampstand-preview-desktop",
          "tablet": "lampstand-preview-tablet",
          "mobile": "lampstand-preview-mobile"
        }
      },
      {
        "key": "home",
        "title": "Existing homepage",
        "url": "https://www.thelampstandva.org/",
        "detail": "An introduction to the ministry, its services and ways to support its work.",
        "images": {
          "desktop": "case-lampstand-home-desktop",
          "tablet": "case-lampstand-home-tablet",
          "mobile": "case-lampstand-home-mobile"
        }
      },
      {
        "key": "education",
        "title": "Prevention education",
        "url": "https://www.thelampstandva.org/prevention-education/",
        "detail": "Information for schools, churches and community organizations.",
        "images": {
          "desktop": "case-lampstand-education-desktop",
          "tablet": "case-lampstand-education-tablet",
          "mobile": "case-lampstand-education-mobile"
        }
      },
      {
        "key": "night-of-hope",
        "title": "Night of Hope",
        "url": "https://www.thelampstandva.org/night-of-hope/",
        "detail": "Event information and ways for the community to participate.",
        "images": {
          "desktop": "case-lampstand-night-of-hope-desktop",
          "tablet": "case-lampstand-night-of-hope-tablet",
          "mobile": "case-lampstand-night-of-hope-mobile"
        }
      }
    ]
  },
  "straight-street-ministries": {
    "slug": "straight-street-ministries",
    "title": "Community connections, across screens",
    "intro": "The homepage, organization background and program information shown across desktop, tablet and mobile.",
    "pages": [
      {
        "key": "home",
        "title": "Home",
        "url": "https://www.straightstreet.org/",
        "detail": "The ministry’s mission, community programs and ways to get involved.",
        "images": {
          "desktop": "case-straight-street-home-desktop",
          "tablet": "case-straight-street-home-tablet",
          "mobile": "case-straight-street-home-mobile"
        }
      },
      {
        "key": "about",
        "title": "About",
        "url": "https://www.straightstreet.org/about/",
        "detail": "Background on the organization and its work with young people.",
        "images": {
          "desktop": "case-straight-street-about-desktop",
          "tablet": "case-straight-street-about-tablet",
          "mobile": "case-straight-street-about-mobile"
        }
      },
      {
        "key": "volunteer",
        "title": "Programs and volunteering",
        "url": "https://www.straightstreet.org/volunteer/",
        "detail": "Community programs, mentoring and opportunities to support the ministry.",
        "images": {
          "desktop": "case-straight-street-volunteer-desktop",
          "tablet": "case-straight-street-volunteer-tablet",
          "mobile": "case-straight-street-volunteer-mobile"
        }
      }
    ]
  },
};
