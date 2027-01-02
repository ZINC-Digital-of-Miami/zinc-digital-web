import type { GalleryItem } from '../components/CaseGallery.astro';

/** Extra evidence sections for case studies, rendered in order by CaseSections.astro. */
export type CaseSection =
  | { type: 'gallery'; id: string; kick: string; title: string; intro?: string; band?: 'white' | 'paper' | 'dark'; items: GalleryItem[] }
  | { type: 'compare'; id: string; kick: string; title: string; intro: string; before: string; after: string; beforeAlt: string; afterAlt: string; ratio: string; note: string }
  | { type: 'list'; id: string; kick: string; title: string; intro?: string; groups: { label: string; items: string[] }[]; note?: string };

export const caseSections: Record<string, { accent: string; sections: CaseSection[] }> = {
  'smoky-mountain-survival': { accent: '#ea5226', sections: [
    { type: 'compare', id: 'website', kick: '02 / Before & after', title: 'Twelve menu items.\nNow five.',
      intro: 'The old menu ran onto a second line, with food and water, apparel, solar and self-defense tools all competing for a click. The new one reads Home, About, Classes, Gear and Contact.',
      before: 'smoky-before-home', after: 'smoky-hero', beforeAlt: 'Smoky Mountain Survival’s earlier homepage with a two-line menu over a mountain sunrise', afterAlt: 'The ZINC-built homepage with Shop Gear and Get Training buttons beside a campfire photograph', ratio: '1903 / 880', note: 'The earlier website compared with the one ZINC built in spring 2022.' },
    { type: 'gallery', id: 'gear', kick: '03 / The store', title: 'Packs, tents\nand emergency kits.', intro: 'Gear has its own front page. Shoppers can go by men’s or women’s, pick a category, or head straight for the new survival packs.', band: 'paper', items: [
      { k: 'smoky-gear', label: 'Gear catalog', text: 'Categories first, then products with prices and options.', alt: 'Gear catalog page with men’s and women’s shops, category tiles and four survival packs', span: 6 },
      { k: 'smoky-home-gear', label: 'Camping gear on the homepage', alt: 'Homepage section introducing camping gear, with tents, backpacks and solar panels', span: 6 },
      { k: 'smoky-gear-kits', label: 'Power, school and firearm kits', alt: 'Three tall product panels for solar power kits, school and office survival kits and firearm parts', span: 12 } ] },
    { type: 'gallery', id: 'classes', kick: '04 / Training', title: 'Four ways\nto learn.', intro: 'Firearm, self-defense, emergency preparedness and wilderness classes each get a name and a picture, so nobody has to guess which one covers starting a fire.', items: [
      { k: 'smoky-classes', label: 'Training classes', alt: 'Training classes page listing firearm, emergency preparedness, self-defense and wilderness survival classes', span: 6, ratio: '5 / 4' },
      { k: 'smoky-survival', label: 'Survival training', alt: 'Survival training page with a list of topics beside a photograph of a spark landing on tinder', span: 6, ratio: '5 / 4' },
      { k: 'smoky-home-training', label: 'Training paths on the homepage', text: 'Military and law enforcement, women only, and range sessions.', alt: 'Three homepage panels for military and law enforcement, women only and range training', span: 12 } ] },
    { type: 'gallery', id: 'beyond', kick: '05 / Beyond the store', title: 'The same mountain,\nall the way down.', intro: 'The ridge line cut into each page banner returns above the footer. We also made the social graphics and set up the email templates.', band: 'dark', items: [
      { k: 'smoky-about', label: 'About the company', alt: 'About page with a banner photograph and a list of the company’s specialties', span: 6, ratio: '1640 / 924' },
      { k: 'smoky-facebook', label: 'Facebook cover', alt: 'Facebook cover reading Top Shelf survival training, gear and more, with a hiker on a mountain trail', span: 6 },
      { k: 'smoky-footer', label: 'Website footer', alt: 'Dark website footer with a mountain ridge edge, the bear logo, contact details and newsletter signup', span: 12 } ] },
  ] },
  'fraim-cawley-company': { accent: '#7aa5ca', sections: [
    { type: 'gallery', id: 'website', kick: '02 / Public website, January 2027', title: 'Six services.\nSix doors.', intro: 'Somebody selling a business needs a different page from somebody late on a return. The firm’s website still opens with “Take the Stress Out of Tax Time,” the line in ZINC’s design, and puts a box for each service right under it.', band: 'dark', items: [
      { k: 'fraim-taxes', label: 'Tax preparation', alt: 'Roanoke Tax Preparation Services page with a dark blue header and an Apply Now button', span: 6, ratio: '2880 / 1490' },
      { k: 'fraim-contact', label: 'Contact', alt: 'Contact page titled Let’s talk about what you need, beside an inquiry form', span: 6, ratio: '2880 / 1490' },
      { k: 'fraim-services', label: 'Services on the homepage', text: 'Tax preparation, exit planning, bookkeeping, business advisory, business valuation and forensic accounting.', alt: 'Six outlined service boxes with icons: tax preparation, exit planning, bookkeeping, business advisory, business valuation and forensic accounting', span: 12 },
      { k: 'fraim-company', label: 'About the firm', text: 'The firm’s public website, captured January 1, 2027. It has changed since ZINC’s original design.', alt: 'About page titled Make Your Small Business Flourish, beside two people working at a laptop', span: 12 } ] },
  ] },
  'andrew-neese': { accent: '#b99b3c', sections: [
    { type: 'gallery', id: 'website', kick: '02 / On the page', title: 'Meet the agent.\nThen sell the house.', intro: 'Homeowners hear from Andrew before they reach a form. The rest of the homepage answers what they ask next: how he sells, what past clients say and what to read before listing.', band: 'paper', items: [
      { k: 'andrew-video', label: 'A video introduction', text: 'A short summary and a route to list a house sit on either side. Phone numbers removed here.', alt: 'Homepage section with a video of Andrew Neese, an About Andrew button and a List Your House button', span: 12 },
      { k: 'andrew-seller', label: 'The message to sellers', alt: 'Section asking homeowners whether they want to sell quickly, beside a sold sign', span: 6 },
      { k: 'andrew-reviews', label: 'Client testimonials', alt: 'Three client testimonials with five-star ratings', span: 6 },
      { k: 'andrew-news', label: 'Real estate news', alt: 'Real estate news section with three articles about selling a home', span: 12 } ] },
    { type: 'list', id: 'pages', kick: '03 / The website', title: 'Seven places to go.', intro: 'The menu follows the order in which a seller tends to make up their mind.', groups: [
      { label: 'Get to know him', items: ['Home', 'About', 'Testimonials'] }, { label: 'Decide', items: ['FAQs', '30 to 60 Days Program', 'Market News'] }, { label: 'Act', items: ['Contact'] } ] },
  ] },
  'miami-tactical': { accent: '#d2232a', sections: [
    { type: 'gallery', id: 'logo-directions', kick: 'Logo design / Development', title: 'One crosshair.\nSeveral tries.', intro: 'The ring, its weight and its color all moved as the mark developed between November 2021 and January 2022. Each version had to hold up in a narrow website header.', band: 'dark', items: [
      { k: 'miami-logo-white', label: 'Ring crosshair, white', alt: 'Miami Tactical logo with a white ring crosshair', span: 6, ratio: '5 / 2', tone: 'dark', fit: 'contain' },
      { k: 'miami-logo-red', label: 'Ring crosshair, red', alt: 'Miami Tactical logo with a red ring crosshair', span: 6, ratio: '5 / 2', tone: 'dark', fit: 'contain' },
      { k: 'miami-logo-green', label: 'Double ring, green', alt: 'Miami Tactical logo in capitals with a green double-ring crosshair', span: 6, ratio: '5 / 2', tone: 'dark', fit: 'contain' },
      { k: 'miami-logo-square', label: 'Square version', alt: 'Miami Tactical name set across a large green crosshair', span: 6, ratio: '5 / 2', tone: 'dark', fit: 'contain' } ] },
  ] },
  'las-vegas-safety': { accent: '#c8102e', sections: [
    { type: 'gallery', id: 'category-pages', kick: 'Website / Category pages', title: 'A kitchen, a job site\nand a classroom.', intro: 'Restaurants, cleaning supplies, safety and training each opened with their own header. The shield and angled wordmark move from side to side to leave room for the photograph.', items: [
      { k: 'lvs-page-restaurants', label: 'Restaurant supplies', alt: 'Restaurant Supplies page with a server in the header photograph and the black shield', span: 6, ratio: '3058 / 1440' },
      { k: 'lvs-page-chemicals', label: 'Cleaning supplies', alt: 'Cleaning Supplies page with a white shield on a black panel at the right', span: 6, ratio: '3058 / 1440' },
      { k: 'lvs-page-safety', label: 'Safety supplies', alt: 'Safety Supplies page with CPR practice in the header photograph', span: 6, ratio: '3058 / 1440' },
      { k: 'lvs-page-training', label: 'Training', text: 'AED, BBP, CPR and OSHA classes beside an inquiry form.', alt: 'Training page listing AED, BBP, CPR and OSHA training next to a contact form', span: 6, ratio: '3058 / 1440' },
      { k: 'lvs-page-catalog', label: 'Inside the catalog', text: 'A branded band introduces the category before the products begin.', alt: 'Restaurant supply catalog with a pizza box and shield banner above cups, guest checks and paper rolls', span: 12 } ] },
    { type: 'gallery', id: 'cutout', kick: 'Product images / From cutout to banner', title: 'One bottle.\nTwo jobs.', intro: 'The same cutout can sit in the product grid or stand in front of the shield at the top of its category.', band: 'dark', items: [
      { k: 'lvs-isolating', label: 'Cutting out a product', text: 'A spray bottle partway through background removal.', alt: 'A spray bottle on a checkerboard showing its background removed', span: 4, ratio: '1 / 1' },
      { k: 'lvs-band-chemicals', label: 'The same bottle in its category banner', alt: 'Cleaning category banner with the spray bottle in front of the shield and vertical wordmark', span: 8, ratio: '2 / 1', pos: 'left' } ] },
    { type: 'list', id: 'after-launch', kick: 'Follow-up work / February 2025', title: 'Then the categories\ngrew up.', intro: 'In early 2025 the client asked for a catalog that matched how kitchens order.', groups: [
      { label: 'Reorganized', items: ['Hair nets in their own section', 'To-go items under Takeout Supplies', 'Foam containers and kraft boxes separated', 'Plainer category names'] },
      { label: 'Carried through', items: ['Redirects from the old addresses', 'New categories and products submitted to Google', 'Product descriptions, fonts and readability improved'] } ] },
  ] },
  'straight-street-ministries': { accent: '#ffe600', sections: [
    { type: 'gallery', id: 'programs', kick: 'Website / Programs', title: 'Ten ways in.\nOne page.', intro: 'Dinner on a Saturday night, a mentor in middle school, help for a young parent. The programs page puts every door on the same wall, with days and times where the ministry has them.', items: [
      { k: 'ss-programs', label: 'How to get involved', alt: 'Programs page titled How To Get Involved, Impact a Life, with ten program cards including mentoring, Saturday Nights and Parent Life', span: 12 } ] },
    { type: 'gallery', id: 'identity', kick: 'Website / Identity and contact', title: 'The road stripe\ncarries through.', intro: 'The black-and-yellow stripe under the name gives the Get Involved button its color. Program cards stay black, with a colored icon for each group.', band: 'paper', items: [
      { k: 'ss-logo', label: 'The ministry’s logo', alt: 'Straight Street logo with a crossroads above the name and a black-and-yellow road stripe below', span: 6, ratio: '5 / 2', fit: 'contain' },
      { k: 'ss-logo-white', label: 'On a dark background', alt: 'White outline version of the Straight Street logo', span: 6, ratio: '5 / 2', tone: 'dark', fit: 'contain' },
      { k: 'ss-pillars', label: 'Four parts of the mission', alt: 'Website band describing how the ministry supports young people physically, emotionally, intellectually and spiritually', span: 12 },
      { k: 'ss-contact', label: 'Contact', text: 'Phone, email and the street address come before the form.', alt: 'Contact page with phone, email, street address and the start of an inquiry form', span: 12 } ] },
  ] },
  'zinc-fusion-v16': { accent: '#32c5c8', sections: [
    { type: 'gallery', id: 'forecast-views', kick: 'Forecast / Design and development', title: 'Buy now,\nor wait?', intro: 'Three views work on that question over 30, 90 and 180 days. The levels and shading shown here are placeholders, not forecasts.', band: 'dark', items: [
      { k: 'fusion-gauge', label: 'The buying gauge', text: 'Design draft. Five bands run from hold off to buy ahead. Needles removed.', alt: 'Buying gauge with bands for hold off, buy later, buy as usual, buy sooner and buy ahead; needles and figures removed', span: 8 },
      { k: 'fusion-range', label: 'Where the price could settle', text: 'Design draft. Stress, expected and unlikely levels, with sample spacing.', alt: 'Chart of stress, expected and unlikely price levels at 30, 90 and 180 days; placeholder positions', span: 4 },
      { k: 'fusion-surface', label: 'The probability surface', text: 'Brighter rows mark the more likely price zones at one, three and six months. Sample shading.', alt: 'Heat map of likely price zones at one, three and six months; placeholder shading', span: 12 } ] },
    { type: 'list', id: 'questions', kick: 'Pages / One question each', title: 'What each page\nhas to answer.', intro: 'A page earns its place by answering something a buyer would ask out loud.', groups: [
      { label: 'Strategy', items: ['Should I buy more soybean oil now, or wait?', 'What is at stake?'] },
      { label: 'Policy', items: ['Is a government action about to move my cost?'] },
      { label: 'Sentiment', items: ['Is the market crowd pushing my cost up or down?'] } ], note: 'In development. No accuracy or savings claim is made here.' },
  ] },
  'meade-tractor': { accent: '#2f7d32', sections: [
    { type: 'gallery', id: 'locations', kick: 'Public directory / March 2022', title: 'Five states\non one map.', intro: 'Meade’s own location page shows why local search was the job. Farm and construction equipment share the map. London, Kentucky appears twice, with a different phone number each time.', band: 'paper', items: [
      { k: 'meade-locations-2022', label: 'Meade Tractor’s location page', text: 'The client’s public website, captured in March 2022.', alt: 'Meade Tractor location page with a map of farm and construction locations beside a list of towns', span: 12 } ] },
    { type: 'list', id: 'towns', kick: 'Farm & home / Construction', title: 'Every one of these\nis a search.', intro: 'The towns listed on that page in March 2022.', groups: [
      { label: 'Kentucky', items: ['Bowling Green', 'Danville', 'Georgetown', 'Harlan', 'Hazard', 'London', 'Louisville', 'Mount Sterling', 'Paris', 'Richmond', 'Somerset'] },
      { label: 'Tennessee', items: ['Chattanooga', 'Greeneville', 'Johnson City', 'Kingsport', 'Knoxville', 'Nashville'] },
      { label: 'Virginia', items: ['Abingdon', 'Christiansburg', 'Wytheville'] },
      { label: 'North Carolina & West Virginia', items: ['Mills River', 'Bluefield'] } ], note: 'The 23 dealerships described above come from a 2018 dealer report. This list is from 2022.' },
  ] },
  'general-shale': { accent: '#b3282d', sections: [
    { type: 'gallery', id: 'public-site', kick: 'Public website / 2022 and 2024', title: 'Where the search\nends up.', intro: 'Thin masonry holds a place in General Shale’s main menu, next to brick. Someone who remembers a wall from a magazine still needs the product’s name to get there.', band: 'paper', items: [
      { k: 'shale-home-2024', label: 'September 2024', alt: 'General Shale homepage in September 2024 with Thin Masonry in the main menu', span: 6, ratio: '3 / 2' },
      { k: 'shale-home-2022', label: 'April 2022', alt: 'General Shale homepage in April 2022 with Thin Masonry in the main menu', span: 6, ratio: '3 / 2' } ] },
  ] },
  'ballad-health': { accent: '#007f83', sections: [
    { type: 'gallery', id: 'public-site', kick: 'Public website / After the merger', title: 'Find a doctor.\nFind a location.', intro: 'Patients arrive with a symptom, a name or a town. Ballad Health’s later homepage gives each of those its own route in the menu.', items: [
      { k: 'ballad-home-care', label: 'Virtual visits', text: 'Ballad Health’s public website. Capture undated.', alt: 'Ballad Health homepage promoting online visits, with Find a Doctor and Locations in the menu', span: 6, ratio: '1326 / 730' },
      { k: 'ballad-home-2022', label: 'March 2022', text: 'Ballad Health’s public website.', alt: 'Ballad Health homepage in March 2022 with Wait Times, Find a Doctor and Locations in the menu', span: 6, ratio: '1326 / 730' } ] },
  ] },
};
