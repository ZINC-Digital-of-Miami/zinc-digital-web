import type { AddedArticle } from './article-additions.ts';

// Short operating guides: procedures and examples, never predicted 2027 changes.
export const articleResearchGuides: AddedArticle[] = [
  {
    id: 90013,
    slug: 'google-core-update-review',
    primaryService: 'seo',
    title: 'Google Core Update Review: Find What Changed',
    description: 'Review a Google core update with consistent Search Console comparisons. Separate ranking changes from tracking issues and leave a clear page action list.',
    keywords: ['Google core update review', 'Search Console comparison', 'ranking changes', 'SEO reporting'],
    authorName: 'Jaymie Wilhoit', authorId: 2, layer: 'Demand', related: ['seo', 'business-intelligence'],
    dateGmt: '2026-10-07T00:18:00Z',
    modifiedGmt: '2026-12-12T14:10:00Z',
    markdown: `Your guide got sixteen fewer clicks from Google this week. Did you lose sixteen potential customers? Did Google change where you appear? Or did the answer start showing up right on the search page?

Those are three different questions. Here’s how I’d sort them out before anyone volunteers to rewrite the entire website.

## Give the rollout a finish line

Find the update on the [Google Search Status Dashboard](https://status.search.google.com/). Google’s [core update guidance](https://developers.google.com/search/docs/appearance/core-updates) recommends waiting at least a full week after the rollout ends to compare Search Console results with a week before it began. You can still fix a broken checkout today.

Take the [May 2026 core update](https://status.search.google.com/incidents/wdAXJk6LRRihEjpzEeWE). It began May 21 and finished June 2. A useful first comparison would be **May 13–19 against June 3–9**, Wednesday through Tuesday both times. Wait until the report has complete data for both weeks.

Before you export, check the store calendar. A sale, a sold-out bestseller or a tracking change can make two matching weeks look very different.

## Follow the click back to the page

Open the [Search Console Performance report](https://support.google.com/webmasters/answer/7576553), select Search results and compare those dates. Keep search type, country and device the same. Start with the page that matters to your business.

1. Under **Pages**, select the URL. Open **Queries** to see what people searched for when that page appeared.
2. Find the searches that account for the drop. Separate searches for your brand from shoppers describing what they need.
3. Select one query, clear the page filter and return to **Pages**. Did another URL on your site pick up those clicks? Our [query and page walkthrough](/blog/search-console-query-page-review/) shows how to make the switch.

Export the filtered rows. Save the dates and filters with them so you can get back to exactly the same view.

## How much of the dip matters?

Here’s a fictional example for a business that sells reporting services. Click-through rate is clicks divided by impressions, the number of times the result appeared.

| Page and search | Earlier week | Later week | What changed |
| --- | --- | --- | --- |
| Guide to dashboard requirements | 40 clicks from 1,000 impressions | 24 from 1,000 | Click-through rate fell from 4% to 2.4% |
| Service page for a reporting consultant | 20 clicks from 500 impressions | 21 from 525 | Click-through rate held at 4% |

The guide lost 16 clicks even though it appeared just as often. I’d look at the results for “dashboard requirements” on the device that lost clicks. If the page promises a sample, can you find one without scrolling through a small novel? Does the file still open?

The service page got one more click. Ask the sales team how many qualified inquiries came in through that page before making a call about lost business. A visit to the guide and a request for a quote are very different things.

## Let the symptom pick the next check

| What you see | Where I’d look next |
| --- | --- |
| Fewer impressions at a similar position | Changes in demand, product availability and the mix of searches |
| A lower position for the same page and query | The results that moved up and the question each one answers |
| Steady Google clicks but fewer Analytics visits | Consent settings, tracking changes and what each report counts |
| A page missing altogether | Its response, redirects, indexing permissions and the URL Google chose to show |

Check site releases alongside the search dates. If several pages disappeared after the same template change, inspect one of them in Search Console. A setting that blocks indexing is a much better lead than a coincidence on the calendar. The [four parts of SEO](/blog/four-pillars-of-seo-operators-view/) can help you decide who should investigate it.

## Leave yourself a comparison you can use

Open the [search review workbook](/downloads/search-review-workbook.pdf). Save the two date ranges, the query and page, the filters and the change you can actually see. Put your explanation beside it and name the check that would settle it.

If the sample file is broken, replace it, record the date and open the new file on a phone. That’s a repair you can verify immediately. Come back to the same filtered report after Google has processed the change and compare the next complete period.

If the guide still does its job, leave it alone for now. Ask whoever handles your [SEO](/services/seo/) to bring the query, the competing results and the inquiry count to the next review. A screenshot of a downward line can stay in the email.`,
  },
  {
    id: 90014,
    slug: 'holiday-ecommerce-preparation',
    primaryService: 'shopify',
    title: 'Holiday Ecommerce Preparation: Test Before Launch',
    description: 'Prepare a holiday ecommerce launch with a product, feed, discount and checkout checklist. Confirm stock, delivery promises and tracking before campaigns begin.',
    keywords: ['holiday ecommerce preparation', 'Shopify launch checklist', 'holiday shopping feed', 'checkout testing'],
    authorName: 'Jaymie Wilhoit', authorId: 2, layer: 'Demand', related: ['shopify', 'shopping-ads'],
    dateGmt: '2026-10-07T00:18:00Z',
    modifiedGmt: '2026-12-12T14:10:00Z',
    markdown: `Your holiday banner says “10% off two bottles.” Your customer adds a bottle and a bottle brush, gets to checkout and wonders where the discount went.

I’d love to know what happens to that cart before the first email goes out.

## Get the offer down to one sentence

For this rehearsal, let’s say you’re offering **10% off two or more eligible bottles through December 3, 2026, at 2 p.m. CT. Accessories don’t count.** Those are example terms. Ask the person packing the orders to confirm your own deadlines, destinations and exceptions.

If the last order time is also the last chance for holiday delivery, spell out the shipping method and destination it applies to. “Order by Thursday” leaves a surprising amount of room for two people to picture different Thursdays.

Write the offer on the collection page and the eligible product pages. A shopper arriving straight from [Google Shopping](/services/shopping-ads/) might never see your homepage.

## Shop the offer from a phone

Open your [Shopify discount settings](https://help.shopify.com/en/manual/discounts) and check eligible products, minimum quantity, customer restrictions, markets, combinations with other offers and the time the discount ends. Now put the settings away. Let the cart show you what you’ve actually set up.

| Try this basket or condition | What should happen in our example |
| --- | --- |
| Two eligible $30 bottles | $6 off, leaving $54 before shipping and tax |
| One $30 bottle and a $10 brush | No discount. The brush doesn’t count toward the minimum |
| A sold-out color | That color can’t be ordered, even if the other colors are in stock |
| Two eligible bottles after the cutoff | The discount has ended and the old offer is gone |
| A destination outside the delivery area | Checkout makes no delivery promise the team can’t keep |

Try the express payment option your customers use, too. A test that stops at the discount box can miss a shipping surprise on the very next screen.

[Download the launch checklist](/downloads/shopify-launch-checklist.csv) and open it in a spreadsheet. Copy the blank row for each basket. Enter the total that appeared, save the confirmation or error, then put a name beside anything that needs fixing. Run that basket again after the fix.

## Check what the shopper clicked

Pick one color and size in Merchant Center and open its destination. Does the page select the right version? Check the item ID, price, availability, image, link and any sale dates against the store and [Google’s product data requirements](https://support.google.com/merchants/answer/7052112).

There’s a difference between a bottle with a lower price and a shopper earning a discount by buying two. If one bottle still costs $30, keep that single-item price clear. The shopper who wanted one bottle shouldn’t have to buy its twin to get the price they saw.

Use the [Shopify launch guide](/blog/shopify-seo-launch-checklist/) if you’re also changing the collection, the theme or the way products link together.

## Follow one order all the way to the packing table

With permission, place a test order using your store’s test process. Check the address, shipping choice, final total and confirmation. Have the person who fills orders read back the items and quantities. Then follow the [GA4 purchase check](/blog/ga4-ecommerce-event-validation/) to see whether the same order was measured once at the right value.

Before the promotion starts, decide who watches stock, who can stop the ads and who updates the storefront. Give each person a backup. A warehouse running out of the last blue bottle at lunch shouldn’t have to wait for the only person with the password to finish a day of meetings.

At the cutoff, reopen the email on your phone. You can’t take it back out of anyone’s inbox, but you can make sure it leads to a page with today’s prices, availability and delivery options.`,
  },
  {
    id: 90015,
    slug: 'ecommerce-seasonal-campaign-plan',
    primaryService: 'shopping-ads',
    title: 'A Seasonal Ecommerce Campaign Plan That Fits',
    description: 'Build a seasonal ecommerce plan from demand, stock and delivery dates. Align landing pages, campaign links and review rules before the promotion goes live.',
    keywords: ['seasonal ecommerce campaign plan', 'campaign planning', 'seasonal demand', 'ecommerce promotion'],
    authorName: 'Jaymie Wilhoit', authorId: 2, layer: 'Demand', related: ['shopping-ads', 'google-search-ads', 'business-intelligence'],
    dateGmt: '2026-10-07T00:18:00Z',
    modifiedGmt: '2026-12-12T14:10:00Z',
    markdown: `You’ve got 100 gift sets in the warehouse. How many would you be comfortable advertising?

If you need ten on hand for replacements, the answer is already down to 90. If the team can only pack half of those before the last truck leaves, we’ve got a much smaller campaign to plan.

Here’s how I’d work backward from the last order you can deliver.

## Find the week people start shopping

Pull last season’s orders by day, including cancellations and returns. Mark the days you emailed customers, changed prices or ran out of a popular option. A flat sales line after a sellout tells you something about your inventory. It’s a lousy way to judge how many people still wanted the product.

Compare that timeline with the questions customers sent you and the searches that brought them to the store. [Google Trends](https://support.google.com/trends/answer/4365533) can help you spot when interest starts to climb. Use the same region, dates and terms. The chart shows relative interest, so you’ll still need your own order history to decide how many units to buy.

## Work back from the delivery promise

For this example, our store can promote 90 gift sets starting November 23. The last order it can fulfill under the offer is **December 3, 2026, at 2 p.m. CT**. These dates belong to the example. Get yours from the people doing the packing.

Open the [seasonal campaign plan](/downloads/seasonal-campaign-plan.csv) in a spreadsheet. Copy the example rows and replace the dates, quantities and owners. Fill in the column for evidence as each person confirms their part.

| When | Who needs to do what |
| --- | --- |
| November 9 | Operations confirms stock, the ten-set reserve, eligible addresses and shipping deadline |
| November 13 | Merchandising checks the offer, margin, product page and feed |
| November 18 | Marketing signs off on creative and saves the tested links |
| November 20 | The store owner tries eligible and excluded carts and checks the recorded orders |
| November 23 | Marketing launches if the tests pass and stock is still available |
| Each selling day | Operations checks remaining sets and packing capacity. Marketing checks spending and failed orders |
| December 3 at 2 p.m. CT, or sooner if capacity runs out | Marketing stops promotion. The store owner removes the expired offer and checks checkout again |

Write down who can call an early stop. If you’ve sold 82 of those 90 sets, there are eight left for the campaign. The ten replacements don’t magically become a last-minute email blast.

## Give each channel something useful to do

For this offer I’d send one email to customers who’ve asked to hear from the store and use [Shopping ads](/services/shopping-ads/) to reach people already looking for a gift set. If you’re torn between several other options, the [channel guide](/blog/seven-digital-channels-which-to-skip/) can help you decide which ones to skip.

Say the media budget is capped at $900. Put $600 toward the Shopping test and leave $300 unspent until you’ve reviewed orders, margin and remaining inventory. Include the cost of producing the email separately. If the first $600 sells the allocation, you’re done.

Use the [campaign test brief](/downloads/campaign-test-brief.pdf) to record the spending limit, delivery area and decision date. Before turning on the ads, compare the price, availability and destination of the exact set with [Google’s product specification](https://support.google.com/merchants/answer/7052112).

## Open the link someone will actually receive

Send yourself the email. Open it on your phone and follow the link to the [storefront](/services/shopify/). Can you tell what’s in the box, whether your address qualifies and when you need to order? Add the set to the cart and check the final price and shipping choices.

For the email link, use one campaign name across placements and identify the source and medium. Follow [Google’s campaign URL guidance](https://support.google.com/analytics/answer/10917952), keep customer details out of the link and save the final URL. You’ll want it when somebody asks which email produced the orders.

## Decide whether to repeat it

After the return window you chose for the review, compare the money left from actual store orders with production and advertising costs. Keep each platform’s attributed orders in a separate column. The person who read your email on Tuesday and clicked a Shopping ad on Friday may have bought one gift set. Both reports can take credit for it.

My favorite question for the next planning meeting is simple. If you could have had ten more of anything that week, would you have picked gift sets, customers or hours at the packing table? Put next season’s budget there.`,
  },
  {
    id: 90016,
    slug: 'research-consensus-report',
    primaryService: 'business-intelligence',
    title: 'Build a Research Consensus Report You Can Use',
    description: 'Turn research into a decision brief. Check source independence, separate agreement from contradiction and unknowns, and keep each claim tied to evidence.',
    keywords: ['research consensus report', 'source triangulation', 'evidence review', 'decision brief'],
    authorName: 'Kirk Musick, MS, MBA', authorId: 1, layer: 'Intelligence', related: ['business-intelligence', 'seo'],
    dateGmt: '2026-10-07T00:18:00Z',
    modifiedGmt: '2026-12-12T14:10:00Z',
    markdown: `Three articles say unexpected delivery costs put people off buying. All three quote the same survey. You have one survey.

I’d want that sorted out before anyone spends money rebuilding the checkout.

A research consensus report gives the person signing the check a short account of where independent sources agree, where they disagree and what the business still has to find out. Let’s build one around a decision a store owner can make this week.

## Start with the expense you’re considering

Should we test a clearer shipping explanation on the product page before we pay for a checkout redesign?

Write down which store, market and order period you’re studying. Decide when you need an answer. Define the evidence that would change your mind. For example, if customers can see the cost before they start checkout but the form fails when they enter a valid address, I’d have someone reproduce the error first.

## Count the original observations

[Open the evidence worksheet](/downloads/research-evidence-families.csv) in a spreadsheet. Put each claim on its own row, with the original link, date, relevant passage, people studied and what was measured. Use the same family ID wherever you find the same underlying research.

Here are four rows of fictional evidence for the shipping decision.

| Record | What it tells you | What limits it |
| --- | --- | --- |
| Survey A | 40 of 100 shoppers say surprise delivery costs concern them | A stated concern doesn’t tell you who abandoned checkout |
| Articles B and C | Both report the same 40 responses | Both belong to family A |
| Store log D | Six of 20 checkout support requests ask about delivery charges | These are people who contacted support |
| Retailer E’s experiment | One group made eight purchases and the other made ten | We don’t know group sizes, assignment or whether the stores serve similar customers |

![Trace three publications to one survey, compare it with a separate store record and keep the limits with the decision.](/media/blog-review/evidence-families.svg)

The tempting calculation is to average 40% and 30%. What would the result measure? The first percentage counts people who answered a survey. The second counts support requests. A customer could send three of those. Leave the figures on separate rows.

## Write the finding at the level the evidence supports

The survey and the store log give us a reason to look at shipping costs. Only the log tells us customers of this particular store have asked about them. Neither tells us how much revenue a different explanation would recover.

For each claim, use one of three labels.

- **Agreement** means separate, comparable records support the same finding. Say which customers and period it covers.
- **Contradiction** means comparable records point in different directions. Show the result that doesn’t fit, even if only one study found it.
- **Unknown** means the records leave an important question open. Name the missing observation.

The effect of an earlier shipping estimate on this store’s orders is unknown. Retailer E’s two extra purchases don’t settle it. Without the number of visitors in each group you can’t even calculate the two purchase rates.

## Give the report a second reader

[OpenAI web search](https://developers.openai.com/api/docs/guides/tools-web-search) and [Claude web search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) can help you find a source. Open the link, find the original research and check the passage yourself. Two AI tools can quote the same mistake with remarkable consistency.

Give a colleague or a research tool the public source rows and this assignment.

> For each recommendation, identify the original observation behind it. Flag repeated studies, different populations or time periods, conflicting findings and any conclusion that goes beyond the quoted passage. Name the check that could change the recommendation. Use only the records provided.

Keep customer conversations and private order details in your approved internal systems. A reviewer can check the arithmetic from the counts.

## Hand over one page

Here’s the decision I’d put at the top of this example report.

**Check the shipping explanation before authorizing a redesign.** The store’s support log shows a recurring question. Have the store manager try a common order with an eligible address and record where the correct delivery cost first appears. Fix inaccurate information immediately.

If the price is accurate but hard to find, test showing it earlier. Agree in advance on the visitors included, how long you’ll observe them and which completed orders count. The store manager should bring the order rates and delivery questions back on the date you agreed.

The [reporting work](/services/business-intelligence/) starts with keeping that definition consistent. For a decision about where to advertise, take the same one-page approach to the [channel comparison](/blog/seven-digital-channels-which-to-skip/). Keep the spreadsheet attached. If somebody asks where the 40% came from, they should be able to find the survey in one click.`,
  },
  {
    id: 90017,
    slug: 'ai-research-workflow',
    primaryService: 'business-intelligence',
    title: 'AI Research Workflow: Find, Check, Decide',
    description: 'Use AI for research with a repeatable workflow: select tools by capability, collect primary evidence, verify citations and turn findings into a usable decision.',
    keywords: ['AI research workflow', 'AI source verification', 'research prompts', 'model selection'],
    authorName: 'Kirk Musick, MS, MBA', authorId: 1, layer: 'Intelligence', related: ['business-intelligence', 'ai-search-optimization'],
    dateGmt: '2026-10-07T00:18:00Z',
    modifiedGmt: '2026-12-12T14:10:00Z',
    markdown: `Shopify says you can edit the description a screen reader uses for a product image. Can the employee who updates your catalog do it?

The first question takes a minute with Shopify’s documentation. The second requires a person with the right account and a product to try it on. If your AI research report answers both questions from the same help page, send it back.

Here’s how to keep that distinction intact when you’re comparing software, suppliers or marketing options.

## Write a question you can check

Suppose you’re choosing a store platform. The person who updates products needs to change the description of a photo without asking a developer to touch the theme.

That’s a useful requirement. “Which platform is best for SEO?” would give the research tool room to write for three days without telling you whether your employee can do the job.

List the market, the plan you’re considering and the decision date. Ask what the platform documents, what each plan includes and what you’ll have to demonstrate in the store. Leave private accounts, customer information and credentials out of the prompt.

## Check the tool before trusting the answer

Try a short test in the application you actually use. Ask it to find the current instructions, link the original page and identify the line that describes the feature. Follow the link yourself.

| Job | A quick check before you use it |
| --- | --- |
| Find current documentation | Does the link open the manufacturer’s page? |
| Compare several documents | Can it locate a specific exception in each one? |
| Critique a recommendation | Will it flag a conclusion that the documents don’t support? |
| Build a table | Does each row keep its own source and limitation? |

[OpenAI web search](https://developers.openai.com/api/docs/guides/tools-web-search), [Claude web search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) and [Gemini grounding with Google Search](https://ai.google.dev/gemini-api/docs/google-search) describe options developers can enable. Your particular application may have different access. If it can’t open the source, give it a public excerpt you’ve checked or do the lookup yourself.

If you’re building an internal tool, [OpenAI’s model selection guide](https://developers.openai.com/api/docs/guides/model-selection) is a useful starting point. Test the models on the questions your staff will ask and score the answers against known sources.

## Make the claim small enough to verify

Here’s the request I’d use for the store comparison.

> For each platform on my list, find the current official instructions for editing product image alt text. Link the source, identify the relevant passage, name any stated account or plan requirements and give the date you checked it. Mark missing details unknown. Separate the documented feature from anything that needs a store test.

![Follow a source link, compare the claim with the passage and identify the remaining test before deciding.](/media/blog-review/source-verification.svg)

Open [Shopify’s instructions for adding alt text](https://help.shopify.com/en/manual/products/product-media/add-alt-text). They explain how an editor can select a product image, add alternative text and save it. They can’t tell you who has permission in your business or what your theme displays.

[Download the source-check sheet](/downloads/ai-research-source-check.csv). Open it in your spreadsheet application and use the Shopify row to try the process. Enter the passage and the date you checked it. Put the store test in the expected result column. Keep the actual result open until you’ve seen it.

With permission, have the person who normally manages the catalog save a useful description on a test product. Reopen it. On the storefront preview, inspect the corresponding image in the browser’s accessibility tree or listen with a screen reader. Did the intended description reach the customer? If the saved wording and the storefront disagree, you have a specific problem to show the developer.

## Ask somebody to disprove the recommendation

Give a second reader the source table. Another model can do this pass if the material is appropriate to share.

> Which recommendations depend on an untested permission, an old price or an assumption about a plan? Identify the row and the source passage. Flag sources that repeat one another. State exactly what we need to see before we can decide.

Go back to the originals to resolve differences. Two models finding the same help page still leaves you with one help page.

## Keep the evidence with the decision

In our [ZINC Fusion v16 project](/work/zinc-fusion-v16/), the design brings market and policy information together with source dates and gaps in the data. The same principle applies to a spreadsheet. A buyer needs to know when a price was checked and which condition could change it.

For this example, the recommendation is to put the platform on the shortlist and make the catalog demonstration a condition of purchase. Give that test to the editor who will do the work. Save their result with the tool, research date and source.

That’s the part of [business intelligence](/services/business-intelligence/) I care about. If the next purchase is advertising, use the [channel guide](/blog/seven-digital-channels-which-to-skip/) to identify the requirement you’ll check before committing the budget.`,
  },
  {
    id: 90018,
    slug: 'ai-competitor-research-prompts',
    primaryService: 'business-intelligence',
    title: 'AI Competitor Research: Prompts That Require Proof',
    description: 'Compare competitors with public evidence and copyable AI prompts. Build an offer matrix, challenge assumptions and keep private revenue and ad spend unknown.',
    keywords: ['AI competitor research prompts', 'competitor analysis', 'public evidence', 'competitive research'],
    authorName: 'Kirk Musick, MS, MBA', authorId: 1, layer: 'Intelligence', related: ['business-intelligence', 'ai-search-optimization'],
    dateGmt: '2026-10-07T00:18:00Z',
    modifiedGmt: '2026-12-12T14:10:00Z',
    markdown: `One agency includes the writing in a website proposal. Another expects you to supply every word before the build starts. The second price is lower.

Which one costs less?

That depends on what it will cost you to get the copy written. An AI comparison that ranks the two prices without spotting that difference has saved you the time it takes to make a bad decision.

## Give the research a buyer

For this example, imagine you run a local service business. You need a website that explains your services and lets customers request an estimate. Nobody on staff has time to write the pages.

Pick agencies that serve the same market and offer that kind of project. List the work you need someone to do, including interviews, writing, revisions and publishing. Decide whether you’re comparing a one-time fee or the first year’s cost with ongoing support.

The four prompts below take you from finding pages to testing an improvement on your own site. Use a tool with working search and source links. [OpenAI web search](https://developers.openai.com/api/docs/guides/tools-web-search) and [Gemini grounding](https://ai.google.dev/gemini-api/docs/google-search) show two ways applications can supply them.

## Find the terms a buyer can see

> Find the public service, pricing and process pages for [businesses] that cover [customer need] in [market]. For each, give the direct page URL, date checked and the wording that describes who does the work. Separate the company’s claims from what the page demonstrates. Leave unstated terms unknown. Use public pages only.

Open each URL and read the surrounding copy. “Content support” might mean a planning call, a proofread or a writer interviewing the owner. Look at the scope and exclusions before you decide which it means.

[Open the competitor evidence spreadsheet](/downloads/competitor-public-evidence.csv) and duplicate the blank row for each offer. Use the observation date with its time zone. Keep what you saw, what the company promises and what you’d like to test in separate columns.

## Compare the same work

> Use only these checked records. Put one comparable offer on each row. Include the writing responsibility, number of pages and revisions, published price, currency, ongoing fees, stated exclusions and next step for a buyer. Tie each fact to its source URL. Mark anything missing unknown. Leave out estimates of private revenue, profit, conversion rates and ad spend.

A fictional comparison might look like this.

| Question | Agency A | Agency B | What the buyer still needs |
| --- | --- | --- | --- |
| Who writes the pages? | Agency interviews the owner and drafts them | Client supplies approved copy | Cost and time for a separate writer |
| Which changes are included? | One round of copy edits | Design revisions mentioned | Whether B also edits supplied text |
| What does it cost? | Project fee on request | Starting price displayed | Quotes for the same scope, currency and period |
| How do you start? | Book a call | Submit a brief | Whether you have enough information for either step |

A missing price tells you the buyer has to ask. A starting price tells you where the seller begins. Neither gives you the final cost of this project.

![Match public terms, leave private figures unknown and test an improvement on your own page.](/media/blog-review/public-evidence.svg)

## Look for the comparison that falls apart

> Review the table from the perspective of a buyer who needs [requirement]. Identify every conclusion that changes with different scope, currency, billing period or exclusions. Cite the rows involved and write the question a buyer should ask to resolve each one.

In our example, ask both agencies for a quote that covers interviews, original copy, approvals and publishing for the same list of pages. You can tell the buyer who offers writing today. You’ll have to wait for the matching quotes to rank the costs.

## Turn one observation into a test

> Which unanswered customer question also applies to our page? Use the evidence above and our supplied page copy. Identify the relevant row, propose one change using only our confirmed terms and suggest how we could tell whether it helped.

Say your own service page uses the phrase “content support.” Replace it with the steps your team actually handles, what the customer supplies and when approval is due. Give the revised page to a prospective buyer and ask, “Who’s writing the first draft?” Let them answer without a hint.

For a longer [reporting check](/services/business-intelligence/), have the person who handles estimates record how often an inquiry needs a follow-up about copy. Compare the share of comparable inquiries before and after the change, with the dates and total counts beside it. If research points you toward a new ad channel, use the [channel planning guide](/blog/seven-digital-channels-which-to-skip/) to check your own capacity and economics first.

You can learn a great deal from the questions a competitor answers well. Their profit margin isn’t one of them.`,
  },
];
