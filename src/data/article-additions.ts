export type AddedArticle = {
  id: number;
  format?: 'feature';
  slug: string;
  title: string;
  /** Optional search-result title. The visible headline stays `title`. Keep it to 53 characters. */
  searchTitle?: string;
  /** Optional search copy, independent of the article card excerpt. */
  searchDescription?: string;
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
    description: "Verify a GA4 purchase from checkout to processed data. Test item quantities, discounts, consent, duplicate tags and partial refunds with a two-bag example.",
    keywords: ['GA4 ecommerce event validation', 'GA4 purchase event', 'ecommerce analytics', 'transaction ID', 'DebugView'],
    authorName: 'Kirk Musick, MS, MBA',
    authorId: 1,
    layer: 'Intelligence',
    related: ['business-intelligence', 'shopify'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2027-01-01T14:44:20Z',
    markdown: `Your customer pays $70. Google Analytics 4 records a purchase value of $60. Before anyone “fixes” the missing $10, pull the order.

In this example, the customer bought two bags at $30 each. Shipping was $6 and tax was $4. Both systems have the right number. If your tag sent $70 as the merchandise value and also reported shipping and tax separately, you have a measurement problem.

Keep the receipt. We’ll need it again when one of the bags comes back. The order, prices and IDs are fictional. The procedure is for a website using GA4. Use the [order test log](/downloads/ga4-order-test.csv) for individual attempts, the [six-page audit worksheet](/downloads/ga4-order-audit.pdf) for the investigation and the [offline calculators](/downloads/ecommerce-events-tools.html) if you want to check the amounts away from this page.

## 1. Write the expected purchase before opening Analytics

![The receipt for two black bags shows $60 of merchandise, $6 shipping and $4 tax.](/media/ecommerce-events/01-receipt.webp)

Choose a test you’re authorized to perform. Agree with the store manager on the checkout route, payment method, fulfillment hold, refund and how to identify the order in commercial reports. Use a test environment where possible. If the integration behaves differently there, note exactly which part you still need to verify.

Ask for the property name and ID, web stream, measurement ID, storefront, checkout domain, store time zone and reporting currency. Write them down before you start. A perfectly configured tag sending a purchase to last year’s property can keep two people busy for an afternoon.

Use a private test identifier that contains no name, address or email. The example ID is TEST-1001. Your store should supply a unique ID for each real transaction. Don’t reuse the example across checkouts.

| Evidence | Store receipt | GA4 purchase field |
|---|---:|---|
| Black day bag | $30 each | item_id BAG-BLK, price 30 |
| Quantity | 2 | quantity 2 |
| Merchandise | $60 | value 60 |
| Delivery | $6 | shipping 6 |
| Tax | $4 | tax 4 |
| Paid | $70 | Reconcile to the receipt separately |

Read [Google’s purchase event specification](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#purchase) with the receipt in front of you. For this event, multiply the discounted unit price by the quantity for each item and add those amounts. Shipping and tax have their own fields. Send the currency with the value.

<!-- receipt -->

Change the observed purchase value from $60 to $70. The difference is exactly the sum of shipping and tax. I’d now ask the developer to show me the variable supplying the total. The arithmetic tells you where to look. It can’t tell you which integration sent the wrong field.

Reset the form. For the discount test, put $5 in the discount box and $50 in the observed value. A separate purchase with two $25 bags should send $50. If you received $40, check whether somebody deducted the coupon from prices that were already discounted. Use the actual tax and shipping on that new receipt when checking the total paid. When you’re done, select **Reset step 1** to return to TEST-1001.

![Two $30 bags make $60 of merchandise. Delivery and tax bring the receipt to $70.](/media/blog-review/purchase-value-map.svg)

## 2. Find the first event that disagrees with the cart

![The cart shows product BAG-BLK with a quantity of two.](/media/ecommerce-events/02-items.webp)

Ask who sends each event. A storefront integration might send the product view, a tag container might send the cart and a checkout extension might send the purchase. Put the responsible system beside each row. If the storefront team and the person who runs the tag container both claim the purchase, ask each to show you the submission for the same order.

Start with an empty cart. Select the black bag, add one, then change the quantity to two. Stop before you pay. Use [Google’s ecommerce implementation guide](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce) to compare the actions with the events the store has agreed to collect.

| Action | Event to inspect | What I’d look for |
|---|---|---|
| Open the black option | view_item | ID for the selected variant and its displayed price |
| Add one bag | add_to_cart | One unit added, not the whole catalogue |
| Increase to two | add_to_cart if the integration records the extra unit | One additional unit for this action |
| Open the basket | view_cart if implemented | Two units now in the basket |
| Begin checkout | begin_checkout | The current basket, currency and correct item value |
| Complete an accepted order | purchase | One transaction ID and the final paid items |

There’s a useful distinction in the third row. Adding the second bag changes the cart by one. By checkout, the basket holds two bags. Compare the quantity for each action with what the event represents. A quantity of two on that second add would tell you the shopper had added three bags in all.

In a separate cart, change the selection to another color and back. Check the ID, price and name together. If the image changes while the ID stays on the first variant, you’ve found a problem before payment. Capture the step that produced it and the last step that worked.

Here’s the purchase we expect in the full-price example. It’s a comparison record showing the event name and fields together. The exact wrapper depends on how your site sends events.

\`\`\`json
{
  "event": "purchase",
  "transaction_id": "TEST-1001",
  "currency": "USD",
  "value": 60,
  "shipping": 6,
  "tax": 4,
  "items": [
    {
      "item_id": "BAG-BLK",
      "item_name": "Black day bag",
      "price": 30,
      "quantity": 2
    }
  ]
}
\`\`\`

There’s one item row because the two bags are identical. Run a second test with two different items. For example, use one $30 bag and one $12 pouch. Expect two item IDs, one unit each and $42 of merchandise before shipping and tax. A tag that only reads the first row can pass the first test.

## 3. Observe the purchase on the right device

![A test session shows view_item, add_to_cart and purchase as separate events.](/media/ecommerce-events/03-debugview.webp)

Connect Tag Assistant to the approved test site or use Preview in Google Tag Manager. In the Analytics property, open Admin, then Data display and DebugView. Follow [Google’s DebugView instructions](https://support.google.com/analytics/answer/7201382?hl=en) and select the device you’re using. If several people are testing, do one distinctive action and confirm it appears at the time you expect.

Start a row in your log. Record the device, route, consent choice, test time and effective stream. Keep customer information out of notes and screenshots. A transaction ID is enough to find the restricted order record again.

1. Walk the product and cart actions from step 2. Open the individual events. Compare the item details at the point they change.
2. Start checkout. Watch what happens when the domain or payment interface changes. Confirm you’re still observing the intended implementation. Record the last visible event before any gap.
3. Complete the authorized payment. Open the store order first. Check that the payment status meets your agreed definition of a purchase.
4. In the preview session, inspect the event that caused the purchase tag to run. Compare its input with the values the tag actually sent. A correctly populated cart can still feed a tag configured to read the wrong variable.
5. Open the purchase in DebugView. Compare transaction ID, currency, value, shipping, tax and the items available for inspection. If a field isn’t visible at that stage, use the authorized tag diagnostics to check it and mark the source of your observation.

If you’re looking at an empty timeline, pause. Check the property, stream, tab and device. Then look at the consent state. Depending on the implementation, denied consent or privacy controls can keep the event out of DebugView. Record what you can establish and respect the visitor’s choice. A missing observation doesn’t establish a missing payment.

Test the consent paths separately with the person who operates the consent system. Document what the approved implementation is expected to do under each choice. If you can’t observe a particular event, leave that result unresolved. Adding another purchase tag because the screen was blank is a good way to create tomorrow’s duplicate.

## 4. Separate a second submission from a second sale

![Two receipts carrying TEST-1001 illustrate why the transaction ID needs to be checked before counting sales.](/media/ecommerce-events/04-duplicates.webp)

Leave the confirmation tab open. Write down how many accepted orders the store has, how many purchase submissions you observed and which ID each submission carried. Now reload the page. Check all three figures again.

Suppose the store still has one order, the preview shows two purchase sends and both carry TEST-1001. The processed report might show one purchase. [Google describes transaction ID deduplication](https://support.google.com/analytics/answer/12313109?hl=en) for web purchases. That protection can hide a second sender from somebody who only looks at the report.

I’d ask the person who maintains tracking to compare the time and source of both submissions. If one came from a native integration and one from a custom tag, trace the values in both before deciding which should remain. A sender can also supply another destination the store relies on. Record that dependency and the rollback plan before changing anything.

| What you observe | What to test next |
|---|---|
| Two sends on the first confirmation | Compare the native integration, container and any server-side sender |
| A second send only on reload | Check whether a page view triggers purchase again |
| Same paid order, new ID after refresh | Find where the ID is generated and compare it with the store record |
| Different orders with one reused ID | Inspect the actual order ID supplied to the tag on both checkouts |
| Purchase before payment succeeds | Compare the trigger time with the payment acceptance record |
| Standard checkout works, accelerated checkout doesn’t | Follow the alternate route from its first different step |

Use the store’s approved test payment method to exercise a decline. Expect no completed purchase. If the customer can retry, follow a successful retry too. You want one accepted order with the final ID. Check the handoff back from the payment provider, then repeat the test after the change with a fresh ID.

When you finish the debug session, disconnect Preview. If a developer added **debug_mode** manually, Google specifies removing the parameter. Setting it to false leaves debugging enabled. Record when the test finished so you can identify the right rows later.

## 5. Return one bag and follow the money back

![One black bag is packed for return with a $30 refund tag. The other stays with the buyer.](/media/ecommerce-events/05-refund.webp)

Open the original order with the store manager. Confirm which unit is coming back, what will happen to shipping and tax, and who will authorize the credit. For the exercise we’re refunding $30 in merchandise. We’ll use the actual credit memo to account for anything else.

Start by comparing three records. The return request tells you what the customer wants to send back. A warehouse receipt tells you what arrived. A refund tells you what the store credited. The dates and quantities can differ.

Find out what sends the GA4 refund event. Some teams discover at this point that they have a purchase integration and no agreed route for refunds. Ask for the expected sender and timing. If processing happens later on a server, a browser session alone won’t establish whether the refund went through.

For a partial refund, follow [Google’s refund example](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce). Use the original TEST-1001 transaction ID and identify the refunded item. In this case it’s BAG-BLK, quantity one at $30. The value for refunded merchandise is 30 in USD. Check any refunded shipping and tax against the corresponding amounts separately.

Before you enter the refund, check the price in step 1. If the discount is still there, select **Reset step 1**. You should see two $30 bags and a $60 purchase value.

<!-- refund -->

The original purchase stays at $60. The merchandise refund is $30. That leaves $30 of merchandise after the refund. If the store also returned $2 of tax, the credit would total $32 while the merchandise refund would still be $30.

In step 5 try refunding both units and enter $60 as the observed merchandise credit. Then change the quantity to three. A check that allows you to refund more units than you bought needs attention before you rely on it. For repeated partial credits, sum earlier refunded units by transaction and item. Make sure the current credit hasn’t already been included in that total.

In the log, keep a separate row for the refund and record the date it was issued. A purchase made on the last day of a month and a refund issued the next morning won’t both appear in a report limited to the first month.

## 6. Find the transaction in processed data

![A store and GA4 comparison shows $60 of merchandise on each side before the refund.](/media/ecommerce-events/06-reconcile.webp)

Before searching for the order, ask whether you should expect it to appear. An active [developer traffic exclusion](https://support.google.com/analytics/answer/13296662?hl=en) can keep debug activity out of processed reports. If the test was deliberately excluded, mark the reason. Arrange a permitted reporting check in a suitable property or use an authorized existing transaction. Keep the filter in place.

Google’s [data freshness guidance](https://support.google.com/analytics/answer/11198161?hl=en) says processing can take 24 to 48 hours. Record when you looked and when you’ll check again. Don’t use a still-changing intraday total to overrule a completed receipt.

1. Confirm property, time zone, reporting currency and the dates covering the purchase. For the refund check, extend the range to include its processing date.
2. In Explore, start a [free-form exploration](https://support.google.com/analytics/answer/9327972?hl=en). Import **Transaction ID**, put it in Rows and filter to TEST-1001. In Values, start with **Ecommerce purchases**. For this web order you’re looking for one purchase, even though there were two bags. Add **Gross purchase revenue** to check the $60 purchase value before refunds. Use [Google’s metric definitions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema) to check what each column includes.
3. Examine the items separately. Use the [Ecommerce purchases report](https://support.google.com/analytics/answer/12924131?hl=en) or a compatible item-level exploration to look for BAG-BLK. For this order, **Items purchased** should be two, **Gross item revenue** $60 and **Item revenue** $30 after the one-bag refund has been processed. Isolate the test order before you compare those amounts. If you can’t combine Item ID and Transaction ID in your report, a storewide total for BAG-BLK won’t prove what happened on this receipt. Use a test property with the order isolated or mark the item check unresolved.
4. Record whether the metric is before or after refunds. Compare merchandise with merchandise in one currency. If your report converts currency, document the basis or use a suitable source-currency export before comparing amounts.
5. For a wider check, export the in-scope paid orders and the observed transaction rows. Group each side by ID, preserve the original rows and compare the lists both ways. Keep unmatched orders, unexpected IDs and amount differences separate.

<!-- reconcile -->

Try our sample batch. The store has 20 distinct eligible orders. GA4 has 19 distinct IDs. Eighteen appear on both lists. That leaves two store orders to investigate and one extra ID in Analytics. Subtracting 19 from 20 would have sent you looking for one problem.

To find all three in Excel, put the 20 store IDs in A2 through A21 and the 19 Analytics IDs in B2 through B20 as text. In C2, enter \`=COUNTIF($B$2:$B$20,A2)\` and fill down through row 21. A zero marks a store order missing from Analytics. In D2, use \`=COUNTIF($A$2:$A$21,B2)\` through row 20 for the reverse check. This shortcut assumes simple IDs like TEST-1001. COUNTIF ignores case and treats question marks and asterisks as wildcards. Use an exact, case-sensitive comparison if your IDs require it.

Even matching counts can disguise errors. If one $60 order is recorded as $70 and a second $60 order is recorded as $50, both totals are $120. Compare each ID before you sign off on the total. Keep the absolute differences alongside the signed ones if you’re building a [reconciliation report](/services/business-intelligence/).

Repeat the failed route after the fix. Keep the original observation, the change, a new order ID and the processed result together. Run the same tests after [storefront or checkout changes](/blog/shopify-seo-launch-checklist/). If the amounts agree and two platforms still claim the order, look at [how you assign channel credit](/blog/seven-digital-channels-which-to-skip/) before changing the purchase event.

The [order-cost guide](/blog/what-can-you-afford-to-spend-on-an-order/) takes you from reported merchandise to what the business kept. For more checks, see the [measurement guides](/blog/category/business-intelligence/).

My last entry for TEST-1001 would read “Customer paid $70. Purchase value $60. One bag refunded for $30. Net merchandise $30.” Add the report date and the evidence for each number.`,
  },
  {
    id: 90002,
    slug: 'search-console-canonical-indexing-debugging',
    primaryService: 'seo',
    title: 'Search Console Canonical Debugging: Follow the Evidence',
    searchTitle: 'Search Console Canonical Debugging: Use the Evidence',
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
    searchTitle: 'Merchant Center Feed Diagnostics: Fix Product Data',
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
    searchTitle: 'Content Briefs: Intent, Evidence and Internal Links',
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
