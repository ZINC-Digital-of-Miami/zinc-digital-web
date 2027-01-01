// Owner-approved lane mockups, 8 October 2026. One project can appear in several lanes.
export type WorkLane = 'Build' | 'Demand' | 'Intelligence';
export type WorkProject = {
  slug: string; title?: string; label: string; summary: string; category: string[];
  scene?: string; asset?: string; href?: string; /** Lane-page link when it should differ from the case-study rail. */ laneHref?: string; status?: string; dark?: boolean;
  flow?: string[]; community?: boolean;
};
export const workLanes: Record<WorkLane, {
  path: string; line: string; next: WorkLane; filters: string[]; projects: WorkProject[];
}> = {
  Build: {
    path: '/work/build/', line: 'Websites, commerce and applications.', next: 'Demand',
    filters: ['All builds', 'Websites', 'Ecommerce', 'Applications'],
    projects: [
      { slug: 'us-oil-solutions', label: 'Public website', summary: 'A new website for the complete oil-management program, from fresh supply to used-oil collection.', category: ['Websites'], scene: 'build-uos', dark: true, status: 'Second website in development', href: '/work/us-oil-solutions/#website' },
      { slug: 'us-oil-solutions', label: 'Technician + supervisor app', summary: 'A separate operations application for assignments, fryer-service records, scheduling and visit reporting.', category: ['Applications'], asset: 'uos-current-technicians-desktop', href: '/work/us-oil-solutions/#operations-app' },
      { slug: 'carla-funk-photography', label: 'Website + Portfolio Studio', summary: 'Carla can upload photographs, arrange a collection and preview the gallery before publishing it.', category: ['Websites', 'Applications'], asset: 'carla-home-live-desktop' },
      { slug: 'felon-motorwerk', label: 'Website + brand applications', summary: 'Website creative connected to apparel, signage and the retail space.', category: ['Websites'], asset: 'felon-motorwerk-presentation' },
      { slug: 'fraim-cawley-company', label: 'Website', summary: 'Website design for Fraim, Cawley & Company.', category: ['Websites'], asset: 'fraim-cawley-company-presentation' },
      { slug: 'smoky-mountain-survival', label: 'Website', summary: 'Website design for Smoky Mountain Survival.', category: ['Websites'], asset: 'smoky-mountain-survival-presentation' },
      { slug: 'andrew-neese', label: 'Website', summary: 'Website design for Andrew Neese.', category: ['Websites'], asset: 'andrew-neese-presentation' },
      { slug: 'porsche-roanoke', label: 'Dealer website · Official Porsche merchandise website', summary: 'Dealer and official merchandise websites for the Porsche dealership in Roanoke, Virginia.', category: ['Websites'], asset: 'porsche-roanoke-presentation', status: 'Illustrative device presentation' },
      { slug: 'miami-tactical', label: 'Website + logo design', summary: 'A monochrome identity and a category-led website for Miami Tactical.', category: ['Websites'], asset: 'miami-tactical-website' },
      { slug: 'bear-claw-usa', label: 'Website design + development', summary: 'Product information, company background and a clear path to request a quote.', category: ['Websites'], asset: 'bear-claw-home-desktop' },
      { slug: 'las-vegas-safety', label: 'Website + ecommerce', summary: 'A wholesale catalog, account ordering and warehouse capabilities brought into one rebuild.', category: ['Ecommerce', 'Websites'], asset: 'lvs-case-devices-restaurant' },
      { slug: 'summit-marine-development', label: 'Website', summary: 'Seawalls, docks and waterfront construction, brought into view.', category: ['Websites'], asset: 'smd-devices' },
      { slug: 'zinc-fusion-v16', label: 'Forecasting application', summary: 'A dedicated workspace for commodity markets and procurement decisions.', category: ['Applications'], asset: 'fusion-v16-dashboard', status: 'In development' },
      { slug: 'the-lampstand-va', label: 'Pro bono website support', summary: 'Ongoing website management, hosting and Night of Hope support.', category: ['Websites'], asset: 'lampstand-preview-desktop', status: 'Website upgrade in development', community: true },
      { slug: 'straight-street-ministries', label: 'Pro bono website support', summary: 'Website management and support for the Roanoke youth ministry.', category: ['Websites'], asset: 'straight-street-home', community: true },
    ],
  },
  Demand: {
    path: '/work/demand/', line: 'Search. Campaigns. The path to a customer.', next: 'Intelligence',
    filters: ['All demand', 'SEO', 'Local search', 'Paid media', 'Content'],
    projects: [
      { slug: 'summit-marine-development', label: 'Local SEO + Google + LSA + Meta', summary: 'Search and advertising for seawalls, docks and waterfront construction.', category: ['Local search', 'SEO', 'Paid media', 'Content'], scene: 'demand-summit', flow: ['Local search', 'Service page', 'Inquiry'] },
      { slug: 'meade-tractor', label: 'Local SEO for 23 dealerships', summary: 'Google Maps and local visibility for equipment, parts and service searches.', category: ['SEO', 'Local search'], asset: 'meade-local-search', href: '/work/meade-tractor/' },
      { slug: 'general-shale', label: 'Thin Brick launch support', summary: 'Articles, technical SEO and KPI reporting for a national building materials brand.', category: ['SEO', 'Content'], asset: 'shale-thin-brick-launch', href: '/work/general-shale/' },
      { slug: 'us-oil-solutions', label: 'SEO + service content', summary: 'SEO for restaurant oil management in Las Vegas.', category: ['SEO', 'Content'], asset: 'case-uos-home-desktop' },
      { slug: 'ballad-health', label: 'Enterprise SEO', summary: 'Merger SEO management across thousands of pages in 2018.', category: ['SEO'], asset: 'ballad-logo', href: '/work/ballad-health/' },
      { slug: 'las-vegas-safety', label: 'Product SEO', summary: 'Search-focused product content, indexing and redirects for a wholesale catalog.', category: ['SEO', 'Content'], asset: 'lvs-case-devices-restaurant', href: '/work/las-vegas-safety/#catalog' },
    ],
  },
  Intelligence: {
    path: '/work/intelligence/', line: 'See the business. Make the next decision.', next: 'Build',
    filters: ['All intelligence', 'Reporting', 'Forecasting', 'Operational intelligence'],
    projects: [
      { slug: 'zinc-fusion-v16', label: 'Commodity forecasting for Chris Stacy', summary: 'Market dashboards, procurement scenarios, policy and sentiment in a dedicated forecasting platform.', category: ['Forecasting'], scene: 'intelligence-fusion', laneHref: '/work/zinc-fusion-v16/', dark: true, status: 'In development', flow: ['Market evidence', 'Scenarios', 'Procurement'] },
      { slug: 'us-oil-solutions', label: 'Operational reporting', summary: 'Supervisors can review technician visits, check-ins and the service history of each fryer.', category: ['Operational intelligence', 'Reporting'], scene: 'intelligence-uos', laneHref: '/work/us-oil-solutions/#operations-app', flow: ['Visits', 'Service records', 'Reporting'] },
    ],
  },
};

/** Lane page heroes. Each must differ from the first project image below it. */
export const laneHeroes: Record<WorkLane, string> = {
  Build: 'build-bear-claw-wide.png', Demand: 'demand-shopping-wide.png', Intelligence: 'intelligence-forecast-wide.png',
};
export const laneNames = Object.keys(workLanes) as WorkLane[];
export function projectLink(slug: string, lane: WorkLane) {
  return '/work/' + slug + '/' + (lane === 'Build' ? '' : '#work-' + lane.toLowerCase());
}
