import { businessIntelligenceLine, businessIntelligenceDescription, businessIntelligenceQuestions } from './business-intelligence.ts';
import { authoredArticles } from './article-library.ts';
import { authors, authorPath } from './authors.ts';
import { categoryEditorial } from './blog-categories';
import { pageEditorial } from './page-editorial.ts';
// site.ts — the redesign's data layer. Replaces the parts of mockup.ts that the
// Oct 2026 redesign changed (services copy, cases, clients with logos,
// case assets, layer copy and legal copy). Articles use the canonical library.
import siteAssets from './assets.site.json';
import { privacyApproved, termsApproved } from './legal';
import { articleEditorial } from './article-editorial';

export const SITE = 'https://www.zincdigital.co';
export const EMAIL = 'hello@zincdigital.co';
// Footer "Admin" link (design: ZINC Site footer). /admin/ is an on-demand (server) route guarded by middleware.
export const ADMIN_PATH: string | null = '/admin/';
export const SOCIAL = [
  ['Facebook', 'https://www.facebook.com/zincdigitalofmiami'],
  ['Instagram', 'https://www.instagram.com/zincdigitalofmiami/'],
  ['X', 'https://x.com/zincdigitalmia'],
  ['LinkedIn', 'https://www.linkedin.com/company/zinc-digital-of-miami/'],
] as const;
export const STUDIOS = [
  { id: 'miami', name: 'Miami', street: '1900 N Bayshore Dr', city: 'Miami', zip: '33132' },
  { id: 'panama-city', name: 'Panama City', street: '97 Oak Ave, Suite 7', streetLabel: '97 Oak Ave Suite 7', city: 'Panama City', zip: '32401' },
] as const;

export type Layer = 'Build' | 'Demand' | 'Intelligence';
export const layers: Layer[] = ['Build', 'Demand', 'Intelligence'];

type Asset = { src: string; width: number; height: number };
export const assets: Record<string, Asset> = siteAssets as Record<string, Asset>;
export const asset = (key: string): Asset => {
  const a = assets[key];
  if (!a) throw new Error('Unknown asset key: ' + key);
  return a;
};

