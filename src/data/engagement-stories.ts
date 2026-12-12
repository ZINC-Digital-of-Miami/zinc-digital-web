// Project scope comes from the owner-provided case records in site.ts.
// Context explains the business problem; it does not assert unrecorded deliverables or metrics.
export const engagementStories: Record<string,{title:string;intro:string;sections:[string,string][];flow?:string[]}> = {
 'ballad-health': {
  title:'Finding care under a new name.',
  intro:'Someone looking for a hospital may still know it by its old name. A patient looking for a specialist may never search for the health system at all.',
  sections:[
   ['The merger','Two regional health systems were coming together as Ballad Health. Patients across the Appalachian Highlands still needed to find facilities, providers and services through search.'],
   ['Kirk’s role','Kirk Musick served as the SEO technician managing enterprise search work for the merger. His assignment spanned thousands of pages across the two organizations.'],
   ['What that scale meant','A hospital name, a physician’s name and a medical specialty can each lead a patient into the site through a different page. The search work had to account for all three ways of looking for care.'],
  ],flow:['Two health systems','2018 merger','Thousands of pages'],
 },
 'meade-tractor': {
  title:'Which dealership should I call?',
  intro:'Someone in Abingdon, Virginia, and someone in Johnson City, Tennessee, can both search for “John Deere parts near me.” They need different answers.',
  sections:[
   ['Local search visibility','We handled local SEO for all 23 Meade Tractor dealerships. The work had to account for how customers search in each market, from the name of a town to the type of equipment they need.'],
   ['The view from Google Maps','We optimized the network’s presence on Google Maps. For a driver already on the road, the useful result is the nearby dealership with a direct way to call or get directions.'],
   ['The parts counter','A search for a particular part often ends with a phone call. Reaching the right counter means the customer can check stock before loading a trailer or making the drive.'],
  ],
 },
 'general-shale': {
  title:'From a finished wall to a product name.',
  intro:'A homeowner might save a photograph of a brick kitchen wall. A designer needs to know which product created that look. General Shale’s Thin Brick offered a traditional brick face in a much slimmer profile.',
  sections:[
   ['Articles and publications','Articles and publication marketing gave General Shale room to explain how Thin Brick could be used. The example linked here shows the material on a completed building.'],
   ['Technical SEO','We handled technical SEO for General Shale’s enterprise website. A reader looking up a product by name needed to be able to find its details on the manufacturer’s site.'],
   ['KPI reporting','We reported on key performance indicators for the launch. Two questions matter when reviewing work like this. Are people finding the product in search? Are they following through to the product page?'],
  ],
 },
};

// Business context checked 2026-10-26: https://www.balladhealth.org/about-us and https://generalshale.com/company/. These sources establish context, not ZINC delivery claims.
