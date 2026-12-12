export type AddedArticle = {
  id: number;
  format?: 'feature';
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  authorName: string;
  authorId: number;
  layer: 'Build' | 'Demand' | 'Intelligence';
  primaryService: string;
  related: string[];
  markdown: string;
  dateGmt: string;
  modifiedGmt?: string;
};

// Original editorial additions. Examples describe test procedures, not client results.
export const articleAdditions: AddedArticle[] = [
  {
    id: 90001,
    slug: 'ga4-ecommerce-event-validation',
    primaryService: 'business-intelligence',
    title: 'GA4 Ecommerce Event Validation: Trace the Order',
    description: 'Validate GA4 ecommerce events from product view to purchase. Check item data, transaction IDs, value, consent and reporting against a controlled order.',
    keywords: ['GA4 ecommerce event validation', 'GA4 purchase event', 'ecommerce analytics', 'transaction ID', 'DebugView'],
    authorName: 'Kirk Musick, MS, MBA',
    authorId: 1,
    layer: 'Intelligence',
    related: ['business-intelligence', 'shopify'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:42:18Z',
    markdown: `Your customer pays $70. Google Analytics 4 records a purchase value of $60. Before anyone “fixes” the missing $10, pull the order.

In this example, the customer bought two bags at $30 each. Shipping was $6 and tax was $4. Both systems have the right number. If your tag sent $70 as the merchandise value and also reported shipping and tax separately, you have a measurement problem.

![The two bags cost $60. Shipping adds $6 and tax adds $4, bringing the amount paid to $70.](/media/blog-review/purchase-value-map.svg)

## Work out the expected purchase before you open GA4

Start with an order you have permission to place and can identify in the store. Agree with the person responsible for the books on how to handle the order and any refund. Keep customer details out of the test record.

According to Google’s [purchase event reference](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#purchase), **value** is the sum of each item’s price multiplied by its quantity. Use the discounted unit price when a discount applies. Send the currency with the value, put shipping and tax in their own fields and use a unique **transaction_id** to identify the purchase.

Here’s what to look for in the event from the bag order. The example shows the event name and its fields together so you can compare them with the receipt. Your store’s integration determines how to send them.

\`\`\`json
{
  "event": "purchase",
  "transaction_id": "TEST-1001",
  "currency": "USD",
  "value": 60,
  "shipping": 6,
  "tax": 4,
  "items": [
    { "item_id": "BAG-BLK", "item_name": "Black day bag", "price": 30, "quantity": 2 }
  ]
}
\`\`\`

Copy the order ID, expected quantities and amounts into the [order test sheet](/downloads/ga4-order-test.csv). Leave the observed values blank until you’ve seen what the store sends. A spreadsheet that agrees with itself has passed a very limited test.

## Follow the order through checkout

Have the person who maintains tracking join you. You’ll need access to the right Analytics property and a device you can use for the test. Match your store’s actions to the events in Google’s [ecommerce guide](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce). Agree on what should trigger each event and which integration sends it.

1. Connect the site through Google Tag Assistant, or use Preview in Tag Manager. Follow the [DebugView instructions](https://support.google.com/analytics/answer/7201382?hl=en) for your own device. In Analytics, open **Admin → Data display → DebugView** and select that device.
2. In the connected tab, select a variant, add it to the cart, change the quantity and start checkout. Pause after each action to check the event. Watch the item ID and quantity. A cart that displays two bags can still send the original quantity of one.
3. Complete the purchase. Open the purchase event, match the transaction ID to the order and compare the **items** list, currency, value, tax and shipping with your calculations.

If the event is missing, check the property, browser tab, device and consent choice first. Privacy settings or denied Analytics consent can keep events out of DebugView. Record that limit and check the consent implementation with the person who manages it. Keep the visitor’s choice intact. Installing another purchase tag at this point risks sending two events when consent is granted.

## Try to break the result

Reload the confirmation page before leaving it. A reload should never create a new order. Check the actual submissions as well as the transaction ID. A store integration and a custom tag can both send a purchase even when the report shows only one.

| Test using the example order | Expected result | Where to look if it fails |
| --- | --- | --- |
| Original checkout | Two $30 bags, $60 value, $6 shipping, $4 tax | Check which order total supplies the value |
| Separate order with $5 off each bag | Two $25 bags and $50 value | Check whether a discount was subtracted twice |
| Confirmation page reload | Same order ID and no new purchase submission | Look for another sender or a trigger tied to a page load |
| Refund of one full-price bag | Original transaction ID, one refunded item, $30 merchandise refund | Compare the refund record with the item details sent |
| Declined payment | No completed purchase | Check whether the tag fires on the payment button |

Repeat the test with multiple products and any accelerated checkout you offer. A purchase that works on the standard route tells you very little about a route that skips it. Google’s [implementation examples](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce) cover both purchase and refund events.

Close the test session. If the developer added **debug_mode** manually, remove that parameter. Setting it to false leaves debugging enabled.

## Reconcile the transaction that made it into the report

Once GA4 has processed the data, find the test transaction in the same property. Check the reporting dates, currency and definition of revenue. Record the result alongside the observed event and account for any filters, consent gaps or later refunds. Keep test orders out of your commercial analysis.

Repeat this check after [changes to your Shopify store](/services/shopify/). If the order and the processed merchandise value agree but two channels both claim the sale, you have a [channel attribution question](/blog/seven-digital-channels-which-to-skip/). Settle how you assign credit before the next [business intelligence report](/services/business-intelligence/) drives a budget decision. Leave the $60 alone.`,
  },
  {
    id: 90002,
    slug: 'search-console-canonical-indexing-debugging',
    primaryService: 'seo',
    title: 'Search Console Canonical Debugging: Follow the Evidence',
    description: 'Debug canonical and indexing problems in Search Console. Compare indexed and live evidence, redirects, canonicals, internal links and sitemap URLs.',
    keywords: ['Search Console canonical debugging', 'Google-selected canonical', 'URL Inspection', 'indexing problems', 'technical SEO'],
    authorName: 'Kirk Musick, MS, MBA',
    authorId: 1,
    layer: 'Demand',
    related: ['seo', 'web-design'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `The product page is live. It loads, the canonical tag points to the right URL and Search Console still shows a different one. Check the date of Google’s last crawl. You may be looking at the version you replaced yesterday.

A canonical URL represents a group of duplicate pages. The address your site recommends and the one Google selects can differ. Compare the content and the signals each address sends before you touch the template.

## Are these actually the same page?

Take the example from the [duplicate content guide](/blog/duplicate-content-isnt-a-penalty-but-its-a-tax/). An email sends shoppers to a blue bag with a campaign parameter on the URL. The same bag is available at a clean address without that parameter.

Open the [canonical inspection sheet](/downloads/canonical-inspection.csv). Start a row for the campaign URL and copy it exactly, including the hostname and everything after the question mark. Put the clean product address in the preferred URL column. Open both in a browser. Compare the product, options and purpose of the two pages. A matching headline alone won’t establish that they’re duplicates.

In Search Console, paste the campaign address into URL Inspection and expand the indexing details. Record the last crawl, user-declared canonical and Google-selected canonical when available. Repeat for the clean address and inspect any third URL Google selected. Record missing information as unavailable.

Google’s [URL Inspection documentation](https://support.google.com/webmasters/answer/9012289?hl=en) makes an important distinction. The indexed result describes the version Google has on file. The live test checks the page Google can fetch now. Only the indexed result can tell you which canonical Google selected.

## When Google has already picked the right URL

Suppose the campaign URL declares itself as canonical and a category links to it, but Google selects the clean product URL. If both addresses show the same bag, Google has already made the choice you wanted. Correct the conflicting tag and category link. Trying to get both versions indexed would defeat the purpose.

| What you find | What to check before changing anything |
| --- | --- |
| The live page declares the right URL and the indexed crawl predates the fix | Check the competing URL and wait for a newer crawl before judging the result |
| An old product address now redirects | Follow the redirect through to the final page. Confirm it still represents the same product |
| Google chooses a collection for an individual bag | Check whether the bag URL redirects, is blocked or shows the collection’s content |
| Two pages answer different buying questions | Keep their purposes separate. Review the rendered content and links to each |

The collection case deserves a closer look. A buyer comparing bags and a buyer checking the dimensions of one bag need different information. Before combining those pages, [separate the technical issue from the content question](/blog/four-pillars-of-seo-operators-view/). Can Google reach the bag, and does that page explain something the collection leaves out?

## Trace the conflict back to its source

Read the HTTP response for each address and inspect the rendered page. Ask whoever maintains the [website templates](/services/web-design/) for the status code, redirect destination, canonical link and indexing instructions. If the same error appears across products, check the shared template before editing individual records.

Google treats [redirects and canonical annotations](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) as strong signals. A sitemap is a weaker one. Permanently redirect a retired address to its equivalent replacement when one exists. If customers still need the campaign URL, keep it accessible and point its canonical to the clean product page. Use the clean address in the sitemap and in [crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) from categories and related products.

Check access separately. A [robots.txt restriction](https://developers.google.com/search/docs/crawling-indexing/robots/intro) can block crawling while the address still appears in search. A crawler needs access to read a [robots meta directive](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) such as **noindex**. Using either to settle a disagreement between duplicate URLs can leave you with another problem. Private content needs access controls.

## Verify the release and the next crawl separately

Once the change is live, follow the original category link and reopen the campaign URL. Check the response, the canonical in the rendered page and the live test. Record what changed in the live column. The later indexed result stays open until the inspected crawl reflects the release.

Request indexing when appropriate and return to the [Search Console review](/blog/google-search-console-the-operators-guide/) after Google recrawls. If the selected canonical is still unexpected, take the two URLs, crawl dates and conflicting signals to the person handling [technical SEO](/services/seo/). They can now tell whether to investigate a single product or the template behind the entire collection.`,
  },
  {
    id: 90003,
    slug: 'merchant-center-feed-diagnostics',
    primaryService: 'shopping-ads',
    title: 'Merchant Center Feed Diagnostics: Fix the Product Record',
    description: 'A practical Merchant Center diagnostic workflow for product issues, price mismatches, availability and variant data, with a repeatable verification record.',
    keywords: ['Merchant Center feed diagnostics', 'product disapprovals', 'price mismatch', 'product availability', 'Shopping feed'],
    authorName: 'Jaymie Wilhoit',
    authorId: 2,
    layer: 'Demand',
    related: ['shopping-ads', 'shopify'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `Merchant Center says your $45 shirt is showing up at $40. You’ve checked the price twice. Before you change it, open the product link from the feed and see which size is selected.

In this example, the medium costs $40 and the large costs $45. The feed has the right prices for both. The link for the large opens the medium. You could spend all afternoon correcting a perfectly good price and still send every shopper to the wrong size.

## Open the link Google received

In Merchant Center, go to **Products → Needs attention** and select the issue. The [issue details page](https://support.google.com/merchants/answer/16431300?hl=en) gives you affected examples, the reason for the flag and the available next steps. Download the full list if you need to see how many items share the problem.

Pick one item. Copy its ID, the issue wording, the destination, the market and the time it was reported. Look up the source that supplies that item and open the exact landing link it submitted. It’s surprisingly easy to click through your own menu, pick the right size and accidentally fix the test for yourself.

Before touching the size selector, note the size, photo, price and availability you see. Now take that selection to the cart. Is it the one the customer meant to buy?

## Find the first place the details disagree

Here’s what you’d find with our imaginary shirts.

| Where you look | What you see | What that tells you |
| --- | --- | --- |
| Store catalog | SHIRT-L, large, $45 | The store has the right price for the large |
| Submitted item | SHIRT-L, $45, link for medium | The wrong size has crept into the link |
| Processed item in Merchant Center | SHIRT-L, $45 | The submitted price came through |
| First view of the product | Medium selected at $40 | The shopper never sees the advertised option |
| Cart after selecting large by hand | Large, $45 | The store can sell the large at that price. The link still needs fixing |

Use the [variant comparison sheet](/downloads/product-variant-comparison.csv) to put one size or color on each row. Compare a working option with a flagged one under the same market and currency. If every size lands on medium, ask whoever manages the feed to show you how the store builds each product link. If the link contains the correct selection and the store ignores it, you’ve narrowed the work to the [storefront](/services/shopify/).

A missing product detail and a policy issue need different fixes. Check the exact field in Google’s [product data specification](https://support.google.com/merchants/answer/7052112?hl=en) before changing a whole group of products. Use genuine manufacturer identifiers where they apply.

## What if the price looks right now?

Line up the time of the flag, the sale start or end, the last successful data update and the time you checked. Your price may have changed in between. Look at the starting price for the selected option and ask the person who runs your store to check the price in the page’s structured data too. Google’s [price mismatch guidance](https://support.google.com/merchants/answer/12159029?hl=en) explains why the visible price is only part of that comparison.

Next, try ordering that specific size. There may be plenty of shirts in the stockroom and no larges. Check the [availability requirements](https://support.google.com/merchants/answer/6324448?hl=en) for in-stock, out-of-stock, preorder and backorder items. For a preorder or backorder, check the availability date in the submission and on the product page.

## When can you call it fixed?

Fix the field where it originates. A manual edit that disappears with tomorrow’s sync is going to make for a very familiar morning. Google’s [automatic updates](https://support.google.com/merchants/answer/12157888) can help with certain changes, but you still need accurate, current submissions.

For the shirt, open the corrected link on your phone. You should see the large selected at $45, and the cart should agree. After processing, reopen **SHIRT-L** in Merchant Center and record the new issue status for that market. If a review is required, follow the instructions on that issue.

When the same problem stretches across the catalog, use the [Merchant Center setup checklist](/blog/shopify-google-merchant-center-checklist/) and [Shopify launch guide](/blog/shopify-seo-launch-checklist/) to check the connection and the store together. Once the item is eligible, you can judge what’s happening in [Shopping ads](/services/shopping-ads/) without wondering which shirt you’ve actually been advertising.`,
  },
  {
    id: 90004,
    slug: 'content-briefs-search-intent-internal-links',
    primaryService: 'seo',
    title: 'Content Briefs: Search Intent, Evidence and Internal Links',
    description: 'Build a useful content brief around a reader decision, verified evidence and contextual internal links. Include practical editorial and post-publication checks.',
    keywords: ['content brief', 'search intent', 'internal linking', 'pillar content strategy', 'SEO content planning'],
    authorName: 'Wendy Funnell',
    authorId: 3,
    layer: 'Demand',
    related: ['seo', 'ai-search-optimization'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `If you’ve ever sent a writer a perfectly sensible title and received a completely different article from the one you had in mind, try adding one sentence to your next brief. Tell them what the reader should be able to do by the time they finish reading.

Take “Choosing a reporting dashboard.” You might picture a list of things to take to a meeting with a supplier. Your writer might be halfway through a comparison of software subscriptions. Both articles fit the title beautifully. Only one will help you get ready for Thursday’s meeting.

Let’s put together the brief for that first article, including the evidence your writer will need and the links that will genuinely help your reader.

## Could you use an article you’ve already got?

Start with the question your customer asked, your list of services or collections, and the articles you’ve already published. Have a look through the closest matches. If your dashboard guide covers the meeting but leaves out how to check the supplier’s figures, you may have found a small update for the existing guide. Your writer will be pleased to know that before they start a new one.

In our client work, we’ve built separate pages for different services so people can find out what’s included in each. Those descriptions make useful reading when you’re preparing a brief. What would you still want to ask before you got in touch? Who in the business could give you a reliable answer?

That’s a practical way to work out **search intent**. You’re trying to understand what someone came to find out. “Desk lamps” gives you a subject. “Which lamp will fit my small desk without reflecting in my screen?” gives you a rather good idea of what to measure and photograph.

## A brief you could send to a writer

Imagine you sell reporting services. A business owner is considering a dashboard because their sales reports disagree. Here’s a completed example for the article you’d like them to find.

| What your writer needs | What you could put in the brief |
| --- | --- |
| Who’s reading? | A business owner comparing dashboard suppliers who has two different totals for sales |
| What’s the question? | What should I check before I pay for a dashboard? |
| What will they take away? | A one-page list of requirements they can take to a supplier |
| Where will the article live? | In the Business Intelligence blog category, alongside our reporting guides |
| What should it cover? | The decision the report needs to support, records required, definitions, access and a way to check the result |
| What evidence can we provide? | Approved definitions, a clearly labeled sample report and the supplier’s documentation for the systems used |
| Where do we draw the line? | Leave the software comparison for another article. We can’t promise savings or assume two systems define sales the same way |

Have a go at answering the question yourself, too. A couple of sentences will do.

> Before you buy a dashboard, write down the decision you need it to help you make. Bring a few orders and agree on how to count sales and refunds so you and the supplier can each check the answer.

Now you can see what’s missing. Which orders would you bring? What happens if one was refunded the following month? Ask the person responsible for reporting to supply an approved example and explain how they handle it. A note to “add more detail” would have left your writer guessing all over again.

Google’s [guidance on helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) is useful here. There’s no preferred word count to fill. Give each section a question, an explanation and something the reader can try or check.

## Where should the links go?

At ZINC, a pillar is the blog category that goes with a service or a collection. Our imaginary dashboard article belongs in the Business Intelligence category. The service description explains what someone can ask us to do for them. It’s quite possible to need both on the same visit.

![The dashboard article sits in the Business Intelligence category and links to a related guide and the service it describes.](/media/blog-review/content-brief-map.svg)

Make a note of the exact link and the point where your reader will need it. Here’s how that looks for our example.

| Where the reader is | Link to include | What it helps them do |
| --- | --- | --- |
| Looking for other reporting questions | [Business intelligence articles](/blog/category/business-intelligence/) | Browse the category |
| Wondering why two totals disagree | [Define the measures in a report](/blog/business-intelligence-basics/) | Compare what each total includes |
| Checking a purchase recorded on a website | [Check an ecommerce purchase event](/blog/ga4-ecommerce-event-validation/) | Trace an order if the example involves website tracking |
| Ready to ask for help | [Business intelligence support](/services/business-intelligence/) | Discuss the requirements they’ve just put together |

That purchase link can come out if your example is about a business taking orders over the phone. It’s a good article. It just happens to answer a question your reader hasn’t asked.

Remember to plan a way **in** as well. Find an existing article where someone might be wondering what to take to that meeting. Mark the paragraph and suggest link wording such as “prepare your dashboard requirements.” Check that the service description points to the category and the relevant guides. Google’s [link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) explains how to make the wording and destination clear.

## Fill in your own brief

[Download the content brief and review worksheet](/downloads/content-brief-worksheet.pdf) and save a copy for your next assignment. The first page has the dashboard example. Here’s how to use the rest.

- On **page two**, describe your reader, their question and what they’ll finish with. Add the service and category addresses, the closest article you found and your first attempt at an answer. Give each section a job, then name the writer and reviewer and agree on a date.
- On **page three**, pair each important claim with its source, the passage that supports it and the date someone checked it. Flag anything still waiting for an answer. Add the links in both directions and explain what the reader will do with the diagram or download.
- Keep **page four** for the handover. Ask your writer to talk you through the example and show you where the facts will come from. You can sort out a missing refund policy much more easily now than on the afternoon you’d planned to publish.

If you’re still deciding which questions belong together, the [content hub guide](/blog/build-a-content-hub-people-can-use/) and [planning workbook](/downloads/content-hub-workbook.pdf) will help you map the whole category first.

## Try the assignment yourself

When the draft comes back, take a blank sheet of paper and see if you can produce the promised list for the supplier. If you get stuck at refunds, tell the writer exactly where. “Show me which date to use when a customer returns an order the following month” gives them something they can fix.

Open the sources, fill in the download and follow the links on your phone. Once the article is live, check its listing in the category, the link from the existing article and the routes back to the service and category. Would a reader who saw only the summary or the search description expect the article you’ve published? Check the title, too.

Add a review date to your calendar and agree on what would bring it forward. If your business changes the way it records returns, that little example may need another look long before the rest of the article does.`,
  },
];
