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
  title:'Same search. Different parts counter.',
  intro:'Two people type “John Deere parts near me.” One is in Abingdon, Virginia. The other is in Johnson City, Tennessee. They see the same name on the sign. They need different phone numbers, directions and people at the parts counter.',
  sections:[
   ['Start with the town','ZINC managed local SEO for 23 Meade Tractor dealerships. A customer searching for a dealer by name and another looking for tractor service in a particular town both needed to find the individual store.'],
   ['Put the dealership on the map','We optimized Meade’s presence on Google Maps across the network. For someone standing beside a broken tractor, the useful details fit on a phone screen. Where is the dealership, and how do I call it?'],
   ['Give the customer a reason to call','Equipment, parts and service each start a different conversation. A parts customer may have a model number in hand. Someone arranging service needs to know where to take the machine. The local search work had to account for both.'],
  ],
 },
 'general-shale': {
  title:'One brick. Three different looks.',
  intro:'At The Foundry Cinema and Bowl in Colorado, the builders used General Shale’s Peppermill thin brick with gray, white and black mortar. Look at the finished building and you might think they ordered three different bricks. That’s the kind of detail a product name alone can’t convey.',
  sections:[
   ['Show the material in use','We helped General Shale introduce Thin Brick through articles and publication marketing. A photograph shows the finished wall. The article can tell a reader which product to ask for and how the architect achieved the look.'],
   ['Make the product easy to find','ZINC handled technical SEO for General Shale’s enterprise website. The search challenge extended beyond the brand name. Someone who remembered only “thin brick” still needed a way into the right part of a national product catalog.'],
   ['Report on the launch','Our KPI reporting helped General Shale review the launch. Consider a search for “Peppermill thin brick.” An appearance in search tells you the listing was shown. A visit to the product page tells you someone took a closer look. Neither tells you how much brick they ordered.'],
  ],
 },
};

// Business context checked 2026-10-26: https://www.balladhealth.org/about-us and https://generalshale.com/company/. These sources establish context, not ZINC delivery claims.