export type Service = {
  slug: string; title: string; layer: Layer; line: string; deliverables: string[];
  cadence: string; owns: string; reported: string; questions: [string, string][]; related: string[]; caseSlug?: string;
};
export const services: Service[] = [
  {slug:'shopify',title:'Shopify Ecommerce',layer:'Build',line:'A storefront built around the way your customers buy.',deliverables:['Store design and theme development','Product, collection and menu structure','Checkout and app setup','Speed and accessibility checks'],cadence:'We agree on a list of changes in priority order, release them in batches and review the results with you.',owns:'Your store, your product data and the approved theme code. App subscriptions stay between you and the app makers.',reported:'What changed in the store, next to conversion rate, order value and revenue. We say when we can’t tell which change caused a sale.',questions:[['Why do people visit our store and leave without buying?','Follow one shopper. If they never add anything to the cart, look at the product page: the photos, the price and what shipping costs. If they add it and then leave, look at checkout. We find the step where people stop and fix that before we redesign anything.'],['Do we need a custom theme, or will a bought one do?','A bought theme is fine for plenty of stores. Custom work earns its cost when customers need something the theme can’t show, such as a fitting guide, a bundle or wholesale prices.'],['Which of our apps can we get rid of?','Start with the ones that do the same job, then the ones nobody remembers installing. Check your theme afterward, because some apps leave code behind when you remove them.'],['What goes wrong when a store moves to Shopify?','Page addresses usually change, so old links need redirects. Customers may have to sign in a different way. Plan for both before the move, along with reviews, discounts and order history.']],related:['shopping-ads','web-design','business-intelligence']},
  {slug:'web-design',title:'Web Design',layer:'Build',line:'A website that explains what you do and makes it easy to get in touch.',deliverables:['Site structure and page design','Development for phones, tablets and desktops','Page content and inquiry forms','Accessibility and page-speed checks'],cadence:'You review the content plan, the design and the finished pages before launch.',owns:'The approved site code, the domain and your original content.',reported:'How fast the pages load, which pages people land on and how many go on to contact you.',questions:[['How do we know the website is the problem?','Compare how many people visit with how many get in touch. Plenty of visitors and few calls points to the site. If hardly anyone visits, a new design won’t help until more people can find you.'],['Will a redesign hurt our Google rankings?','It can. The usual cause is avoidable: pages get deleted or renamed and nobody redirects the old address. Before design starts, we list the pages that bring people in and plan which ones keep their address and which ones need a redirect.'],['Our last agency controls our domain. What now?','Find out whose name is on the registration. If it’s yours, you can move it. If it’s theirs, get the transfer agreed in writing before the contract ends. Do this before you pay anyone for a new site.'],['Can we update the site ourselves afterward?','Tell us what changes often, such as prices, hours or photos, and we’ll plan the editing around that. Carla Funk wanted to finish a shoot and update her site herself, so we built her a Portfolio Studio to do it.']],related:['seo','local-seo','apps'],caseSlug:'us-oil-solutions'},
  {slug:'apps',title:'Apps',layer:'Build',line:'Software built around a job your team does every day.',deliverables:['A map of the job and the records it uses','Screens and user permissions','Connections to the systems you approve','Testing with real tasks, and training'],cadence:'We build one working part first. Your team uses it, and then we agree on what comes next.',owns:'Your business data and the code or workspace agreed in the scope. Some platforms have their own license terms.',reported:'How many jobs get finished in the app, where people get stuck and the measures you asked for.',questions:[['Should we build an app or buy software?','Buy it if a product already does the job the way you work. Think about building when you pay for three tools and still keep the real record in a spreadsheet.'],['What if our staff won’t use it?','That usually means it’s slower than what they do now. We start with the people who do the job and test the first version on their real work, on the phone or computer they’ll use.'],['Does it have to go in the App Store?','Often not. An app that runs in the browser works on most phones and updates without a download. You need the App Store when customers will look for you there, or when the app needs something a browser can’t do.'],['Who fixes it after launch?','Settle that before anyone starts building. Software needs updates, and the systems it connects to will change. Your agreement should name who handles fixes, hosting and new requests.']],related:['web-design','business-intelligence','shopify'],caseSlug:'us-oil-solutions'},
  {slug:'seo',title:'SEO',layer:'Demand',line:'Help people find the pages that bring you business.',deliverables:['A technical audit and a ranked repair list','A plan matching pages to what people search for','Recommendations for page content','Checks on which pages Google has indexed and who visits them'],cadence:'A ranked list of technical and content work, with a regular review of what’s done and what changed.',owns:'Your search accounts, your content and the approved changes to your site.',reported:'Where you appear in search, visits to the pages that matter and qualified inquiries. We note seasonal swings.',questions:[['Why does a competitor with a worse website outrank us?','Google isn’t scoring the design. Their page may answer the search more directly, or more sites may link to it. Pick one search and put the two pages side by side. Look for what theirs answers and yours doesn’t.'],['Our traffic dropped. What happened?','Check the date it started and which pages lost visits. If it’s one page, start there. If the whole site fell on the same day, look for a site change, a tracking fault or a Google update. Don’t rewrite anything until you know which.'],['Is SEO still worth paying for now that AI answers everything?','Yes, if people search before they buy from you. A simple fact may never earn a click now, but someone comparing stores or suppliers still wants to look at them first. Google also says its AI answers rely on the same basics as search: pages it can read that answer the question.'],['How will we know you’re doing anything?','Ask for dates. You should be able to see what changed, on which page, when it went live and what Google has done with it since. A line going up on a chart doesn’t tell you any of that.']],related:['web-design','ai-search-optimization','business-intelligence'],caseSlug:'ballad-health'},
  {slug:'local-seo',title:'Local SEO',layer:'Demand',line:'Help people nearby find the right location.',deliverables:['A review of every location and its Google Business Profile','Pages for the places you serve','Matching business details across listings','Tracking for local searches and inquiries'],cadence:'We work through locations in priority order and check the profiles regularly.',owns:'Your business profiles, your location pages and access to your listings.',reported:'Where each location shows up, and the inquiries it brings. Taps and clicks are counted separately from real leads.',questions:[['Why does a competitor show up on Maps and we don’t?','Google looks at how well your profile matches the search, how far away the person is and how well known you are. You can’t move the building. You can fix the category, services and hours, and ask real customers for reviews.'],['Can we pay Google to rank higher on the map?','No. Google says there’s no way to pay for a better local ranking. You can buy ads that appear in Maps, but those are labeled as ads.'],['One of our locations ranks and the others don’t. Why?','Compare their profiles side by side: the main category, services, hours and reviews. Then compare the pages they link to. Look at who else is nearby too, because a small town and a big city aren’t the same contest.'],['What should we do about a bad review?','Answer it, briefly and politely. The next customer will read both. Report it only if it breaks Google’s rules, such as spam or a fake review. Disagreeing with it isn’t enough to get it taken down.']],related:['seo','web-design','google-search-ads'],caseSlug:'meade-tractor'},
  {slug:'ai-search-optimization',title:'AI Search Optimization',layer:'Demand',line:'Give Google and AI tools clear, accurate facts about your business.',deliverables:['A check of your business details across the web','Pages that answer customer questions directly','A check that search and AI tools can read your site','A record of what AI tools say about you'],cadence:'We agree on a list of customer questions and check the answers on a regular schedule.',owns:'Your published content, the research and the record of results.',reported:'Which answers mention or link to you, for the questions we checked and on the dates we checked them.',questions:[['Why does ChatGPT mention our competitor and not us?','It draws on what’s been published. If their site and reviews say plainly what they do and yours don’t, there’s less about you to use. The answer also changes from one try to the next, so ask more than once.'],['Is this just SEO with a new name?','For Google, mostly. Google says you don’t need special files or code to appear in its AI answers. The part that’s different is the checking. We ask AI tools the questions your customers ask and record what they say about you.'],['ChatGPT has our details wrong. Can you fix that?','Nobody can edit the answer directly. We look for where the wrong detail is published, such as an old listing or an out-of-date page, and work on correcting it there. Then we ask again.'],['Do people really find businesses this way?','Some do. Google shows AI answers in its normal search results, so people see them without opening a chatbot. To find out how many of your customers do, put “How did you hear about us?” on your form and ask on the phone too.']],related:['seo','web-design','business-intelligence']},
  {slug:'google-search-ads',title:'Google Search Ads',layer:'Demand',line:'Show the right ad to someone searching for what you sell.',deliverables:['A review of your campaigns and tracking','Keywords and ads grouped by what people want','Landing pages that match the ad','Search-term and budget reviews'],cadence:'Regular checks on search terms, bids and conversions, with reports on a schedule we agree on.',owns:'The ad account, the billing and the conversion records.',reported:'What you spent, the qualified inquiries it brought and the revenue we can trace. We state how long after a click a sale still counts.',questions:[['We get clicks but no calls. Why?','Read the list of searches that triggered your ads. If they’re the wrong searches, the ads need fixing. If they’re the right ones, open the landing page on your phone and try to call yourself.'],['Should we pay for ads on our own name?','Search your name and see who’s there. If competitors’ ads sit above you, it may be worth paying. If nobody else is bidding, you may be buying customers who were already on their way.'],['Google keeps telling us to raise the budget. Should we?','Not because a recommendation says so. Raise it when the ads bring customers you want at a cost you can live with, and you’re missing searches because the budget runs out.'],['If we leave, do we keep the account?','Yes. The account and its history are yours. Whoever runs your ads now, check today that you have admin access. It’s harder to sort out after you’ve left.']],related:['web-design','local-seo','business-intelligence'],caseSlug:'summit-marine-development'},
  {slug:'shopping-ads',title:'Shopping / Merchant Center Ads',layer:'Demand',line:'Get your products onto Google with the right price, photo and stock.',deliverables:['A review of Merchant Center and your product feed','Fixes for rejected or limited products','Shopping campaign setup','Results by product'],cadence:'Regular checks on the product feed and the campaigns, on a schedule we agree on.',owns:'Merchant Center, your product data, the ad accounts and the billing.',reported:'Which products can show, what you spent and the sales credited to the ads, next to your stock levels.',questions:[['Why did Google reject our products?','Merchant Center lists the reason for each one. It could be a price that doesn’t match your site, a missing detail or a policy problem. Read the reason before you edit the whole catalog, because each one needs a different fix.'],['Should we let Google run everything automatically?','You can. Performance Max places your ads across Google, including YouTube, Gmail and Maps. Standard Shopping stays with product ads and gives you more control. If you use both, decide which products go where before you start.'],['Which products shouldn’t we advertise?','The ones that lose money once you count the click. Take the price, then subtract the product, shipping, fees and returns. Whatever’s left has to pay for the ad.'],['What happens to our ads when we change prices?','Google needs the new price too. If the price in your product feed doesn’t match your site, the ad can be wrong or the product can be rejected. Check the timing before every sale, and again when it ends.']],related:['shopify','google-search-ads','business-intelligence']},
  {slug:'social-ads',title:'Social Ads (Meta)',layer:'Demand',line:'Facebook and Instagram ads, judged by what people do after the click.',deliverables:['A review of your Meta account and tracking','Campaign and audience setup','A plan for testing creative','Reviews of delivery and sales'],cadence:'We test new creative on a regular rhythm and review how the ads are running.',owns:'The ad accounts, your business assets and the approved creative.',reported:'What you spent, who saw the ads and the sales or inquiries Meta credits to them, next to your own numbers.',questions:[['Should we just boost our posts?','Boosting is fine when you want more people to see a post. For sales or leads, use Ads Manager. It gives you more control over the goal, the audience and what you test.'],['Our ads worked, then they stopped. What changed?','Check whether the same people keep seeing the same ad, whether someone edited the campaign, whether the price or offer changed and whether your website still records sales. A new ad only fixes the first one.'],['Why does Meta report more sales than our store?','Meta takes credit when someone saw or clicked an ad within a set number of days before buying, even if an email brought them back. Your store counts the order once. Use the store’s number to decide whether you made money.'],['Do we need a professional video shoot?','Not to start. Clear phone footage of someone using the product is enough for a first test. Spend money on production once you know which message people respond to.']],related:['shopify','tiktok-ads','business-intelligence'],caseSlug:'summit-marine-development'},
  {slug:'tiktok-ads',title:'TikTok Ads',layer:'Demand',line:'TikTok ads, judged by the business they bring.',deliverables:['A review of your account and tracking','Campaign setup and a plan for testing videos','Checks for videos that have worn out','Reports on what happened after the click'],cadence:'We check videos and delivery as often as the campaign’s size calls for.',owns:'The ad account, your business assets and your original videos.',reported:'What you spent, who saw the ads, the actions they took and the purchase value when your store can confirm it.',questions:[['Are our customers even on TikTok?','Don’t guess from their age. Search TikTok for your product and the problem it solves, then read the comments. If nobody’s talking about either one, spend the money somewhere else first.'],['Do we have to be on camera?','No. Show the product doing its job, answer the question customers always ask or film how it’s made. If someone does talk, it doesn’t have to be the owner.'],['Can we use a trending song in our ad?','Probably not. Ads need music that’s cleared for commercial use, and a song being popular on TikTok doesn’t clear it. TikTok has a Commercial Music Library for businesses.'],['We got lots of views and no sales. What now?','See how many people clicked. If hardly anyone did, the video entertained them but didn’t sell the product. If they clicked and left, check that the page shows the same product and price as the video, and that it loads quickly.']],related:['social-ads','shopify','business-intelligence']},
  {slug:'business-intelligence',title:'Business Intelligence',layer:'Intelligence',line:businessIntelligenceLine,deliverables:['Source and metric definition','Data ingestion and reconciliation','Dashboards and reporting workflows','Freshness and exception checks'],cadence:'Refresh schedules matched to source availability and decision needs.',owns:'Agreed reporting code, metric definitions and business data.',reported:'Source lineage, freshness and reconciled business measures with known gaps visible.',questions:businessIntelligenceQuestions,related:['apps','shopify','shopping-ads'],caseSlug:'zinc-fusion-v16'},
];

