export const websiteCases = {
  'fraim-cawley-company': {
    name:'Fraim, Cawley & Company', short:'Fraim, Cawley\n& Company.', industry:'Accounting', eyebrow:'CPA firm / Website', headline:'Tax help or\nbusiness advice?',
    intro:'A prospective client may know the name Fraim, Cawley & Company. The next question is whether the firm handles the particular tax or business issue at hand.',
    description:'ZINC designed the accounting firm’s website around that first decision. Visitors can move from a service description to information about the people behind the practice, read an article or contact the firm.',
    scope:'Website', facts:[["Location", "Roanoke, Virginia"]], image:'tax.jpeg', accent:'#7aa5ca', next:'smoky-mountain-survival',
    details:[['Start with the service','Tax and business services have their own places in the navigation. A visitor can begin with the reason for the visit.'],['Meet the practice','Information about the firm sits alongside its articles, giving a prospective client a way to get acquainted before making contact.'],['Make an inquiry','The contact option remains part of the main navigation as the layout narrows to a phone.']],
  },
  'smoky-mountain-survival': {
    name:'Smoky Mountain Survival', short:'Smoky Mountain\nSurvival.', industry:'Outdoor', eyebrow:'Outdoor / Website', headline:'Take a class.\nFind the gear.',
    intro:'Someone choosing a survival class has different questions from someone shopping for equipment. Both arrive at Smoky Mountain Survival.',
    description:'We gave classes and gear distinct places in the navigation. The photography establishes the outdoor setting, while the headings help a visitor find a course, look at equipment or ask the company a question.',
    scope:'Website · Online store · Social graphics', facts:[["Location", "Kingsport, Tennessee"], ["Project dates", "April to June 2022"]], image:'smoky-white-devices.png', accent:'#ea5226', next:'andrew-neese',
    details:[['Choosing a class','Training has a direct route from the main menu, alongside the company information.'],['Exploring gear','Equipment has its own destination, so a returning customer can go straight to the gear.'],['Asking for advice','The contact link gives someone who is still weighing the options a place to ask.']],
  },
  'andrew-neese': {
    name:'Andrew Neese', short:'Andrew\nNeese.', industry:'Real estate', eyebrow:'Real estate / Website', headline:'Who’s selling\nthe house?',
    intro:'A buyer can remember the house in a photo and still have no idea whom to call about it.',
    description:'For Andrew Neese, ZINC designed the opening view around both the property and the person representing it. His name stays visible beside the residential photography, including on a phone.',
    scope:'Website', facts:[["Market", "Tri-Cities, Virginia and Tennessee"]], image:'andrew-white-devices.png', accent:'#c7b77f', next:'porsche-roanoke',
    details:[['The agent','Andrew’s name anchors the header. A visitor sees who represents the property as soon as the site opens.'],['The property','The house gets the largest space on the screen. A restrained gold accent separates the navigation from the photograph.'],['The invitation','“Selling with Andrew” speaks directly to owners deciding whom to approach about a sale.']],
  },
  'porsche-roanoke': {
    name:'Porsche / Roanoke', short:'Porsche.\nRoanoke.', industry:'Automotive', eyebrow:'Roanoke, Virginia / Two websites', headline:'Two reasons\nto visit.',
    intro:'A driver looking up the Roanoke dealership and a shopper looking for an official Porsche gift have very different errands.',
    description:'ZINC worked with the Porsche dealership in Roanoke, Virginia, on two websites. One represented the local business. The other gave its official merchandise a storefront of its own.',
    scope:'Dealer website · Official merchandise website', facts:[["Location", "Roanoke, Virginia"]], image:'porsche-white-devices.png', accent:'#d2bcb0', next:'las-vegas-safety',
    details:[['Dealership','A dedicated site for the Roanoke dealership gave the local business its own presence online.'],['Merchandise','Shoppers could go straight to the dealership’s official merchandise site.'],['Project scope','Both websites were for the Roanoke dealer. The illustration above represents the project and uses no original site captures.']],
  },
} as const;
export type WebsiteCaseSlug = keyof typeof websiteCases;
