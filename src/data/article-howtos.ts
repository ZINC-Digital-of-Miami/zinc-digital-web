import type { AddedArticle } from './article-additions';

// Procedural guides published in October 2026; no predicted platform changes.
export const articleHowtos: AddedArticle[] = [
  {
    id: 90005,
    slug: 'ga4-utm-naming-conventions',
    primaryService: 'business-intelligence',
    title: 'GA4 UTM Naming Conventions: Build a Clean Campaign Record',
    searchTitle: 'GA4 UTM Naming Conventions: A Clean Campaign Record',
    description: 'Create consistent GA4 UTM names, test campaign links and review acquisition data. A practical workflow for source, medium, campaign and creative records.',
    keywords: ['GA4 UTM naming conventions', 'campaign tracking', 'UTM parameters', 'traffic acquisition'],
    authorName: 'Kirk Musick, MS, MBA',
    authorId: 1,
    layer: 'Intelligence',
    related: ['business-intelligence', 'google-search-ads'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `Your newsletter has a button near the top and a text link at the bottom. Both promote the same workshop. If the button says **reporting_workshop** and the text link says **Reporting_Workshop** in the campaign field, GA4 can give you two campaigns to analyze. You sent one email.

Use the same source, medium and campaign on both links. Put the difference in **utm_content**. That lets you compare placements without having to put the campaign back together first.

## Name the report row you want to see

UTM parameters are labels you add to an incoming link. Decide which [marketing channel](/blog/seven-digital-channels-which-to-skip/) and promotion the visit belongs to, then write the labels in a shared [campaign link register](/downloads/campaign-link-register.csv). The first two rows show the button and the text link in the same workshop email.

| Parameter | Value for the email button | What it identifies |
| --- | --- | --- |
| utm_source | newsletter | The publication sending the visit |
| utm_medium | email | The channel |
| utm_campaign | reporting_workshop | The promotion shared by both links |
| utm_content | main_button | The particular link inside that email |

For the text link at the bottom, use **footer_link** for **utm_content**. Leave the other three parameters alone. If your business uses a campaign ID, keep it with the campaign record too. Assign someone to approve new names and keep a list of the existing ones.

Google’s [campaign URL guidance](https://support.google.com/analytics/answer/10917952?hl=en) explains the parameters and the corresponding report fields. The values are case-sensitive. Lowercase with underscores is a workable convention. If your team already has a consistent convention, keep it. Changing the spelling halfway through a promotion splits the comparison you were trying to make.

## Test the email that will actually go out

Open the clean destination and verify the offer before adding the tags. Use your full store or website address in the register. Here’s the path and query from the sample link in the register.

**/services/reporting?utm_source=newsletter&utm_medium=email&utm_campaign=reporting_workshop&utm_content=main_button**

A question mark starts the query. An ampersand separates each pair. If the page already has a query, add to it without introducing a second question mark or duplicating a field. Keep names, email addresses and other [personal information out of Analytics](https://support.google.com/analytics/answer/6366371?hl=en), including the campaign labels.

Send a test email and click the button from the inbox. An email service can rewrite a link after you paste it into the editor. Follow the redirects, check the final address and confirm the intended page loads. Repeat for the text link. Save the exact sent links, placement, test date and any differences you find.

For a collection check, start a fresh session under the approved consent settings and verify that the correct GA4 property received the visit. If you’re testing whether each link can start the expected session, use separate fresh sessions. Clicking both during one visit won’t give you two independent session tests.

## Check the processed session

Once the data is available, go to **Reports → Acquisition → Traffic acquisition** in that property. Choose dates that include the test. If the report is missing, ask the property editor to locate or restore it.

Choose **Session source / medium** and look for **newsletter / email**. Check **Session campaign** for **reporting_workshop**, adding it as a second dimension where available. Those fields describe the session. A returning customer may have first discovered you through an entirely different source. Google’s [Traffic acquisition guide](https://support.google.com/analytics/answer/12923437?hl=en) explains the difference.

To compare the two links, open a [free-form exploration](https://support.google.com/analytics/answer/9327972?hl=en) for the same dates. Filter **Session campaign** to **reporting_workshop**. Put **Session manual ad content** in Rows and **Sessions** in Values. Google [maps utm_content to that session field](https://support.google.com/analytics/answer/11242870?hl=en). Look for **main_button** and **footer_link**. Those are sessions attributed to each placement. Your email platform can tell you how many clicks it recorded.

Write the processed values and date in the register. If the expected row is missing, compare the sent URL with the final URL, check the property and consent state, and allow for processing. Renaming the campaign won’t recover a parameter that disappeared during a redirect.

## What about auto-tagging and internal links?

Keep sent links exactly as they went out, even when a later promotion uses a different convention. Measure ordinary navigation inside your website with events. Adding new campaign labels to internal links makes it harder to tell what brought someone there.

For [Google Search Ads](/services/google-search-ads/), check how the account uses auto-tagging before adding manual parameters. Preserve the platform’s click identifiers and confirm which fields your reports use when both methods are present.

Finally, test the outcome separately. A visit in the correct campaign row tells you the link did its job. To use those visits in a [sales report](/services/business-intelligence/), follow an order through [GA4 purchase validation](/blog/ga4-ecommerce-event-validation/) and check what the business actually recorded.`,
  },
  {
    id: 90006,
    slug: 'search-console-query-page-review',
    primaryService: 'seo',
    title: 'Search Console Query and Page Review: A Working Routine',
    searchTitle: 'Search Console Query and Page Review: A Routine',
    description: 'Review Search Console queries and pages with consistent filters. Turn clicks, impressions and observed search intent into a focused editorial action list.',
    keywords: ['Search Console query review', 'page performance', 'organic search', 'SEO reporting'],
    authorName: 'Jaymie Wilhoit',
    authorId: 2,
    layer: 'Intelligence',
    related: ['seo', 'business-intelligence'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `Your guide to dashboard costs lost a few clicks, and the page where people request a quote picked some up. Are the two pages getting in each other’s way? Possibly. Or one person wants to see what goes into a price and another is ready to ask for one.

You can get a much better idea of what to change by looking at the same Search Console report from two directions. Start with the page to see what people searched for. Then start with a search to see which pages appeared.

## Choose a comparison you can repeat

Pick a page that matters to your business. If you’re deciding where to begin, try a service you want more inquiries about. The [four pillars guide](/blog/four-pillars-of-seo-operators-view/) helps you look at both the writing and the way people reach it. Open **Search results** in the correct Search Console property and choose two comparable, complete periods.

Save the dates, search type, country and device settings. Was there a holiday, a promotion or a website change in just one period? Write that down too. Google’s [filtering guide](https://support.google.com/webmasters/answer/17011165?hl=en) explains how the filters work together.

## What brought people to this page?

In **Pages**, click the exact address you’d like to investigate. Check that the page filter appears above the chart, then switch to **Queries**. Leave the other filters in place.

Export that view and label it with the page and dates. Look at impressions, which tell you how often a result appeared, alongside clicks. Group the visible searches by what somebody was trying to do. “Dashboard cost” and “what do I need for a dashboard quote” might belong together. “Build a dashboard myself” deserves its own look.

Open the actual page on your phone. If you needed a quote, could you find out what to send? This is where the missing sentence in a perfectly attractive guide tends to make itself known.

## Which pages appeared for the same search?

Click a query in that table. Now **remove the page filter**, keep the query filter and return to **Pages**. It’s a tiny step and an easy one to miss. If you leave the original page selected, you’ve already decided which page you’re going to find.

Save this view separately. Here’s a fictional comparison for a dashboard-cost query over two complete four-week periods, with the same country, device and search type.

| Page | Earlier clicks | Later clicks | What we’d do after reading it |
| --- | --- | --- | --- |
| Cost guide | 40 | 32 | It explains the price but leaves out what to bring for a quote. Add that list and a link to the service |
| Reporting service | 12 | 14 | The scope is clear and the form works. Leave it alone and check the quality of the requests separately |

The best reason to change the guide is the unanswered question. You could spot it even if you covered the click columns with your hand. Both addresses still have a useful job.

## When the numbers don’t add up

Google leaves some searches out of the table for privacy. Applying a query filter also changes how those searches count toward the chart total. And most performance gets credited to the preferred, or canonical, address. You’ll find both details in Google’s [guide to Search Console dimensions](https://support.google.com/webmasters/answer/17011259?hl=en).

If a product or service address seems to be missing, [compare the canonical URLs](/blog/search-console-canonical-indexing-debugging/) before deciding the page stopped appearing. If the average position moved, check whether the mix of searches, devices or countries changed. Neither the position nor the number of clicks will tell you who became a customer.

## Decide what you’ll check next time

Use the second page of the [search review workbook](/downloads/search-review-workbook.pdf) to save the question, filters, exports and your proposed next step. For our cost guide, give someone the job of getting the quote requirements from sales and adding them beside the price explanation. Record when the edit goes live and choose a comparable period for the next [SEO review](/services/seo/).

Keep the search figures beside the [inquiry and order records](/services/business-intelligence/), with their own definitions. If the next review shows a change, check what else happened before giving your edit all the credit. The [full Search Console guide](/blog/google-search-console-the-operators-guide/) covers the wider report.

And if the guide already answers the question and people can get to the quote form easily? You’re allowed to leave a perfectly good page alone.`,
  },
  {
    id: 90007,
    slug: 'shopify-product-page-seo',
    primaryService: 'shopify',
    title: 'Shopify Product Page SEO: A Practical Editing Checklist',
    searchTitle: 'Shopify Product Page SEO: An Editing Checklist',
    description: 'Improve a Shopify product page with accurate product copy, search metadata, image alt text and useful links. Verify the published page before judging results.',
    keywords: ['Shopify product page SEO', 'product descriptions', 'product metadata', 'image alt text'],
    authorName: 'Jaymie Wilhoit',
    authorId: 2,
    layer: 'Demand',
    related: ['shopify', 'seo'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:48:47Z',
    markdown: `You’ve found a water bottle you love. It’s your favorite color, the lid looks sturdy and the description says it’s “made for life on the go.” Great! Will it fit in the side pocket of your bag?

Pick one product from your Shopify store and try to buy it with a question like that in mind. You’ll find out which details belong in the description, which photo you’re missing and what somebody should see when they find the product in search.

## Start with the shopper’s question

Have the approved specifications, available options, product photos, delivery terms and return policy handy. Open the [product fact-check sheet](/downloads/product-page-fact-check.csv) and put one fact on each row with the source, the variant it applies to and the person who can confirm it. Put what your store says today beside it.

Let’s use a fictional navy steel bottle. The supplier’s record in this example confirms a 750 ml capacity, a screw lid, a diameter of 7.5 cm and a height of 27 cm. It also says hand wash only. Good to know before that first trip through the dishwasher.

Here’s how those facts can do different jobs across the store.

| Where it goes | Example wording |
| --- | --- |
| Product title | 750 ml Steel Water Bottle in Navy |
| Opening description | This navy steel bottle holds 750 ml and has a screw lid. It measures 7.5 cm across and 27 cm tall. Check your bag pocket or cup holder against those measurements. Hand wash only. |
| Search listing title | Navy 750 ml Steel Water Bottle — Example Store |
| Meta description | Check the size, screw lid and care instructions for our navy 750 ml steel bottle. See delivery and return options before you order. |
| Front photo alt text | Navy steel water bottle with its screw lid closed |
| Detail photo alt text | Open screw lid beside the mouth of the navy bottle |

Give the delivery and return links a spot near the buying controls. If you can’t verify how long a drink stays cold, leave that promise out. The buyer can decide whether the size works without you having to guess what kind of bag they carry.

## Give the product and the search listing their own edits

In Shopify admin, open **Products** and choose that item. Check the title and description people see in your store. Then find **Search engine listing**, open the edit control, update the page title and meta description, and save. Shopify’s [product editing guide](https://help.shopify.com/en/manual/products/add-update-products) walks through those fields.

Read the listing as if you’d never heard of the store. Can you tell which bottle you’re about to see? Use the [search listing guidance](https://help.shopify.com/en/manual/promoting-marketing/seo/adding-keywords) to keep the wording specific and readable. The preview gives you an idea of how it might look. Search engines can choose different wording.

Keep a working web address when you’re just improving the copy. If you do need to change it, plan the redirect and update any collections, ads and product data pointing to the old address.

## Look at the photos one at a time

On a client catalog project, our team prepared the product images by hand. Even a beautifully finished image has its limits. A close-up can show how the lid fits. It can’t tell you the bottle is 7.5 cm wide unless you’ve shown the measurement.

Use the photos to show color, scale and the details customers would look for in person. Open each meaningful image in the product’s media, choose **Add alt text**, describe that particular view and save. Check any suggested description against the photo. If you could swap the two descriptions without noticing, add the detail that makes each view useful. Shopify’s [alt text instructions](https://help.shopify.com/en/manual/products/product-media/add-alt-text) include the mobile controls.

## Take the long way to your product

Start from a collection on your phone. Can you reach the bottle without using its direct link? Check relevant buying guides too. Google’s [ecommerce navigation guidance](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure) explains why those routes matter for discovery.

Before using the same edits across the catalog, run this checklist on the public store.

- Check [product status and availability](https://help.shopify.com/en/manual/products/details/product-details-page) for the channel and market where you’re selling.
- Read the description, measurements and care instructions beside your approved facts.
- Change the color or size. Check the image, price and stock status for each option, then see what lands in the cart.
- Open the delivery and return links. Make sure you can get back to the option you chose.
- Compare the saved search fields and the product details in the page’s markup with what’s actually on screen. Ask your [Shopify developer](/services/shopify/) to check the template if the store keeps showing an old value.

Record what you saw in the last columns of the sheet. Keep the date for a later [SEO review](/services/seo/) and use the [Shopify launch guide](/blog/shopify-seo-launch-checklist/) for the wider store checks. Better copy alone can’t guarantee a ranking or a special search result.

For our bottle, there’s a quick final test. Hand someone your phone and ask if the bottle will fit in their bag. If they reach for a ruler instead of the contact form, you’ve given them something they can use.`,
  },
  {
    id: 90008,
    slug: 'google-shopping-variant-feed-checklist',
    primaryService: 'shopping-ads',
    title: 'Google Shopping Variant Feed Checklist: Test Each Option',
    searchTitle: 'Google Shopping Variant Feed Checklist',
    description: 'Check Shopping product variants across IDs, grouping, options and landing pages. Trace each submitted item to its selected price, image and availability.',
    keywords: ['Google Shopping variants', 'variant feed checklist', 'item group ID', 'Merchant Center'],
    authorName: 'Jaymie Wilhoit',
    authorId: 2,
    layer: 'Demand',
    related: ['shopping-ads', 'shopify'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `Try a little shopping experiment. Open the link for the black bag on your phone. Pick tan, add it to your cart and check the price. Now start over with the actual link for the tan bag, in a fresh browser session.

Did you get the same bag both times? Your first trip tells you the color picker works. The second tells you what happens to someone who chose tan in Google Shopping and reasonably expected you to remember.

## One bag, two prices, two links

Pull the product options from your catalog and the current item records from Merchant Center. Choose one market and currency. In the [variant comparison sheet](/downloads/product-variant-comparison.csv), give every combination you advertise its own row, including sizes that look identical in the photos.

Here’s the fictional day bag from the sheet. Both colors come in the standard size. The tan finish costs a little more.

| Field | Black bag | Tan bag |
| --- | --- | --- |
| Item ID | BAG-01-BLK | BAG-01-TAN |
| Item group ID | BAG-01 | BAG-01 |
| Color | black | tan |
| Size | standard | standard |
| Landing URL | \`https://example.com/products/day-bag?variant=101\` | \`https://example.com/products/day-bag?variant=102\` |
| Price | 60 USD | 65 USD |
| Availability in the catalog | in_stock | in_stock |
| Main photo | Black bag | Tan bag |

The group ID tells you these are options of the same bag. Each item ID still needs to identify one option consistently. Follow Google’s [item group requirements](https://support.google.com/merchants/answer/6324507?hl=en) for the product and destination. Check the fields that distinguish the variants, including size and color where they apply. Keep unrelated bags in their own groups.

If your store calls a shade “Sand,” find out what the feed sends for that swatch. You’ll want to see which item and photo it maps to before you sign off on a whole collection. Use the manufacturer’s real identifiers where required. Making up a barcode number to clear a warning can leave you with the wrong product identity.

## Shop each link without helping it

Get the URL from the processed item. Google’s [product link requirements](https://support.google.com/merchants/answer/6324416?hl=en) call for the right variant to be selected when the shopper arrives. The [guide to ecommerce URLs](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites) explains how different options can have distinct addresses.

For each item, take a fresh pass through the checklist.

- **First view.** Open the submitted link directly in a new session. Keep your hands off the swatches for a moment. Which option is already selected?
- **Photo and price.** Compare the main image and the price beside the purchase button with that exact item. “From $60” doesn’t tell you what the tan bag costs.
- **Availability.** Can you order the selected color under the terms shown? Check the [availability rules](https://support.google.com/merchants/answer/6324448?hl=en) for the item’s actual status. A warehouse full of black bags won’t fill an order for tan.
- **Cart.** Add the option as it arrived and read back the color, size and price. Repeat on mobile if you started on a computer.

Note the device, market, source update time and time of your visit. That helps you tell whether a discrepancy appeared before or after a stock change.

## Use the pattern to choose the fix

If both submitted links end in **variant=101**, check the feed mapping first. If the second link ends in **variant=102** but opens the black bag, follow the redirects and watch the selected color as the page finishes loading. A [storefront issue](/services/shopify/) can undo a perfectly good selection. If tan stays selected until the cart turns it black, send the cart behavior to your developer with both item IDs.

Once you’ve corrected the source, let the normal integration update the items. Reopen each processed record, check its issue status and repeat the direct visit. For the tan option, the first view and the cart should both show tan at $65.

Use the [feed diagnostics guide](/blog/merchant-center-feed-diagnostics/) for a specific flag, or the [store launch checklist](/blog/shopify-seo-launch-checklist/) if several product families are affected. Keep eligibility separate from [Shopping campaign performance](/services/shopping-ads/). Before you start comparing sales by color, make sure customers could actually buy the color they clicked.`,
  },
  {
    id: 90009,
    slug: 'internal-link-audit',
    primaryService: 'seo',
    title: 'Internal Link Audit: Find the Pages Your Site Hides',
    description: 'Audit internal links around important pages, crawlable destinations and reader tasks. Find broken paths and missing connections without adding link clutter.',
    keywords: ['internal link audit', 'site structure', 'crawlable links', 'pillar content'],
    authorName: 'Kirk Musick, MS, MBA',
    authorId: 1,
    layer: 'Demand',
    related: ['seo', 'web-design'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `You can have a page in the sitemap, a successful response from the server and no way to reach it from your homepage. Hand a crawler the missing address and it will happily include the page in its report. You’ve just supplied the link you were trying to find.

An internal link audit needs two separate lists. The first tells you what should be on the site. The second tells you what someone can find by following links. The difference between them is where to start looking.

## Build the inventory before you crawl

Export the published URLs from your content management system or website’s route list. Compare them with the XML sitemap and keep the discrepancies. If the sitemap left out an article, using it as your only inventory would hide the omission.

Mark the services, collections and guides people need to reach. Write down what someone should be able to do at each destination. Use the [four pillars of SEO](/blog/four-pillars-of-seo-operators-view/) to separate problems with the content from problems reaching it.

For a blog organized like ours, record each article’s primary service and its matching blog category, or pillar. The [content hub guide](/blog/build-a-content-hub-people-can-use/) shows how the category brings related articles together. Keep private areas and pages intentionally excluded from public navigation out of the comparison.

## What can a crawler find on its own?

Run your existing crawler from the homepage. For this run, turn off any option that adds addresses from an XML sitemap or a separate URL list. You want the crawler to discover pages by following internal links. Save the addresses it finds and the report of links pointing to each one.

You can do the same exercise manually on a small site. Open the homepage and try to reach an important destination using the menu, relevant service and category. Record each link you follow and repeat the trip on your phone. Leave the search box alone. Google’s [site navigation guidance](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure) explains why a product available only through site search can be difficult to discover.

Compare your two lists using the site’s verified hostname and preferred URLs. Keep a record of any redirects. If you find several versions of the same address, [check the canonical signals](/blog/search-console-canonical-indexing-debugging/) before replacing links across the site.

For each missing page, check whether the crawl stopped early, required a sign-in or missed navigation that only appears after the browser runs JavaScript. Inspect the actual links on the pages you expected to introduce it. A crawl with limited coverage can make a perfectly accessible page look isolated.

## Follow one missing article through the site

Suppose your inventory includes a fictional guide at **/blog/net-sales-definition/**. It opens directly. The homepage crawl misses it. You reach the reporting category from the menu and discover the category lists every other reporting article. The guide is missing there too.

Now you have a specific repair. Find out how the category builds its list. Check the article’s category assignment and the rule that selects the published articles. Fix whichever is wrong. Adding a link in the footer might get the URL into your crawl while leaving the reporting category broken.

There’s also a useful place for a second link. In the dashboard preparation guide, readers are trying to reconcile two different sales figures. Link the words **define net sales** to the missing article where the difference comes up.

| Start here | Question the reader has | Link to check |
| --- | --- | --- |
| Reporting service | What should I read before we talk? | Business Intelligence category |
| Reporting category | How does this report define net sales? | Metric definition article |
| Dashboard preparation guide | Why are these totals different? | Definition beside the discussion of revenue |
| Metric definition article | Which records do I need? | Data preparation guide |
| Metric definition article | Who can set this up for us? | Reporting service with its inquiry route |

Check that the article links back to its category and service, too. The reader’s next question determines whether a link belongs in the paragraph. A quota won’t tell you that.

## Give the repair to the right person

Use one row in the [internal link repair sheet](/downloads/internal-link-repair.csv) for each connection. Record the page you started on, the reader’s next question, the existing wording, the preferred destination and the text you propose. Google’s [link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) covers descriptive wording and real, crawlable destinations.

A broken menu item belongs with the [developer responsible for navigation](/services/web-design/). A missing explanation in a paragraph belongs with the editor. Put the intended connection in the [content brief](/blog/content-briefs-search-intent-internal-links/) so the next [SEO review](/services/seo/) can check it against what actually shipped.

After the fix, start another crawl from the homepage with the same settings. Leave the missing address out of the inputs. Look for the category link and the editorial link in the incoming-link report. Follow both with a keyboard and on a phone, checking the wording, final address and content. If the guide only appears when you supply its address, the original problem is still open.`,
  },
  {
    id: 90010,
    slug: 'content-refresh-review',
    primaryService: 'seo',
    title: 'Content Refresh Review: Update the Answer, Not the Date',
    searchTitle: 'Content Refresh: Update the Answer, Not the Date',
    description: 'Review existing articles for outdated claims, missing answers and broken links. Choose keep, revise or consolidate from evidence, with honest update dates.',
    keywords: ['content refresh', 'content refresh review', 'evergreen content', 'article updates', 'content maintenance'],
    authorName: 'Wendy Funnell',
    authorId: 3,
    layer: 'Demand',
    related: ['seo', 'ai-search-optimization'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:48:47Z',
    markdown: `The quickest way to find out whether a how-to article needs updating is to follow it. Open the worksheet, find the first instruction and do exactly what it says. Resist the urge to help it along because you happen to know where the button moved.

If you had to improvise, you’ve probably found your first edit. You may also have saved yourself the trouble of rewriting the rest of the article.

## What’s changed since you wrote it?

Write down the question the article was meant to answer. Have a look at the current service description, product details or instructions from the platform, then read the article with that one question in mind.

I’d start with the details most likely to catch someone out. Does the free option still include the feature you’ve described? Does the form ask for something your instructions told the reader they wouldn’t need? Does the photograph show a fitting you no longer supply?

Keep the current source beside each answer. Mark anything you can’t verify and ask the person who owns that part of the business. Take out unsupported results. If the instructions are fine and a link is simply taking you to the wrong place, you’ve got a much smaller job. The [four pillars of SEO](/blog/four-pillars-of-seo-operators-view/) can help separate a technical fix from an editorial one.

## Keep it, update it or bring two articles together?

**Keep it** if it still answers the question accurately and the reader can finish the task. The date on its own is a poor reason to change a useful answer.

**Update it** if there’s a useful answer with a gap. Save the URL and the parts that still work. In the [content brief](/blog/content-briefs-search-intent-internal-links/), name the missing instruction, the person who can check it and the source you’ll use.

**Consider combining articles** if someone could follow either one to do the same job. Read both before you decide. One might explain how to choose a service while the other tells you how to prepare for the first visit. You’d miss the second answer on the morning of that visit, however few people read it. If you do combine them, include the useful parts of both and plan the redirects and link changes with whoever handles [SEO](/services/seo/).

## A small correction with a surprisingly long reach

Imagine you’ve written a guide to planning a business blog. Your site groups its articles into categories that match the services you offer. Halfway through the guide, you tell readers to write one enormous article and put every other subject underneath it. Then you give them a worksheet that asks for a category.

You can see how someone might spend a very long time on the first box.

Here’s how I’d record the edit for that example.

| What to check | What goes in the review |
| --- | --- |
| Reader’s task | Organize blog articles around the services the business offers |
| Old advice | “Write one pillar page and put every related topic underneath it.” |
| What’s confusing | The instructions ask for an article. The worksheet asks for a category |
| New advice | Choose the category that matches the service. Put the article there, link it to that category and service, and add routes back to the article from both |
| Evidence | The actual category listing, service description and links on the site |
| Keep | The useful advice on choosing links and measuring interest |
| Change together | The paragraph, diagram, worksheet labels and any briefs that repeat the instruction |
| Try it | Pick a service, find its category and an article, then fill in the worksheet using those three addresses |

Other sites use a long guide as a pillar page. That’s fine. You’re explaining how things work on this particular site. The category map in the [content hub guide](/blog/build-a-content-hub-people-can-use/) will help you see which other articles might need the same correction.

Save a copy of the [brief worksheet](/downloads/content-brief-worksheet.pdf). Write the old and new advice in the assignment, add your source and reviewer on the evidence page, and keep the last page for the checks you’ll do once the edit is live.

## Remember the copy someone can take away

Open the new article on your phone and download the worksheet from there. It’s remarkably easy to update the file on your computer and leave the old one sitting quite happily on the website. Check captions and links along the way. Read the title, summary and search description again and change them if the answer has moved on.

Keep the original publication date. For a substantial revision, record when you made it. Google’s [helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) cautions against changing a date to make an old answer look fresh. Its [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) explains how to report the last significant change. Accurate, well-supported instructions are useful for [AI search](/services/ai-search-optimization/) too, although a citation is never guaranteed.

For the next review, note what would make the advice wrong again. A change to the service, the software or the form is a good reason to come back. In the meantime, let someone who doesn’t know where the button moved have a go.`,
  },
  {
    id: 90011,
    slug: 'service-page-content-checklist',
    primaryService: 'seo',
    title: 'Service Page Content Checklist: Make the Offer Clear',
    description: 'Review a service page for scope, process, evidence, practical questions and the inquiry path. Build a clear answer without unsupported promises or filler.',
    keywords: ['service page content checklist', 'service page SEO', 'website copy', 'inquiry journey'],
    authorName: 'Wendy Funnell',
    authorId: 3,
    layer: 'Demand',
    related: ['seo', 'web-design'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `Have a look at the questions people ask just before they book. “Do I need to buy the software first?” “Will you set it up for me?” “Who looks after it once you’ve finished?”

Those questions make a very good checklist for your service page. Answer them where someone is deciding whether to get in touch and you can both start the conversation a little further along.

## Read the heading without the rest of the website

Imagine someone’s arrived straight from a search result. They’ve missed the introduction on your homepage and they haven’t read a word about your team yet. Can they tell what you do, who you help and whether you cover their area?

Imagine a company that sets up reporting dashboards. “Unlock valuable insights” leaves quite a bit of work for the reader. Try something they can recognize.

> If sales and finance bring different totals to the same meeting, we’ll help you agree on what counts as a sale, set up a shared report and check the figures against your orders.

## Walk through the job with the person who does it

Ask them to talk you through a typical request, from the first email to the handover. Where do they usually have to stop and ask the customer for something? Does the price depend on how many systems are involved? Who’s allowed to approve a change?

Here’s what that conversation might give you for the reporting example.

| Question a customer could ask | Detail to agree with the business |
| --- | --- |
| Is this for us? | The service helps teams whose sales reports use different definitions |
| What will we receive? | A list of sources, agreed definitions, a reporting view for one decision and a handover |
| What do you need from us? | Authorized access to the records and someone who can approve the definitions |
| Will you sort out our old records too? | Historical cleanup and additional connections need a separate assessment |
| What happens first? | We’ll discuss the decision and check a few records before agreeing on the build |
| How will we know it works? | We’ll compare the finished report with the agreed sample and show you where the figures came from |
| How do we start? | Tell us which reports disagree and which systems you use. Our reporting specialist will reply to arrange a call |

Put important limits beside the part of the service they affect. If extra connections cost more, say so while you’re describing what’s included. Your reader shouldn’t need to reach the last question in an FAQ to find out they’ve been pricing an entirely different job.

Add the details that matter to your customers, including supported platforms, ownership, maintenance and how you confirm timing. If you need to see the records before you can give a date, explain that.

## What could you show them?

For the dashboard example, an approved sample with a note showing how a figure gets from an order to the report would be genuinely useful. That same screenshot tells you very little about whether anyone saved money. Only make a claim you can support, and keep private records and unapproved testimonials off the site.

In the [brief worksheet](/downloads/content-brief-worksheet.pdf), give each claim a source and someone to check it. The [content brief guide](/blog/content-briefs-search-intent-internal-links/) shows you how to turn a question into a writing assignment. Google’s [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) is a useful reference for organizing the answers.

If “How do you calculate net sales?” needs a worked example, give the short answer where it matters and link to the guide. Use the [content hub plan](/blog/build-a-content-hub-people-can-use/) to connect the service with its blog category and the most useful articles. Give those articles a way back to the category and service. That leaves the offer easy to read and the detailed help easy to find.

## A checklist for the finished service page

Read the page on a phone as well as a computer. Keep the address, the answer you found and the person responsible for any correction beside each question.

- Can someone tell which service they’ve found from the title, heading and opening?
- Can they see what’s included, what costs extra and what they’ll need to provide?
- Does the process match the way the team delivers the work?
- Are the claims supported by evidence you have permission to share?
- Can they find the answer to the question that usually holds up a booking?
- Do the search description and links still match the offer? Google’s [title guidance](https://developers.google.com/search/docs/appearance/title-link) explains why the wording in search can vary.
- Does the inquiry reach the person who’s meant to reply?

That last one needs a little more than a tick. Arrange an authorized test and use the [form test sheet](/downloads/landing-journey-test.csv) to record the confirmation you saw and the request your colleague received. If your form insists on a software license number after you’ve told customers they can ask for advice before buying, flag it for the [web design team](/services/web-design/).

A [search review](/services/seo/) can show you some of the questions people ask to find the service. The [four pillars of SEO](/blog/four-pillars-of-seo-operators-view/) explain how to follow up if the right people can’t find it.

To check the wording, give the page to someone who doesn’t work with you. Ask what they think they’re buying and what will happen when they get in touch. Listen carefully to the bit where they say “I assume.”`,
  },
  {
    id: 90012,
    slug: 'paid-media-landing-page-checklist',
    primaryService: 'google-search-ads',
    title: 'Paid Media Landing Page Checklist: Test the Whole Path',
    searchTitle: 'Paid Media Landing Page Checklist: Test the Path',
    description: 'Check the path from an ad to its landing page and inquiry or purchase. Verify the offer, mobile experience, form behavior and measurement before launch.',
    keywords: ['paid media landing page checklist', 'landing page experience', 'conversion testing', 'ad destination'],
    authorName: 'Jaymie Wilhoit',
    authorId: 2,
    layer: 'Demand',
    related: ['google-search-ads', 'social-ads', 'web-design'],
    dateGmt: '2026-10-06T12:00:00',
    modifiedGmt: '2026-12-12T13:55:54Z',
    markdown: `Your ad promises delivery before the holiday. The landing page has the right gift, the right price and a big, bright order button. Then you enter your ZIP code and the earliest delivery date falls after the holiday.

That’s an expensive detail to leave for your customers to discover. Before you send more traffic, take the same trip on your phone. Go all the way to the point where the business receives the order or inquiry.

## Bring the ad with you

Save the exact ad, placement and final link for the [Search Ads](/services/google-search-ads/) or [social campaign](/services/social-ads/) you’re testing. Read the offer once and write down what you think you’ll get. If your team has different ideas about the outcome, settle that in the [channel plan](/blog/seven-digital-channels-which-to-skip/) first.

Open the destination with the approved tracking parameters in place. Check the domain, final address after any redirects and the offer that actually loads. If the ad shows a particular color or size, that’s the one you want selected when you arrive.

Google’s [landing page guidance](https://support.google.com/google-ads/answer/6238826?hl=en) covers the match between the ad and the destination. Check the [destination requirements](https://support.google.com/adspolicy/answer/6368661?hl=en) for Google Ads separately. You can get every step working on your phone and still have a platform approval issue to resolve.

## Try the exception as well as the easy sale

For our holiday example, try an eligible ZIP code and shipping option. Then try an address outside the delivery area. When do you find out that the second address won’t qualify? If it takes a trip through checkout just to discover the restriction, bring that information closer to the offer.

Check the page with the keyboard open. Look for fields that have slipped behind a banner, an error message you can’t scroll to or a button that disappears just when you need it. Note the device, browser and exact step so the [web team](/services/web-design/) can repeat the problem.

For a service campaign, try requesting the advertised consultation. If the form asks for something your prospective customer can’t possibly know yet, you’ve found a good question to take back to sales.

## Check what arrived at the other end

Arrange any test submission or purchase with the person receiving it. Use an approved test route so nobody ships a gift or calls a pretend customer. Keep the normal consent choices in place.

| Test | What you should see | What to confirm separately |
| --- | --- | --- |
| Eligible holiday order | The right option, price and delivery terms carry through checkout | The offer matches the saved ad for that address |
| Address outside the offer | A clear restriction before the customer commits | Checkout doesn’t promise the unavailable date |
| Required contact field left empty | A readable error and a chance to fix it | No accepted inquiry or successful lead event for that attempt |
| Completed test inquiry | A confirmation that explains what happens next | One request reaches the right system and the intended event is recorded where consent allows |
| Retest after a fix | The original attempt now works on the same device | The receiving record and measurement agree with the corrected behavior |

[Download the landing page test sheet](/downloads/landing-journey-test.csv). The sample rows cover an incomplete form and a valid request. Add a row for each scenario you try, then ask the person receiving the request to supply the record ID. Leave the result open until they’ve checked. If your phone says “Thanks!” and the sales inbox is empty, pause the launch.

## Is it ready for traffic?

Check [campaign naming in GA4](/blog/ga4-utm-naming-conventions/) so you can identify the visit later. For a sale, [trace the purchase event](/blog/ga4-ecommerce-event-validation/) back to the order. For a lead, make sure the event you count as a success happens when the business accepts the request. A tap on Submit can just as easily bring up an error.

After saving the final campaign URL, repeat the path that failed. If checkout still contradicts the offer, correct the ad or the terms before spending more. Once the customer can receive what you promised and you can verify the result, you’ve got a fair starting point for measuring how the campaign performs.`,
  },
];