export const layerMeta: Record<Layer, { kick: string; line: string; body: string; second: string; secondTitle: string }> = {
  Build: { kick: 'Layer 01 / Build', line: 'What your customers and staff use.', body: 'The store, the website or the app. We test it before you send people to it, then hand it over so your team can run it.', second: 'How it runs', secondTitle: 'Four steps, with your review.' },
  Demand: { kick: 'Layer 02 / Demand', line: 'Reach customers ready to act.', body: 'Search, AI answers and paid ads. We send people to the pages where they can buy or ask for a quote, then report the business that came from it.', second: 'How we measure', secondTitle: 'What gets counted.' },
  Intelligence: { kick: 'Layer 03 / Intelligence', line: 'The numbers behind the next decision.', body: 'Source lineage, freshness and reconciled measures in one view. Known gaps stay visible instead of being smoothed over.', second: 'The readout', secondTitle: 'Every number carries its source.' },
};
export const contract: [string, string][] = [['We count', 'Qualified inquiries, orders and the revenue we can trace.'], ['We don’t count', 'Clicks or views on their own, or a platform’s totals that nobody has checked.'], ['We tell you', 'How long after an ad a sale still counts, what the season did and what the data can’t show.']];
export const readout: [string, string][] = [['Source', 'Named per metric, with lineage back to the system of record'], ['Freshness', 'Defined per source. A recent screen refresh is not recent data'], ['Owner', 'A person agreed before the dashboard exists'], ['Known gaps', 'Listed on the report, not hidden behind a total']];

