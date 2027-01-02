import type { AddedArticle } from './article-additions';

export const articlePlatformBasics: AddedArticle[] = [
  {
    id: 90019,
    slug: 'merchant-center-basics',
    primaryService: 'shopping-ads',
    title: 'Merchant Center Basics: Set Up a Reliable Product Feed',
    searchTitle: 'Merchant Center Basics: A Reliable Product Feed',
    description: 'Set up Google Merchant Center with a verified store, one reliable product source and clear checks for price, stock, shipping and product eligibility.',
    keywords: ['Google Merchant Center basics', 'product feed setup', 'Google Shopping', 'product data'],
    authorName: 'Jaymie Wilhoit',
    authorId: 2,
    layer: 'Demand',
    related: ['shopping-ads', 'shopify'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `Your store changes the price of a bottle from $28 to $30. Who tells Google?

That little question will help you choose how to set up Merchant Center. Putting a product online once is the easy part. You need a way to keep its price, stock and buying details current when a sale ends, a shipment arrives or somebody buys the last navy bottle.

Merchant Center holds the product information Google can use for eligible shopping results. A feed is one way to get your catalog into it. Before you upload anything, find out whether your store is already sending those details.

## Find the account your business controls

Check who can open Merchant Center on behalf of the business. Confirm the account, business details, countries you sell in and exact store address. If this is genuinely your first account, set it up with access the business can maintain.

Google’s [verification and claiming guide](https://support.google.com/merchants/answer/11586344?hl=en) walks you through connecting the website. Verification establishes that you can manage the site. Claiming associates its address with your Merchant Center account. A store missing from a dropdown is a good reason to double-check which account you’ve signed in with before creating another one.

Open the public store, too. Look for contact information, shipping terms, returns and a working checkout. If you have to ask somebody on your team where the returns policy is, shoppers could probably use a little help finding it.

## Who updates the price and stock?

Find out where your team changes stock levels, prices and product IDs. Those answers tell you which system should supply each field, how often it changes and who should investigate a missed update.

If you run the catalog in Shopify, the [Google & YouTube connection walkthrough](/blog/shopify-google-merchant-center-checklist/) covers the store requirements, account selection and first synced product. On another platform, check its maintained connection to Google first.

A file can work well if someone can generate it accurately and refresh it whenever your offers change. The more often stock moves, the more important that last part becomes. Compare Google’s [product upload options](https://support.google.com/merchants/answer/11586438?hl=en) with what your team can reliably keep up with. If you already have two sources supplying the same item, settle which one controls each field before adding a third.

## Follow one bottle through the setup

Here’s a fictional US store with a navy 750 ml bottle. We’ll keep the item, country and currency the same all the way through.

| Where to look | What the example shows | What you’re checking |
| --- | --- | --- |
| Store catalog | BOTTLE-NAVY, 750 ml, $28, in stock | The exact option the store can sell |
| Latest submission | BOTTLE-NAVY, 28 USD, link selects navy | The right details left the store |
| Processed item in Merchant Center | 28 USD, in stock, no outstanding issue shown for this destination | Google has processed the expected details |
| Product page and cart | Navy, 750 ml, $28 | A customer can choose and buy that bottle under the stated terms |

Keep the [product data specification](https://support.google.com/merchants/answer/7052112?hl=en) open while you compare the title, image, identifiers, options, currency, price and availability. Requirements vary by product and destination. Ask for the actual manufacturer identifier where it applies. Never invent one to get past a missing field.

Use a blank row in the [product comparison sheet](/downloads/product-variant-comparison.csv) for your own item. Start with the catalog, copy the last submission, then open the processed link on your phone. Record the option you see before changing anything. Check shipping and returns against what the store offers at checkout for that address.

## Wait for the next price change

Now let’s put that $30 price through its paces. Follow a real approved change, or use a product you have permission to test. Write down when it changed and when the source last ran.

- **The submission still says $28.** Check the update schedule and whether the integration picked up the change.
- **The submission says $30 and Merchant Center still shows $28.** Check processing time and the item’s issue details. The [feed diagnostics guide](/blog/merchant-center-feed-diagnostics/) helps you follow a specific flag.
- **The processed price is $30 and checkout still says $28.** Look at the selected variant, sale dates and store pricing before changing the feed again.

Reopen the item after the update and check its eligibility for the destination you care about. Repeat with a simple product, a product with several options, an unavailable item and one with delivery restrictions. Give any unresolved issue to someone who can fix it and put a date beside the next check.

Keep those results with your [store launch checklist](/blog/shopify-seo-launch-checklist/). Eligibility is one part of getting ready for [Shopping ads](/services/shopping-ads/). Whether the product appears and sells is a separate question. For now, make sure the person who changed the price knows where to check that the $30 reached Google.`,
  },
  {
    id: 90020,
    slug: 'tiktok-ads-basics',
    primaryService: 'tiktok-ads',
    title: 'TikTok Ads Basics: Build and Check Your First Campaign',
    searchTitle: 'TikTok Ads Basics: Build and Check a First Campaign',
    description: 'Build a TikTok campaign around one outcome. Check account access, events, audience, budget, creative and the landing page before evaluating results.',
    keywords: ['TikTok ads basics', 'TikTok campaign setup', 'paid social', 'conversion tracking'],
    authorName: 'Jaymie Wilhoit',
    authorId: 2,
    layer: 'Demand',
    related: ['social-ads', 'business-intelligence'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `You’ve got a video of a travel bag swallowing an impressive amount of luggage. It’s fun to watch. Would you pay to show it to more people?

If the reason you’re advertising is to sell bags on your website, start with what you can afford to spend to get a first order. Then you can choose a campaign, a video and a checkout test that all answer the same question.

## How many orders would make the test worthwhile?

Let’s give our imaginary shop a $20 advertising allowance per first order after product, delivery and other costs. The owner approves up to $400 for the whole test. At full spend, the shop would need 20 first orders attributable to the campaign to meet that allowance.

That’s the target. The campaign could deliver fewer orders or none at all. Use the [order acquisition calculator](/blog/what-can-you-afford-to-spend-on-an-order/) to work out your own allowance. If you’re still choosing where to spend it, the [channel planning guide](/blog/seven-digital-channels-which-to-skip/) will help you compare the test with your other options.

Use the [campaign test brief](/downloads/campaign-test-brief.pdf) to record your limit, the review date and the person who can pause the campaign. Include a reason to stop early, such as a broken checkout or an event that starts counting purchases twice. Those are much easier decisions to make before the first dollar goes out.

## Get a purchase through before you buy traffic

Check that the business controls the ad account, payment details and identity you’ll show on the video. Have the product URL, approved footage, music permissions, current stock and shipping terms handy.

For website sales, get the person who looks after your tracking to run an authorized test order with you. In [TikTok Events Manager](https://ads.tiktok.com/resources/help/article/about-tiktok-events-manager?lang=en), check the event source, event name and test time. Match the completed test order to the purchase event. Look for duplicates and check that an abandoned checkout doesn’t count as a sale.

If the order went through and the event didn’t, fix the tracking and run the same test again before you advertise.

## Build the campaign around that purchase

Open TikTok Ads Manager and follow the [campaign setup instructions](https://ads.tiktok.com/resources/help/article/campaign-set-up) for the flow available in your account. Automated and manual setups can show different controls. The decisions you’ll want to check for this example are below.

| Where you are | What to choose for the bag test | What to double-check |
| --- | --- | --- |
| Campaign | A clear test name and a sales objective that supports your website | The shop’s website is where the order will happen |
| Ad group | Website destination, correct event source and purchase event | The event matches the one you just tested |
| Ad group | Audience, selling market, placements, schedule and spending controls | You can ship to the places you’ve selected and afford the entire run |
| Ad | Business identity, video, caption, product link and call to action | The shopper can buy the same bag on the advertised terms |

Use TikTok’s [ad group instructions](https://ads.tiktok.com/resources/help/article/create-ad-group?lang=en) to confirm the controls for your objective. Start with a question you can answer. If you’re comparing two ways to show the bag, keep the offer and intended audience consistent. Splitting a small budget across several similar audiences at the same time can leave you wondering which change mattered.

## The $40-a-day wrinkle

Say you’d like to run one ad group for ten days. Dividing $400 by ten gives you $40 a day. Try putting that amount into the daily campaign budget and you’ll see why the type of budget matters.

TikTok’s [budget guidance](https://ads.tiktok.com/resources/help/article/budget) says a daily campaign budget must exceed $50 and a daily ad group budget must exceed $20. The lifetime minimum for an ad group depends on the number of days. A $400 lifetime allocation for this ten-day example can fit those published minimums, but check the actual options and any campaign limit in your account before approving it.

Lifetime spend can vary from day to day. You can’t switch between daily and lifetime budget types once the campaign or ad group is live. Review the saved amount, budget type, start and end dates, and account time zone together. If the available setup would exceed your limit, change the plan or hold the test.

## Watch it the way your customer will

One video might show everything you can pack. Another might show how to reach the inside pockets without unpacking the rest of the bag. Check the rights, captions, sound and crop in each available placement preview, using TikTok’s [ad creation guidance](https://ads.tiktok.com/resources/help/article/ad-set-up).

Now put the preview down and open the link on your phone. Can you find the exact bag, see when it will arrive and complete checkout? Use the [landing page checklist](/blog/paid-media-landing-page-checklist/) to review the details. In the [TikTok rows of the settings sheet](/downloads/social-campaign-settings.csv), compare the sample ad group with yours and record the saved event, budget and dates beside the plan.

![A submitted campaign still needs approval, delivery, working measurement and a review of business results.](/media/blog-review/campaign-checkpoints.svg)

After submitting, check the review status and whether the ad starts delivering. At your agreed review date, open both TikTok’s report and the store’s orders.

## What if the shop gets 16 first orders?

Suppose you spend the full $400 and the shop records 16 distinct first orders during the test. That’s $25 of TikTok spend for every first order across the store. Even if you gave the video credit for all 16, you’d still be above the $20 allowance for that period.

Those orders may have come through email, search or another route. Record TikTok’s attributed purchases separately, with the reporting date and attribution window. Where you have permission, compare the matched orders with the store records. A match tells you which order TikTok counted. It can’t tell you whether the customer would have bought the bag anyway.

Before you put more into [TikTok ads](/services/tiktok-ads/), check where people stopped. If they watched the packing demonstration and never opened the product, revisit the offer and call to action. If they got as far as shipping, take another look at the delivery cost and timing. That gives the next video or store edit a specific job.`,
  },
  {
    id: 90021,
    slug: 'meta-ads-basics',
    primaryService: 'social-ads',
    title: 'Meta Ads Basics: Match the Goal, Creative and Outcome',
    description: 'Set up a focused Meta advertising test. Match the objective to a business goal, check budget and placements, then review creative and actual outcomes.',
    keywords: ['Meta ads basics', 'Facebook advertising', 'Instagram ads', 'campaign setup'],
    authorName: 'Jaymie Wilhoit',
    authorId: 2,
    layer: 'Demand',
    related: ['social-ads', 'business-intelligence'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `A $20 lead sounds pretty good. How many of those people can you actually help?

Imagine you offer consultations in a particular service area. Someone outside that area might fill in every box on your form, give you a perfectly good phone number and be ready to book. You still can’t take the job. That’s worth knowing before you ask Meta to find you more people like them.

Let’s build a first campaign for consultation requests and make sure you can tell what a useful one costs.

## Agree on what counts before you open Ads Manager

Sit down with the person who answers inquiries. For this example, a valid request comes from a real person asking for a consultation. Count them once, even if they’ve sent the form twice. A qualified request comes from someone you can reach who needs a service you offer in an area you cover.

Decide who will follow up and where they’ll record the answer. Ask only for details you need to respond and check the fit. If nobody has called yet, keep that request in the follow-up list. It hasn’t had a chance to qualify.

Use Meta’s [campaign objective guide](https://www.facebookblueprint.com/student/path/211544-ads-manager-objectives) to match the setup to the result you need. For our example, that’s **Leads**. A traffic campaign could answer a question about visits. We need to know whether someone asked for a consultation. For an online store, you’d choose the purchase outcome and check the orders instead.

## Where will the customer send the request?

This business wants the consultation form on its own website, so we’ll use **Website** as the conversion location where available. Meta’s [2023 lead generation guide](https://about.fb.com/ltam/wp-content/uploads/sites/14/2023/11/LeadGenerationGuide.pdf) shows how a website journey differs from an instant form inside Meta. Its [course on objectives and conversion settings](https://www.facebookblueprint.com/student/path/253165-selecting-objectives-course) explains which decisions belong at campaign and ad set level. Check the options in your own account before following the example.

An instant form can save your customer a trip to the website. It also gives your team another place to receive requests. If your setup allows both routes, send an authorized test through each and find out where each one lands.

For the website form, try submitting with a required field missing. Look for a helpful error and check that the attempt didn’t count as a successful lead. Correct it, submit a valid test and have your colleague confirm one request arrived. With the appropriate consent, check that the right website event source records one completion.

If that event is missing, have the person who manages it fix the connection. Swapping in a page view to get through setup changes the [outcome you’re asking Meta to pursue](https://www.facebookblueprint.com/student/path/211544-ads-manager-objectives).

## Put the offer into the campaign

Before you build, check who controls the account, billing and the Facebook or Instagram identity customers will see. Agree on the total spend, dates and review owner. Page two of the [campaign test brief](/downloads/campaign-test-brief.pdf) has room for those choices. Use the last page to check them before submission.

| In Ads Manager | Plan for the consultation offer | Check before submitting |
| --- | --- | --- |
| Campaign | Leads, with a name that identifies the test | The objective matches the consultation request |
| Ad set | Website, the right event source and the successful form event | Your test request arrived and was measured once |
| Audience | The area you serve and the permitted audience settings | The locations match the ones you can actually cover |
| Budget and schedule | Approved amount, budget type, dates and time zone | The spending controls cover the full run within your limit |
| Placements | The places where you want the ad to appear | The offer, location and call to action remain readable |
| Ad | Correct identity, approved creative and the consultation link | The service page explains the same offer and the form works on a phone |

Meta’s [budget and placement course](https://www.facebookblueprint.com/student/path/211542-ads-manager-budgeting-course) covers the available choices. Check how your account applies the budget and spending limits. A daily amount alone won’t tell you the maximum you’ve authorized for the entire test.

Try two approved ways of showing the same offer. One ad could explain what you’ll cover on the call. Another could show what the customer can bring along. Keep the audience and offer steady so you can learn something from the comparison. Confirm usage rights and watch for awkward crops. If the preview cuts off the city name at the bottom of the image, move it where people can see it.

Follow the [landing page checklist](/blog/paid-media-landing-page-checklist/) on a phone. Record the final choices for the campaign, ad set and ad in the [settings sheet](/downloads/social-campaign-settings.csv). Pay particular attention to any automatic choices that changed where people can respond.

![Check campaign approval and delivery before comparing measured submissions with the requests the business can serve.](/media/blog-review/campaign-checkpoints.svg)

## What did a useful request cost?

Check approval and delivery after submission. When it’s time for the review, line up spend, the results Meta attributed to the campaign and the actual inquiries for the same period. Record the attribution window and allow for follow-up. Count each request once.

Here are fictional results for requests traced to the test.

| What we counted | Calculation | Cost |
| --- | --- | --- |
| 15 valid, distinct inquiries | $300 spent ÷ 15 | $20 per valid inquiry |
| 6 qualified inquiries | $300 spent ÷ 6 | $50 per qualified inquiry |

That explains the $20 lead. For planning the next round, the more useful figure is $50 per request the business can serve. You’ll need to know which people became paying customers before you can calculate the cost of acquiring one.

Take a look at the other requests before changing the ad. If most came from outside your area, check the location settings, the copy and the service description. If calls went unanswered, agree on the next follow-up. If people expected something quite different from the consultation, make the offer clearer.

That’s the part of [managing social ads](/services/social-ads/) I’d take back to the [channel plan](/blog/seven-digital-channels-which-to-skip/). Knowing why a good-looking request went nowhere gives you a much better starting point than ordering another round of images.`,
  },
  {
    id: 90022,
    slug: 'ai-search-content-strategy',
    primaryService: 'ai-search-optimization',
    title: 'AI Search Content Strategy: Build Answers With Evidence',
    searchTitle: 'AI Search Content Strategy: Answers With Evidence',
    description: 'Build a practical AI search content strategy: answer real questions, verify facts, check indexing and record citations without confusing samples with coverage.',
    keywords: ['AI search content strategy', 'generative search optimization', 'AI Overviews', 'content evidence'],
    authorName: 'Kirk Musick, MS, MBA',
    authorId: 1,
    layer: 'Intelligence',
    related: ['ai-search-optimization', 'seo', 'business-intelligence'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:53:59Z',
    markdown: `Suppose an AI answer cites your website and tells a prospective client you can connect their accounting software to a dashboard. Your service page says you build dashboards. Nobody has checked that particular connection.

Do you count the citation as a win? I’d start by finding out exactly what the customer was told and which sentence on your site could support it.

Build your AI search content strategy around questions your business can answer accurately. Then check what gets repeated about you, especially where it goes beyond what you can deliver.

## Choose the decision, then check the evidence

Read recent inquiries, search queries and product or service reviews. Look for a question where a better answer would change what someone does next. For the dashboard example, one question is whether a specific integration works. Another is what the buyer needs to bring to a planning meeting. Those questions require different evidence.

To verify an integration, get the current documentation for both systems and have the person responsible for implementation confirm what works under the buyer’s conditions. Until then, explain what you need to check before committing to a connection. A list of familiar software logos won’t settle it.

For the planning question, you can show the buyer how to prepare a useful set of requirements now. Here’s an illustrative brief.

| Editorial decision | What goes in the article |
| --- | --- |
| Customer question | What should I prepare before hiring someone to build a dashboard? |
| Answer to give first | Identify the decision, list the systems that hold the records and agree on the measures |
| Evidence to gather | Current system documentation, approved definitions and a sample calculation with sensitive details removed |
| Demonstration | Complete one row showing the source, owner, dates, permissions and measure |
| Limits | Keep credentials out of the worksheet. Flag connections and access that still require confirmation |
| Where the article belongs | The Business Intelligence category alongside the reporting service |
| Reader test | Can the buyer put together the list without guessing what a figure means or sharing a password? |

Use the [brief worksheet](/downloads/content-brief-worksheet.pdf) to assign each important claim to a reviewer and record the source that supports it. If you use a model to compare drafts, give it the approved material and ask it to identify gaps. Open every cited source yourself. A reference can be perfectly real and still fail to support the sentence beside it.

## Put enough of the answer on the page to use it

Take the demonstration in that brief. “Gather your data” leaves the buyer with most of the work. A filled example shows what to request.

| Source | Person responsible | Coverage requested | Access needed | Measure |
| --- | --- | --- | --- | --- |
| Store orders and refunds | Ecommerce manager | Prior 12 complete months | Read access to approved fields | Net merchandise sales with an agreed refund cutoff |

The manager still needs to approve access through the business’s usual process. Keep passwords and private records out of the example. Explain how the buyer can [check a sample calculation](/blog/business-intelligence-basics/) before contacting the [reporting team](/services/business-intelligence/).

Keep the instructions in the visible text, identify the author or technical reviewer and put any limitations next to the claim they qualify. Check prices, specifications and service details against the records that supply them. Follow the [content brief process](/blog/content-briefs-search-intent-internal-links/) to carry the evidence into the finished copy.

Give the article one primary category and service. Our [content hub guide](/blog/build-a-content-hub-people-can-use/) explains how those routes work. The dashboard article belongs with reporting. This guide belongs with [AI search optimization](/services/ai-search-optimization/) and the [AI search article collection](/blog/category/ai-search-optimization/). A useful cross-link lets someone check a related detail without sending them through a second version of the same article.

## Confirm Google can use the correct page

Google’s [guidance for generative search features](https://developers.google.com/search/docs/appearance/ai-features) says a page has to be indexed and eligible for a search snippet to be considered for features such as AI Overviews and AI Mode. There’s no special AI markup required, and satisfying those conditions doesn’t guarantee a citation.

Inspect the published URL in Search Console. Check crawl access, indexing and what a visitor can actually read. If Google selected a different address, [compare the canonical URLs](/blog/search-console-canonical-indexing-debugging/). If the critical instructions disappeared in the template, restore them. These checks belong in the existing [SEO review](/blog/four-pillars-of-seo-operators-view/).

## Score the answer separately from the citation

Save the exact question, the system you asked, the date, relevant location and any linked sources. Read the answer against the approved facts. Repeat the same questions later and record changes in both the answer and the links. The [AI search visibility guide](/blog/ai-search-results-and-generative-search-optimization/) covers what individual platforms can tell you.

For the software example, a citation alongside an unsupported promise goes in two columns. You observed a link. You also found an inaccurate claim. If your own page overstates compatibility, fix the wording. If the page clearly explains the limit, preserve the evidence of the incorrect answer and check again before rewriting an accurate explanation.

Keep those observations alongside traffic and qualified inquiries when you review [AI search performance](/services/ai-search-optimization/). On the next sales call, ask which systems the buyer expected you to connect. If they were promised something you can’t deliver, find out where they read it.`,
  },
  {
    id: 90023,
    slug: 'business-intelligence-basics',
    primaryService: 'business-intelligence',
    title: 'Business Intelligence Basics: From Records to Decisions',
    searchTitle: 'Business Intelligence Basics: Records to Decisions',
    description: 'Understand what business intelligence does: connect source records, define metrics, build useful reports and turn a business question into a verified action.',
    keywords: ['business intelligence basics', 'business reporting', 'data definitions', 'decision support'],
    authorName: 'Kirk Musick, MS, MBA',
    authorId: 1,
    layer: 'Intelligence',
    related: ['business-intelligence', 'apps'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `The store says $240. The dashboard says $160. Someone in accounting has $150. All three totals can come from the same records without a single arithmetic mistake.

Before anyone changes the dashboard, ask which orders belong in the report and what happens to a refund that comes in later. That answer determines which number you can use.

Business intelligence is the work of turning records into a decision someone can defend. Start by naming the person who has to make it and what they might do differently.

## Which sales are we counting?

Suppose a store owner wants to know how much merchandise revenue remained on orders placed during a promotion. The owner is deciding whether to repeat the offer. You’ll need the original orders, discounts and any merchandise refunds tied to those orders.

The orders placed during the promotion are your **cohort**. Let’s say the offer ran May 1 through May 7. Count refunds on those orders through May 31. Use Central time for both dates and US dollars throughout. Leave tax and shipping out of both sides of the calculation.

**Net merchandise sales for the cohort = merchandise charged after discounts − merchandise refunded on those same orders by the cutoff.**

Here’s a fictional sample you can check by hand.

| Order | Merchandise after discounts | Merchandise refunded by cutoff | Net merchandise sales |
| --- | --- | --- | --- |
| A | $80 | $0 | $80 |
| B | $100 | $20 | $80 |
| C | $60 | $60 | $0 |
| Total | $240 | $80 | $160 |

The $240 figure tells you what customers originally paid for the merchandise. The $160 figure answers the owner’s question as of the cutoff.

Where did accounting get $150? Both the $20 and the $60 refunds went through by May 7. So did a $10 refund on an April order. No further refunds came in on these three orders through May 31.

Accounting took the $240 and subtracted all $90 refunded that week. That leaves $150. For the promotion, only $80 belonged to those orders. Follow the $10 back to the April receipt and you can explain the difference without changing a single formula.

## Make the number reproducible

Download the [metric definition worksheet](/downloads/metric-definition-check.csv). The first example follows the three orders. The second shows what accounting counted that week. Give a colleague the original order and refund records, the formula and the dates. Have them calculate the result independently and enter what they got beside the expected $160.

For your own report, give each measure a row and settle four questions.

- **What does one row represent?** An order, an item on an order and a refund are different records. If an order has several items, check that you haven’t added its full total once for each item.
- **Which records belong?** Name the source, currency, time zone, exclusions and refund cutoff. Preserve the order IDs that let you trace a difference.
- **How current is the source?** Show the last successful update and any missing dates. A failed import leaves a gap. Zero sales is a different finding.
- **Who can approve the definition?** Give that person the example and the exceptions. If a later refund changes the total, keep the earlier figure with its cutoff and date the revision.

When you compare promotions, allow each cohort the same amount of time for refunds. Otherwise the older promotion has had longer to accumulate returns. Even a perfectly reconciled sales figure still leaves costs and margin to check before you repeat the offer.

## What exactly did Analytics record?

Google’s [GA4 reporting guide](https://developers.google.com/analytics/devguides/reporting/data/v1/basics) describes how to request data for a property, date range, dimensions and metrics. Those choices tell you what Analytics returned. You still need to establish which business question that report answers.

For instance, the [GA4 purchase specification](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#purchase) keeps shipping and tax separate from merchandise value. [Trace one order through checkout](/blog/ga4-ecommerce-event-validation/) and compare what was sent with the store record. A recorded purchase, a purchase credited to an ad and an order in the store can describe the same transaction. Adding them together would count it several times.

For a [marketing channel decision](/blog/seven-digital-channels-which-to-skip/), keep attribution rules, reporting windows and any gaps visible beside the figures. Separate forecasts from recorded outcomes. In [ZINC Fusion v16](/work/zinc-fusion-v16/), a procurement forecasting project in development, a buyer needs to know both when the source data was collected and how far ahead each scenario looks.

## Who needs the result?

On a client project, our team built reporting into a staff application alongside assignments and service histories. The public website explained the service to potential buyers. Staff needed to see which work belonged to them and what had already happened. Those are different reasons to open a screen.

If the person reading a report also needs to assign work or record what happened next, [scope the first workflow for the app](/blog/scope-first-business-app-workflow/) before adding more charts.

For the store owner, show the $160 alongside a comparable promotion, the refund cutoff and the source date. Name the next action, who owns it and when they’ll review the result. The test of a [business intelligence report](/services/business-intelligence/) is whether someone else can reproduce the figure and explain why the $10 refund belongs in a different calculation.`,
  },
];