export type Case = {
  slug: string; title: string; line: string; url: string; layers: Layer[]; situation: string;
  location: string; timeline: string; scope: string; receipts: string[]; challenge: string[]; approach: string[]; results: string[];
  before: string | null; brand: string[]; quote: { text: string; who: string; org: string } | null;
  work: Record<Layer, string>; hero: string; images: string[]; services: string[]; next: string;
  relatedSites?: {label:string;url:string}[];
  client?: string; contextLabel?: string; heroLabel?: string; application?: boolean; nonprofit?: boolean;
};
export const cases: Case[] = [
  {slug:'carla-funk-photography',title:'Carla Funk Photography',line:'A photography website with eleven collections and a custom Portfolio Studio.',url:'https://www.carlafunkphotography.com/',layers:['Build'],situation:'We built Carla’s first site in 2025. For the next version she wanted to be able to finish a shoot, choose her favorite photographs and update the site herself.',location:'Southwest Virginia',timeline:'2025 website · November 2026 launch',scope:'Web design · Custom Portfolio Studio',receipts:[],challenge:[],approach:[],results:[],before:null,brand:[],quote:null,work:{Build:'Portfolio website and custom software for photo uploads, gallery editing and publishing.',Demand:'',Intelligence:''},hero:'carla-home-live-desktop',images:[],services:['web-design','apps'],next:'ballad-health'},
  {slug:'ballad-health',title:'Ballad Health',line:'Enterprise SEO through the 2018 healthcare merger. Thousands of pages.',url:'https://www.balladhealth.org/',layers:['Demand'],situation:'During Ballad Health’s 2018 merger, thousands of pages from two regional health systems were part of the same search assignment. Kirk Musick managed the enterprise SEO work.',location:'Appalachian Highlands',timeline:'2018 merger',scope:'Enterprise SEO · Merger SEO management',receipts:[],challenge:[],approach:[],results:[],before:null,brand:[],quote:null,work:{Build:'',Demand:'Enterprise SEO for the 2018 merger, spanning thousands of pages.',Intelligence:''},hero:'ballad-logo',images:[],services:['seo'],next:'meade-tractor'},
  {"slug": "meade-tractor", "title": "Meade Tractor", "line": "Local SEO and Google Maps optimization for 23 dealerships.", "url": "https://meadetractor.com/", "layers": ["Demand"], "situation": "When a tractor breaks down, the owner has two questions. Who has the part, and how far do I have to drive? Meade Tractor asked ZINC to help customers find the right dealership across 23 locations.", "location": "Equipment dealerships", "timeline": "", "scope": "Multi-location SEO · Google Maps", "receipts": [], "challenge": [], "approach": [], "results": [], "before": null, "brand": [], "quote": null, "work": {"Build": "", "Demand": "Local visibility and Google Maps optimization across 23 locations.", "Intelligence": ""}, "hero": "meade-tractor-logo", "images": [], "services": ["local-seo", "seo"], "next": "general-shale"},
  {"slug": "general-shale", "title": "General Shale", "line": "Helping General Shale introduce Thin Brick through articles, technical SEO and KPI reporting.", "url": "https://generalshale.com/", "layers": ["Demand"], "situation": "We helped General Shale bring Thin Brick to market. The work combined article and publication marketing with technical SEO and reporting on key performance indicators.", "location": "National", "timeline": "", "scope": "Brand publishing · Technical SEO · KPI reporting", "receipts": [], "challenge": [], "approach": [], "results": [], "before": null, "brand": [], "quote": null, "work": {"Build": "", "Demand": "Articles, publication marketing, technical SEO and KPI reporting for Thin Brick.", "Intelligence": ""}, "hero": "general-shale-logo", "images": [], "services": ["seo"], "next": "ballad-health"},

  {slug:'us-oil-solutions',title:'U.S. Oil Solutions',relatedSites:[{label:'Historical website · September 2022 archive',url:'https://web.archive.org/web/20220930171133/https://www.usoilsolutions.com/'},{label:'Second website · in progress',url:'https://usos-website-blush.vercel.app/'}],line:'A new public website in development. A separate operations app for technicians and supervisors.',url:'https://usoilsolutions.com/',layers:['Build','Demand','Intelligence'],situation:'A Las Vegas restaurant deciding who should handle its fryer oil needs to know what the service covers. The technician arriving for a scheduled visit needs to know which fryers to service and what happened last time. We built the public site for the first question and a separate operations app for the second.',location:'Las Vegas, NV',timeline:'First website delivered · Operations app 2024–2025 · Second website in progress',scope:'Public website · SEO · Separate technician and supervisor app · App reporting · Second website in progress',receipts:[],challenge:['Restaurants need to understand filtration, delivery and collection before choosing a service.','Technicians need restaurant assignments, service schedules and a history for each fryer.','Supervisors need to coordinate on-call visits, special tasks and unresolved issues.'],approach:['Built service pages around fryer-oil management, filtration, fresh-oil products and used-oil pickup, with clear paths to make an inquiry.','Developed commercial search content around Las Vegas restaurant oil-management questions and service needs.','Built an app where supervisors assign visits by restaurant group, reschedule work and follow up on issues. Technicians check in, see each fryer’s oil type and replacement threshold, take photos and log the service. Supervisors can review those records and checkouts in the visit report.','A second website is in progress, organizing filtration, top-offs, delivery, oil changes, used-oil collection and reporting around one service program.'],results:[],before:null,brand:['uos-archive-logo'],quote:{text:'ZINC Digital delivered a fully functional and sleek website on time. The team communicated via email, text, and phone all hours of the day. Their attention to detail was exceptional, and they were always a pleasure to work with.',who:'Chris Stacy',org:'U.S. Oil Solutions'},work:{Build:'The public website explains oil-management services and products. A separate operations app connects restaurant schedules, technician assignments, fryer histories and supervisor controls.',Demand:'Las Vegas service content addresses fryer management, oil filtration, fresh-oil delivery and used-oil pickup.',Intelligence:'Operational reports are built into the service app, alongside visit records, check-ins and fryer-service histories.'},hero:'uos-second-site-desktop',images:['uos-current-technicians-desktop','uos-current-technicians-mobile','uos-current-schedule-mobile','uos-current-groups-mobile','uos-current-fryers-desktop','uos-current-fryers-mobile','uos-current-oncall-desktop','uos-current-oncall-mobile','uos-current-menu-mobile','uos-current-special-mobile','uos-second-site-desktop','uos-second-site-mobile'],services:['web-design','seo','apps'],next:'las-vegas-safety'},
  {"slug": "las-vegas-safety", "title": "Las Vegas Safety & Supply", "line": "The original ZINC website, multiple logo builds, manually prepared product imagery and extensive custom design for Las Vegas Safety & Supply.", "url": "", "location": "Las Vegas, NV", "timeline": "2024\u20132025", "scope": "Original website \u00b7 Catalog and product imagery \u00b7 Multiple logo builds \u00b7 Custom site cards \u00b7 Launch collateral", "layers": ["Build", "Demand"], "situation": "ZINC rebuilt the storefront and developed an extensive set of brand, product and website graphics.", "receipts": ["Every product image manually upscaled and its background removed", "Multiple logo builds and custom cards beyond scope at no extra charge", "Christmas Eve in the office to meet project deadlines"], "challenge": [], "approach": [], "results": [], "before": "lvs-case-before", "brand": ["lvs-logo-black", "lvs-brand-1", "lvs-brand-3"], "quote": null, "work": {"Build": "Original ecommerce website, catalog-image preparation, logo development, custom cards and launch materials.", "Demand": "Product content and search work for the wholesale catalog.", "Intelligence": ""}, "hero": "lvs-case-devices-restaurant", "images": ["lvs-case-devices-restaurant", "lvs-case-devices-safety"], "services": ["web-design", "seo"], "next": "miami-tactical"},
  {slug:'summit-marine-development',title:'Summit Marine Development',line:'Seawalls, docks and waterfront construction made easier to find and understand.',url:'',location:'Panama City, FL',timeline:'Past engagement · Began June 2024',scope:'Site rebuild · Rebrand · Local SEO · Google, LSA and Meta ads',layers:['Build','Demand'],situation:'Summit Marine Development builds and repairs seawalls, docks and retaining walls around Panama City. When we began working together in June 2024, a property owner searching for a seawall contractor had no Summit website or listing to visit.',receipts:['Page-one visibility reported for the core search terms during the engagement','Higher click-through rates and lower costs reported against the incumbent’s ads'],challenge:['Introduce a marine contractor without an established local search presence.','Compete for attention in a waterfront market with an established provider.','Give property owners enough information about a major repair to request an estimate.'],approach:['Built a site around seawalls, docks and retaining-wall services, using waterfront project imagery and clear estimate-inquiry paths.','Created a marine-construction identity, logo and supporting graphics that connect the company’s waterfront work with its online presence.','Developed local search and service content around seawall repair and dock construction in Panama City and the surrounding waterfront market.','Ran Google Ads and Local Services Ads for customers searching for waterfront contractors.','Meta campaigns built and tested to expand local awareness and recognition.'],results:['Summit had separate service content for dock construction and seawall repair, with an estimate request available from the site.','The same marine identity carried through the website, local search work and ads. The dock and seawall ads each spoke to the specific job the owner had in mind.'],before:null,brand:['smd-cover','smd-hero','smd-brand-book','smd-logo-concepts'],quote:null,work:{Build:'Site rebuild and complete brand identity for a marine construction company.',Demand:'Local SEO and ads on Google and Meta for Panama City waterfront projects.',Intelligence:'Reporting scope not part of this engagement.'},hero:'smd-devices',images:['smd-brand-book','smd-dock-ad-previews','smd-seawall-ad-previews','smd-home-1'],services:['web-design','local-seo','google-search-ads','social-ads'],next:'zinc-fusion-v16'},
  {
    slug: 'zinc-fusion-v16', title: 'ZINC Fusion v16', client: 'Chris Stacy',
    application: true, contextLabel: 'Market', heroLabel: 'Forecasting platform / In development',
    line: 'A commodity forecasting platform for Chris Stacy, connecting soybean-oil markets, procurement scenarios, policy and sentiment. In development.',
    url: '', layers: ['Build', 'Intelligence'],
    location: 'Soybean-oil procurement', timeline: '2026 · In development',
    scope: 'Forecasting application · Market dashboards · Procurement scenarios · Policy and sentiment intelligence',
    situation: 'For a soybean-oil buyer, the open question is often what it could cost to wait. We’re building ZINC Fusion v16 for Chris Stacy to compare purchase timing against market conditions and policy changes. The screens show the application in development.',
    receipts: [],
    challenge: [
      'A current market price needs context from energy, currencies, processing margins and fund positioning.',
      'Procurement decisions need a view across near-term and longer-term forecast horizons.',
      'Policy activity and headline sentiment need source dates and clear explanations of what each reading means.',
    ],
    approach: [
      'Built a market dashboard around soybean-oil futures, with related-market readings, a probability surface, risk factors and source intelligence.',
      'Developed a strategy view connecting forecast checkpoints, scenarios and purchasing timing with the buyer’s cost exposure.',
      'Separated dated policy updates from indicators of sentiment, so the buyer can check a government action against fund positioning and news coverage.',
      'Connected the Next.js application with Supabase serving records and a Python modeling pipeline. Eleven specialist domains cover the market forces behind procurement decisions.',
    ],
    results: [], before: null, brand: [], quote: null,
    work: {
      Build: 'A dedicated forecasting application with connected dashboard, strategy, policy intelligence and sentiment pages.',
      Demand: 'Search and advertising management are outside this forecasting project.',
      Intelligence: 'Market evidence, specialist modeling and procurement scenarios presented with source dates, forecast horizons and data-availability context.',
    },
    hero: 'fusion-v16-dashboard',
    images: ['fusion-v16-dashboard', 'fusion-v16-strategy', 'fusion-v16-legislation', 'fusion-v16-sentiment'],
    services: ['apps', 'business-intelligence'], next: 'the-lampstand-va',
  },
  {
    slug: 'the-lampstand-va', title: 'The Lampstand VA', nonprofit: true,
    heroLabel: 'Nonprofit / Pro bono support',
    line: 'Pro bono website updates, hosting and ongoing support for a Virginia ministry serving people affected by sexual exploitation.',
    url: 'https://www.thelampstandva.org/', layers: ['Build'],
    relatedSites: [{label:'Website upgrade · Design review',url:'https://lampstand-design-review.zincdigital.chatgpt.site/#warm-editorial'}, { label: 'Night of Hope', url: 'https://www.thelampstandva.org/night-of-hope/' }],
    location: 'Roanoke & Southwest Virginia', timeline: 'Upgrade in design review · Ongoing pro bono support',
    scope: 'Website · Website upgrade · Hosting · Night of Hope support · Pro bono website management',
    situation: 'The Lampstand serves people vulnerable to and affected by sexual exploitation through prevention education, professional training, wraparound services and a residential safehome. Its website helps families, professionals and supporters understand the ministry and find the right next step.',
    receipts: [],
    challenge: [
      'Families and referring professionals need clear information about available support.',
      'Schools, churches and community organizations need a way to learn about education and training.',
      'Supporters need straightforward paths to current needs, volunteering, giving and events such as Night of Hope.'
    ],
    approach: [
      'ZINC built the site and continues to host and manage it pro bono. A visitor can find a program or read about volunteering without first knowing how the ministry is organized.',
      'We support Night of Hope through website updates and event information, helping the community find the event and ways to take part.',
      'Between events we keep the ministry’s program information, current needs and ways to give up to date.',
      'This continuing commitment is rooted in Kirk Musick’s lifelong friendship with Keith Farmer and support for the ministry’s mission.'
    ],
    results: [], before: null, brand: [], quote: null,
    work: { Build: 'Ongoing pro bono website management, hosting, site changes and Night of Hope support.', Demand: '', Intelligence: '' },
    hero: 'lampstand-home', images: ['lampstand-home', 'lampstand-mobile'], services: [],
    next: 'straight-street-ministries'
  },
  {
    slug: 'straight-street-ministries', title: 'Straight Street Ministries', nonprofit: true,
    heroLabel: 'Nonprofit / Pro bono support',
    line: 'Pro bono website support for a Roanoke ministry helping young people build relationships, skills and faith.',
    url: 'https://www.straightstreet.org/', layers: ['Build'],
    location: 'Roanoke, Virginia', timeline: 'Ongoing pro bono support',
    scope: 'Website management · Ministry information · Community support',
    situation: 'Straight Street provides a positive Christian environment for at-risk youth in Roanoke. Its work supports young people physically, emotionally, intellectually and spiritually. The website introduces that mission and helps volunteers, churches and supporters find ways to participate.',
    receipts: [],
    challenge: [
      'Young people and families need to understand the ministry and the community it offers.',
      'Volunteers and churches need a clear route to getting involved.',
      'Supporters need accessible ministry information, contact details and giving paths.'
    ],
    approach: [
      'ZINC manages the website pro bono. Families can read about the ministry’s work with young people in Roanoke, while volunteers and church groups can find how to take part.',
      'We keep contact details and giving options within reach of people reading about the ministry’s programs.',
      'Kirk Musick’s lifelong friendship with Keith Farmer is behind this ongoing commitment to the ministry.'
    ],
    results: [], before: null, brand: [], quote: null,
    work: { Build: 'Pro bono website management and support.', Demand: '', Intelligence: '' },
    hero: 'straight-street-home', images: ['straight-street-home', 'straight-street-mobile'], services: [],
    next: 'bear-claw-usa'
  },
  {
    slug: 'bear-claw-usa', title: 'Bear Claw USA',
    heroLabel: 'Website design / Responsive development',
    line: 'A product website that connects plant-based form release with its uses and a clear path to request a quote.',
    url: 'https://www.bearclawusa.com/', layers: ['Build'],
    location: 'Las Vegas, NV', timeline: '',
    scope: 'Website design and development · Product, applications, about and quote pages · Desktop, tablet and mobile layouts · Packaging labels and product renders · Domain, company email, server, database and private lead admin',
    situation: 'Bear Claw USA makes plant-based form release for concrete forms, asphalt beds and tools. ZINC designed and built the website using Bear Claw’s existing brand identity, connecting product information, company background and quote requests across screen sizes.',
    receipts: [],
    challenge: [
      'A concrete contractor and an asphalt crew both need to see where the product applies.',
      'A buyer checking a product on a phone needs the same application details as someone planning an order at a desk.',
      'Once a buyer chooses a pail, drum or tote, the next step is a quote.'
    ],
    approach: [
      'Built the website around the product, its applications and a visible quote-request path.',
      'Designed home, product, applications, about and quote pages using Bear Claw’s existing logos, colors and product imagery.',
      'Adapted page layouts and navigation for desktop, tablet and mobile screens.',
      'Designed the pail, drum and tote labels and rendered each container in 3D, so the product page shows clear, consistent packaging. Renders are shown for reference.',
      'Set up the domain, company email, server, database and private lead admin behind the website.'
    ],
    results: [], before: null,
    brand: ['bear-claw-package-pail','bear-claw-package-drum','bear-claw-package-tote'],
    quote: null,
    work: {
      Build: 'Website design and development, including product information, company background and quote requests across desktop, tablet and mobile, plus packaging labels, product renders, company email, hosting, the lead database and a private admin.',
      Demand: 'Search and paid-media management are outside the work shown here.',
      Intelligence: 'Reporting and analytics are outside the work shown here.'
    },
    hero: 'bear-claw-home-desktop', images: ["bear-claw-home-desktop","bear-claw-home-tablet","bear-claw-home-mobile","bear-claw-product-desktop","bear-claw-product-tablet","bear-claw-product-mobile","bear-claw-about-desktop","bear-claw-about-tablet","bear-claw-about-mobile","bear-claw-quote-desktop","bear-claw-quote-tablet","bear-claw-quote-mobile"], services: ['web-design'],
    next: 'felon-motorwerk'
  },
  {"slug": "felon-motorwerk", "title": "Felon Motorwerk", "line": "Web design, apparel and brand applications for Felon Motorwerk.", "url": "", "layers": ["Build"], "situation": "A motorcycle brand expressed across digital and physical work.", "location": "Motorcycles", "contextLabel": "Brand", "timeline": "", "scope": "Web design \u00b7 Apparel \u00b7 Brand applications", "receipts": [], "challenge": [], "approach": [], "results": [], "before": null, "brand": [], "quote": null, "work": {"Build": "Website creative and branded apparel.", "Demand": "", "Intelligence": ""}, "hero": "felon-web-mockup", "images": [], "services": ["web-design"], "next": "bear-claw-usa"},
  {"slug": "miami-tactical", "title": "Miami Tactical", "line": "Website and logo design for Miami Tactical. A monochrome identity, strong imagery and a clear category-led website.", "url": "", "layers": ["Build"], "situation": "A focused website and logo project for Miami Tactical.", "location": "Miami", "timeline": "", "scope": "Website design \u00b7 Logo design", "receipts": [], "challenge": [], "approach": [], "results": [], "before": null, "brand": ["miami-tactical-logo"], "quote": null, "work": {"Build": "Website and logo design.", "Demand": "", "Intelligence": ""}, "hero": "miami-tactical-website", "images": ["miami-tactical-website"], "services": ["web-design"], "next": "felon-motorwerk"},
  {"slug": "fraim-cawley-company", "title": "Fraim, Cawley & Company", "line": "Website design for Fraim, Cawley & Company.", "url": "", "layers": ["Build"], "situation": "Website design for Fraim, Cawley & Company.", "location": "Accounting", "timeline": "", "scope": "Website", "receipts": [], "challenge": [], "approach": [], "results": [], "before": null, "brand": [], "quote": null, "work": {"Build": "Website", "Demand": "", "Intelligence": ""}, "hero": "fraim-cawley-company-presentation", "images": [], "services": ["web-design"], "next": "smoky-mountain-survival"},
  {"slug": "smoky-mountain-survival", "title": "Smoky Mountain Survival", "line": "Website design for Smoky Mountain Survival.", "url": "", "layers": ["Build"], "situation": "Website design for Smoky Mountain Survival.", "location": "Outdoor", "timeline": "", "scope": "Website", "receipts": [], "challenge": [], "approach": [], "results": [], "before": null, "brand": [], "quote": null, "work": {"Build": "Website", "Demand": "", "Intelligence": ""}, "hero": "smoky-mountain-survival-presentation", "images": [], "services": ["web-design"], "next": "andrew-neese"},
  {"slug": "andrew-neese", "title": "Andrew Neese", "line": "Website design for Andrew Neese.", "url": "", "layers": ["Build"], "situation": "Website design for Andrew Neese.", "location": "Real estate", "timeline": "", "scope": "Website", "receipts": [], "challenge": [], "approach": [], "results": [], "before": null, "brand": [], "quote": null, "work": {"Build": "Website", "Demand": "", "Intelligence": ""}, "hero": "andrew-neese-presentation", "images": [], "services": ["web-design"], "next": "porsche-roanoke"},
  {"slug": "porsche-roanoke", "title": "Porsche / Roanoke", "line": "Dealer and official merchandise websites for the Porsche dealership in Roanoke, Virginia.", "url": "", "layers": ["Build"], "situation": "Dealer and official merchandise websites for the Porsche dealership in Roanoke, Virginia.", "location": "Roanoke, Virginia", "timeline": "", "scope": "Dealer website \u00b7 Official Porsche merchandise website", "receipts": [], "challenge": [], "approach": [], "results": [], "before": null, "brand": [], "quote": null, "work": {"Build": "Dealer website \u00b7 Official Porsche merchandise website", "Demand": "", "Intelligence": ""}, "hero": "porsche-roanoke-presentation", "images": [], "services": ["web-design"], "next": "las-vegas-safety"},
];
// Legacy / short URL → canonical case slug. Astro redirects are generated from this.
export { caseAliases } from './redirects';

export type Client = { name: string; logo?: string };
export const clients: Client[] = [
  { name: 'Porsche', logo: 'logo-porsche' }, { name: 'Home Depot', logo: 'logo-home-depot' }, { name: 'John Deere', logo: 'logo-john-deere' }, { name: 'YMCA', logo: 'logo-ymca' },
  { name: 'General Shale', logo: 'logo-general-shale' },
  { name: 'U.S. Oil Solutions', logo: 'logo-us-oil' }, { name: 'Summit Marine', logo: 'logo-summit-marine' }, { name: 'Straight Street', logo: 'logo-straight-street' },
  { name: 'Las Vegas Safety', logo: 'lvs-logo-black' },
  { name: 'Bear Claw USA', logo: 'bear-claw-wordmark-orange' },
];
export const partners = [{ name: 'Google Partner', logo: 'logo-google-partner' }, { name: 'Meta Business Partner' }];

export type TeamMember = { id: string; name: string; role: string; photo: string };
export const team: TeamMember[] = [
  { id: 'kirk-musick', name: 'Kirk Musick, MS, MBA', role: 'CEO', photo: 'team-kirk-musick' },
  { id: 'jaymie-wilhoit', name: 'Jaymie Wilhoit', role: 'Managing Partner', photo: 'team-jaymie-wilhoit' },
  { id: 'wendy-funnell', name: 'Wendy Funnell', role: 'Chief Content Officer', photo: 'team-wendy-funnell' },
  { id: 'bethany-mckinzie', name: 'Bethany McKinzie', role: 'Business Strategy & HR', photo: 'team-bethany-mckinzie' },
  { id: 'priya-nahar', name: 'Priya Nahar, MBA', role: 'Shopify Dev', photo: 'team-priya-nahar' },
  { id: 'martin-stewart', name: 'Martin Stewart', role: 'Backend Dev', photo: 'team-martin-stewart' },
  { id: 'dr-basset', name: 'Dr. Basset', role: 'Code', photo: 'team-dr-basset' },
];
export const homeCommitments = ['You own your accounts, data and code.', 'Direct access to the people doing the work.', 'We connect reporting to sales and qualified inquiries.'];
export const sequence: [string, string][] = [['Understand', 'We learn what the problem is, what you’ve tried and who makes the decisions.'], ['Plan', 'We agree on what gets done, who does it and how we’ll know it worked.'], ['Build and review', 'We show you finished parts as we go, and you tell us what to change.'], ['Measure and adjust', 'We look at what happened and decide with you what to do next.']];

// Privacy and Terms: current website notices in legal.ts.
export const privacy = privacyApproved.sections;
export const terms = termsApproved.sections;

export const lede: Record<string, string> = {
  services: 'We build your website or app, bring people to it and show you what they did next.',
  about: 'Seven specialists connecting websites, marketing and business reporting.',
  blog: 'Source-backed thinking on building, reaching customers and measuring the work.',
  thanks: 'Your inquiry is in. We usually reply within one business day.',
  '404': 'The address may have changed. Continue with the services, explore the work or return to the homepage.',
  work: 'Websites, commerce and applications, alongside the nonprofit communities we support pro bono.',
  contact: 'Tell us about your business and what you need. We read every request.',
  home: 'ZINC Digital builds websites and apps, manages search and advertising, and connects marketing to sales for businesses in Panama City, Miami and across the US.',
};

// ---- canonical article collection ----
export type Run = { text: string; href?: string };
export type Block = { type: string; runs?: Run[]; items?: Run[][] };
export type Post = {id:number;slug:string;title:string;date:string;dateGmt:string;modified:string;modifiedGmt:string;link:string;author:{id:number;name:string;description:string};blocks:Block[];layer:Layer;primaryService:string;related:string[];excerpt?:string;markdown?:string};
export const posts: Post[] = authoredArticles.map(p => ({
 id:p.id,slug:p.slug,title:p.title,date:p.dateGmt,dateGmt:p.dateGmt,
 modified:p.modifiedGmt || p.dateGmt,modifiedGmt:p.modifiedGmt || p.dateGmt,
 link:'/blog/'+p.slug+'/',author:{id:p.authorId,name:p.authorName,description:authors.find(a=>a.name===p.authorName)?.bio||('authorDescription' in p ? String(p.authorDescription) : '')},
 blocks:[],markdown:p.markdown,layer:p.layer,primaryService:p.primaryService,related:p.related,excerpt:p.description,
})).sort((a,b)=>b.dateGmt.localeCompare(a.dateGmt));
export const dateLabel = (date: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Chicago' }).format(new Date(date.endsWith('Z') ? date : date + 'Z'));
// The Design's own excerpt when there is one; otherwise the first paragraph, cut at a word boundary.
export const excerpt = (p: Post, n = 180) => { if (p.excerpt) return p.excerpt; const t = p.blocks.find((b) => b.type === 'p')?.runs?.map((r) => r.text).join('') || ''; return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + '…' : t; };

// ---- routes ----
export type Template = 'home' | 'services' | 'service' | 'work' | 'case' | 'about' | 'contact' | 'thanks' | 'subscribe' | 'blog' | 'article' | 'author' | 'location' | 'privacy' | 'terms' | '404';
export type Route = { path: string; template: Template; title: string; slug?: string; layer?: Layer; published?: string; modified?:string; metaTitle?:string; metaDescription?:string; noindex?:boolean; blogCategory?:string };
const route = (path: string, template: Template, title: string, extra: Partial<Route> = {}): Route => ({ path, template, title, ...extra,metaTitle:extra.metaTitle||pageEditorial[path]?.metaTitle,metaDescription:extra.metaDescription||pageEditorial[path]?.metaDescription });
export const routes: Route[] = [
  route('/', 'home', 'ZINC — Build. Demand. Intelligence.'),
  route('/services/', 'services', 'Services'),
  ...services.map((s) => route('/services/' + s.slug + '/', 'service', s.title, { slug: s.slug, layer: s.layer })),
  route('/work/', 'work', 'Selected work'),
  route('/work/build/', 'work', 'Build — Websites, Ecommerce & Applications', {layer:'Build',metaDescription:'Explore ZINC’s website, ecommerce and application work in Build. Ecommerce storefronts, business apps and ongoing pro bono website support.'}),
  route('/work/demand/', 'work', 'Demand — Search & Campaigns', {layer:'Demand',metaDescription:'Explore SEO, content and paid campaigns for Summit Marine, U.S. Oil Solutions and Las Vegas Safety & Supply.'}),
  route('/work/intelligence/', 'work', 'Intelligence — Reporting & Forecasting', {layer:'Intelligence',metaDescription:'Explore business reporting, commodity forecasting and operational intelligence. See the applications and the decisions they support.'}),
  ...cases.map((c) => route('/work/' + c.slug + '/', 'case', c.title, { slug: c.slug, metaTitle: c.application ? c.title + ' Forecasting Platform' : c.nonprofit ? c.title + ' · Pro Bono Website Support' : undefined })),
  route('/about/', 'about', 'The people behind the work'),
  route('/contact/', 'contact', 'Request a proposal'),
  route('/locations/miami/', 'location', 'AI Search & Business Intelligence in Miami', {slug:'miami',metaTitle:'Miami AI Search Optimization & Business Intelligence',metaDescription:'Explore AI search and business intelligence for Miami retailers, from product discovery to store pickup, plus ZINC’s work for two Miami brands.'}),
  route('/locations/panama-city/', 'location', 'AI Search & Business Intelligence in Panama City', {slug:'panama-city',metaTitle:'Panama City AI Search Optimization & Business Intelligence',metaDescription:'Explore AI search and reporting for Panama City service businesses, with ZINC’s website, local SEO and advertising work for a waterfront contractor.'}),
  route('/thanks/', 'thanks', 'Inquiry received'),
  route('/subscribe/', 'subscribe', 'Choose your how-tos', {metaTitle:'Subscribe to ZINC How-tos',metaDescription:'Choose practical ZINC how-tos by topic, from Web Design and Shopify to search, advertising and Business Intelligence.',noindex:true}),
  route('/blog/', 'blog', 'Notes on the work'),
  ...services.map(s=>route('/blog/category/'+s.slug+'/', 'blog', s.title+' articles', {blogCategory:s.slug,metaTitle:s.title+' Articles and Practical Guides',metaDescription:categoryEditorial[s.slug].description})),
  ...posts.map((p) => route('/blog/' + p.slug + '/', 'article', p.title, { slug: p.slug, layer: p.layer, published: p.date, modified:p.modifiedGmt, metaTitle: articleEditorial[p.slug]?.title, metaDescription: articleEditorial[p.slug]?.description })),
  ...authors.map(a => route(authorPath(a.id), 'author', a.name, {slug:a.id,metaTitle:'Articles by '+a.schemaName,metaDescription:a.bio})),
  route('/privacy/', 'privacy', 'Privacy Policy'),
  route('/terms/', 'terms', 'Terms & Conditions'),
];
export const notFoundRoute: Route = { path: '/404/', template: '404', title: 'Page not found' };
// Pages excluded from sitemap / indexing (plus /admin/ and /api/ by prefix, see middleware).
export const noindexPaths = new Set(['/thanks/', '/404/', '/subscribe/']);

export const svcBy = (slug: string) => services.find((s) => s.slug === slug)!;
export const caseBy = (slug: string) => cases.find((c) => c.slug === slug)!;
export const pad = (i: number) => '0' + (i + 1);
export const link = (path: string, query?: Record<string, string>) => path + (query ? '?' + new URLSearchParams(query) : '');

export function describe(r: Route): string {
  if (r.metaDescription) return r.metaDescription;
  if (r.template === 'service') return serviceDescriptions[r.slug!] || svcBy(r.slug!).line;
  if (r.template === 'case') return caseBy(r.slug!).line;
  if (r.template === 'article') return excerpt(posts.find((p) => p.slug === r.slug)!, 155);
  if (r.template === 'privacy' || r.template === 'terms') {
    return (r.template === 'privacy' ? privacyApproved : termsApproved).description || r.title + ' | ZINC Digital';
  }
  return lede[r.template] || 'ZINC Digital';
}
const serviceDescriptions: Record<string,string> = {
  shopify:'Shopify stores built around clear product pages, dependable checkout and catalog operations. ZINC connects storefront development with search and paid media.',
  'web-design':'Custom websites with clear content, accessible navigation and fast page delivery. ZINC designs and develops the customer experience around the business.',
  apps:'Operations apps for assignments, scheduling and fieldwork. ZINC builds interfaces that connect the people doing the work with the information they need.',
  seo:'Technical SEO, useful content and internal links built around the pages your customers need. ZINC investigates search problems and verifies the repairs.',
  'local-seo':'Local SEO for service businesses: listings, location pages and search visibility connected to real customer demand. Explore ZINC’s approach and case work.',
  'google-search-ads':'Google Search campaigns built around customer intent, relevant landing pages and verified measurement. ZINC manages the account and the decisions behind it.',
  'shopping-ads':'Google Shopping management that connects product feeds, availability and campaigns. ZINC checks the catalog and storefront before interpreting ad performance.',
  'social-ads':'Meta paid social campaigns with creative, audience testing and verified measurement. ZINC connects campaign management with the customer experience.',
  'tiktok-ads':'TikTok campaign management with platform-specific creative, testing and measurement. Explore how ZINC connects paid social with the wider marketing program.',
  'business-intelligence':businessIntelligenceDescription,
};
export function ogKind(r: Route): string {
  if (r.template === 'service') return svcBy(r.slug!).layer.toLowerCase();
  if (r.template === 'article') return 'article';
  if (r.template === 'work' || r.template === 'case') return 'work';
  return 'home';
}
