import type { AddedArticle } from './article-additions.ts';

export const articleFeatures: AddedArticle[] = [{
  id: 94007,
  format: 'feature',
  slug: 'google-shopping-item-bids',
  primaryService: 'shopping-ads',
  title: 'How to cut Google Shopping costs one product at a time',
  searchTitle: 'How to cut Google Shopping costs product by product',
  description: 'Find costly products, set individual Google Shopping bids and check the return on extra spend. Follow a daily audit with three calculators and a fillable worksheet.',
  searchDescription: 'Find costly products, set individual Google Shopping bids and check the return on extra spend. Follow a daily audit with three calculators and a worksheet.',
  keywords: ['Google Shopping bids', 'Standard Shopping', 'product group bidding', 'Target ROAS'],
  authorName: 'Jaymie Wilhoit',
  authorId: 2,
  layer: 'Demand',
  related: ['shopping-ads', 'shopify', 'business-intelligence'],
  dateGmt: '2027-01-01T06:48:58Z',
  markdown: `Google Ads was telling us we needed more budget. We wanted to know where the money we were already spending was going.

It didn't take long to find something interesting.

One product had received 56 of its ad group's 58 clicks in a single day. It accounted for 96% of that group's advertising cost and nearly a quarter of the entire campaign's spend.

We lowered its bid and left the other products alone.

Over the next three full days, the average cost of a click on that product fell 83%. That gave us a reason to start working through the rest of the catalog, one product at a time.

We paid for 11 clicks on that item over those three days. Google didn’t credit it with a single sale.

We audited this campaign every day. After a bid cut, we’d pull up the whole ad group to see where the money went. On the third day, the item we’d been watching got three clicks. The other products picked up 59 between them. The ad group was already spending as much as it had before the cut.

The campaign averaged two purchases a day over its first 23 days. We expected the daily return to move around in that first month. A shopper who clicked on Wednesday might buy on Friday, so we’d go back each day to see which earlier clicks had turned into sales.

We kept the daily budget steady while we worked through the catalog. Our plan was to move to [Target ROAS](https://support.google.com/google-ads/answer/6268637?hl=en), where Google adjusts bids to try to reach the return on ad spend you set. To choose a target, we needed to know how much the store could spend on an order and whether Google was counting it correctly.

[Download the eight-page Google Shopping worksheet](/downloads/google-shopping-bidding-review.pdf). Keep it open beside Google Ads. Use one copy for the campaign and an extra copy of page 3 for each item you want to test.

[Download all three calculators for offline use](/downloads/shopping-bid-calculator.html). They follow steps 2, 3 and 5. Open the saved file in your browser and print your results before closing it.

## 1. Find the product that’s spending your budget

![A bidding checklist beside the ZINC mug covers purchase tracking, campaign history, product links and budget.](/media/shopping-bids/01-find-the-item.webp)

Open **Products** in your Shopping campaign and sort **Cost** from highest to lowest. Look at the first ten rows. Which product cost you the most to advertise yesterday?

The one with 56 clicks caught our eye. On the last full day before the bid change, Google credited it with one purchase. The sale covered about 83% of the ad cost, and the store still had to pay for the product and ship it.

Before you touch the bid, check four things.

1. **Check the account and campaign.** This store had two Google Ads accounts with Shopping history. Match the customer ID, then open **Settings → Bidding**. The individual bid instructions here apply to Standard Shopping with Manual CPC, where you set a maximum cost per click.
2. **Identify the exact offer.** Add item ID, clicks, average CPC, purchases, purchase value and conversion value divided by cost. Match the item ID to the variant in Merchant Center. Two sizes can share a title and have different costs. Our [Shopping variant checklist](/blog/google-shopping-variant-feed-checklist/) shows what to compare.
3. **Measure how much it matters.** Divide item cost by ad group cost for the same dates. Then divide item cost by campaign cost. Our answers were 96% and 24%. Cutting the entire ad group would have lowered the bids on products that, between them, had received just two clicks.
4. **Check what shoppers could buy.** Follow the product link. Is the advertised size available at the price shown? Can it arrive when a customer needs it? If someone clicks this item and buys a different one, include that order’s contribution when you judge the click.

It’s worth adding up the clicks in your export. Ours showed 2,936 of the campaign’s 5,039 clicks. That left 2,103 unaccounted for, and the most expensive item in the ad group was missing altogether.

We found its item ID in [Change history](https://support.google.com/google-ads/answer/2454137?hl=en), looked it up in **Product groups** and checked each day’s clicks against the ad group total. If an item disappears from your report, check the dates, filters and IDs before you put a zero beside it.

### Would a larger budget help?

In **Campaigns → Columns → Modify columns → Competitive metrics**, add **Search lost IS (budget)**, **Search lost IS (rank)** and **Search impr. share**. Read the campaign row. These [impression share figures](https://support.google.com/google-ads/answer/7103314?hl=en) estimate how often your ads missed an eligible impression because of budget or rank, and how often they appeared.

Google estimated we’d missed 69.64% of eligible impressions because of budget in the first week and 65.10% in the second. If you want to know whether your ads stopped showing early in the day, segment by hour and compare similar weekdays. The weekly percentage can’t tell you when that happened.

If profitable products are missing customers, a bigger budget may be worth testing. In our case, nearly a quarter of the money was going to an item whose last sale hadn’t covered the ads. How much could we afford to pay for its next click?

## 2. Work backward from an order to an affordable click

![A store receipt and an order confirmation show the same sample order ID, 1042.](/media/shopping-bids/02-match-the-order.webp)

Pull up a paid order in your store. We’ll use order 1042 in the illustration. Find the value Google recorded for that sale, then work out how much of it you kept.

### Make sure Google is counting the right sale

1. Open **Goals → Conversions → Summary**. List each purchase, cart and checkout action, its source, [primary or secondary status](https://support.google.com/google-ads/answer/11461796?hl=en), counting rule, value and conversion window. Check which [goals the campaign uses](https://support.google.com/google-ads/answer/9143218?hl=en), including custom goals.
2. Filter **Change history** to conversions. In our account, cart and checkout actions had briefly been primary. A second purchase source had also been added and removed. By the time we checked, one primary purchase action remained. The [enhanced conversions](https://support.google.com/google-ads/answer/9888656?hl=en) notice we’d seen concerned measurement. The bidding setting was still Manual CPC.
3. Match two paid orders with different totals to their purchase events. Check [transaction IDs](https://support.google.com/google-ads/answer/6386790?hl=en), currency, discounts, shipping and tax. Confirm each sale enters the bidding figures once. Compare order dates with the [conversion-time columns](https://support.google.com/google-ads/answer/6270625?hl=en) in Ads and check the time zones. If you use Analytics, follow our [GA4 ecommerce order check](/blog/ga4-ecommerce-event-validation/).

We were still waiting to compare the figures with the store’s paid orders when we finished the review. The purchases and sales values in this guide are the ones Google Ads credited to the campaign. We’d need the store’s records to work out profit.

### Put a price on the next 100 clicks

Choose similar orders from a period far enough back that customers have had time to return purchases. Include packing, payment fees and any other costs that come out of each sale. Our [order cost calculator](/blog/what-can-you-afford-to-spend-on-an-order/) can help with the math.

Here’s an example you can try in any currency. Google records a sale worth 100. The store keeps 90 after discounts and refunds. The product, fulfillment, fees and returns cost 55. Other acquisition costs take 5. You want 10 left for overhead and profit.

That leaves **20 per order for ads**. If 100 clicks bring in two orders, you can spend 40 on those clicks, or **0.40 per click on average**. At one sale per 100 clicks, you can afford only 0.20.

<!-- economics -->

In this example, the return on ad spend (ROAS) you need is **100 ÷ 20 = 5×**, or 500%. If your tag sends 90 instead, you need 4.5× in the report. You’re shipping the same box. The difference is what Google sees.

On page 2, write down the average click cost you can afford and the return you need. Use the click cost to plan your bid in step 3. You’ll come back to the return in step 5 to judge the extra spend and in step 8 to choose a bidding target.

## 3. Lower one bid and leave the other products alone

![Two carts compare an item bid of 18 with the other products at 100, relative to the original bid.](/media/shopping-bids/03-item-bids.webp)

Counting launch as day 1, we gave that first variant its own bid on day 5. To show the size of the cut while keeping the store’s bids private, we’ll call the original bid 100. We lowered the bid on that one item to about 18 and left the rest of the category at 100.

That small bid kept the item eligible for cheaper clicks. To find out whether shoppers actually searched for it by name, open the search terms report. The bid alone can’t tell you that.

### Try your bid before saving it

Suppose your clicks average 0.50 and you can afford 0.40. Try a maximum bid of 0.40 for that item in the calculator. Leave the device adjustment at zero for now. If clicks end up costing 0.35 on average, the same 70 could buy 200 clicks instead of 140, provided enough shoppers are searching.

Now change the [device adjustment](https://support.google.com/google-ads/answer/2732132?hl=en) to −60% and watch both bids. The 0.40 base bid becomes 0.16 on that device. It’s easy to cut twice without meaning to.

<!-- bid -->

On page 3, write down how much you’re willing to spend on the test and the bid you’d go back to. Divide that spending limit by your expected average CPC. At 0.35 a click, a limit of 7 buys about 20 clicks.

Look back over several weeks of comparable orders. If it usually takes 100 clicks to get a sale, 20 clicks without an order tell you very little. When you reach your limit, check for orders that may still come through before committing more.

### Make the change in Google Ads

1. Open the campaign, choose the ad group and select **Product groups**. Expand **All products** until you reach the included group that contains your item. Write down its maximum CPC and any exclusions.
2. If the item already has a row, edit that bid directly. Otherwise, click **+** beside the included group. Choose **Item ID** under **Subdivide by** and select the exact Merchant Center ID.
3. Choose the option to review bids before saving. Enter the new maximum CPC on the selected item. Once you [subdivide a group](https://support.google.com/google-ads/answer/6275317?hl=en), you set bids on the rows beneath it.
4. Find **Everything else** under that same parent. Keep the previous bid there for the other products you want to advertise. Future items that match this branch can use it too. Leave deliberately excluded categories alone.
5. Save and reopen the group. Check the new item bid, the catch-all and one other product in the category. Confirm the before and after values in **Change history**. Keep that record in case you need to put the old bid back.

### What happened over the next three days

| Day | Item clicks | Ad group clicks | Item share of group cost |
| --- | ---: | ---: | ---: |
| 4 · Before | 56 | 58 | 96.2% |
| 5 · Both bids in effect | 12 | 15 | 78.4% |
| 6 · First full day | 5 | 6 | 57.5% |
| 7 · Second full day | 3 | 4 | 33.1% |
| 8 · Third full day | 3 | 62 | 0.9% |

On day 6, the item still took five of the group’s six clicks. That share looked high until we checked the cost. The entire group had spent just 2.4% of what it spent on day 4.

By day 8, the item accounted for less than 1% of the group’s cost. Once we counted those 59 clicks on the other products, the group had spent **1% more than it had on day 4**. Google credited the group with one purchase on day 4 and one on day 8. The second was worth 20% less.

After your next bid change, open the parent group, sort its other items by cost and check what those clicks brought in.

To judge the item itself, we left out day 5 because the bid changed partway through it. Across days 6–8, it took **11 of 72 clicks and 3% of the ad group’s spend**.

We excluded it on day 9. The lower bid had limited what we spent while the item was still eligible. Before you decide whether to keep yours running, check how long orders usually take to come through, what shoppers actually bought and how much of your test allowance is left.

## 4. Work through the rest of the catalog

![A calendar compares the best three days at 5.9× with the 23-day campaign return of 0.94×.](/media/shopping-bids/04-compare-all-23-days.webp)

By the second week, the same question had come up across the campaign. We were buying a lot more clicks. How many of them turned into orders?

| Campaign results | Days 1–6 | Days 7–13 |
| --- | ---: | ---: |
| Clicks per day | 160 | 293 |
| Purchases per day | 2.50 | 1.71 |
| Return on ad spend | 0.86× | 0.58× |

The opening week was a day shorter, so we compared daily averages. Spend was down slightly. In the ad group we hoped to grow, a click cost about 60% less. Across the campaign we’d gone from 160 clicks a day to 293, yet we were getting fewer orders.

### How to run the daily audit

Start with yesterday’s spend, then reopen the dates you checked earlier in the week. In our campaign, about 36 of the 46 purchases Google credited came within a day of the click. Ten came later.

Across ten ad groups, we had 208 daily rows to check. For each date, we added up the clicks, cost, purchases and purchase value and checked them against the campaign report. All four totals matched on all 23 days. You can use page 4 of the worksheet to do the same audit.

1. In **Campaigns**, choose **Segment → Time → Day**. Export cost, clicks, purchases and purchase value. Do the same for your ad groups. Keep impression share on the campaign sheet. If your [segmented report](https://support.google.com/google-ads/answer/2454072?hl=en) limits the date range, use consecutive windows. We pulled nine days and then 14.
2. Add up the ad group figures for each date and compare them with the campaign totals. A missing day can look a lot like a successful bid cut. When you get down to individual products, leave the parent total out of the sum so you don’t count the same clicks twice.
3. In **Change history**, select the same dates. Filter by bidding, budget, conversions and status in turn. Expand each relevant row and record the time, affected item, previous setting and new setting. Add device, network and negative keyword changes. Leave space for promotions, stock problems and shipping cutoffs.
4. Use the usual interaction-date columns to match ad costs with the orders Google credited to those clicks. Choose an older period and open **Segment → Conversions → Days to conversion**. Check the [delay between a click and a sale](https://support.google.com/google-ads/answer/6239119?hl=en). Note how many purchases came in after the first day. Most days we had fewer than five purchases, so one late sale could change our view of a bid.
5. Find the item on page 3. Subtract everything it’s spent since the bid change from the limit you set for the test. Sort the whole ad group by cost again. Which item moved up the list?
6. If the item has hit its limit, pause the test and check for late orders. If it’s still within the limit and you’re waiting on sales, leave the bid alone. Write down how much you have left to spend and when you’ll check again.

### Days 11–14 · Find out when the budget stopped limiting traffic

On day 11 we reduced mobile bids by 60%. By day 13, **Search lost IS (budget)** had reached zero. It stayed there on every later day with a reported figure. We left the last day out because the field was blank.

If we’d only looked at the weekly report, we could easily have credited the next round of product changes for that drop. The daily figures showed budget loss had already reached zero. We left the budget alone.

On day 14 we gave more products their own bids. Where an item still had a reasonable chance of selling at a lower click price, we kept a small positive bid. The rest of the category stayed at its existing rate.

### Days 15–17 · See where the money went

The next morning we spent about 38 minutes separating **41 products across five ad groups**. On the same scale where the original bid was 100, we set 20 of the new item bids at about 12 and the other 21 at about 47.

We also reduced tablet bids by 60% and switched off Search Partners. To check those changes in your own account, segment by device and network separately. Look for an ad group adjustment that could override the campaign setting. If mobile shoppers add to cart but rarely pay, try checking out on a phone before you lower every mobile bid.

Compare the three days before those changes with the three days starting that morning.

| Campaign results | Days 12–14 | Days 15–17 |
| --- | ---: | ---: |
| Clicks | 1,100 | 261 |
| Purchases credited by Google | 4 | 6 |
| Purchases per 100 clicks | 0.36 | 2.30 |
| Return on ad spend | 0.67× | 5.86× |

We spent 77% less. The average click cost only 3% less, so most of the savings came from buying fewer clicks.

We could have stopped when the campaign returned 5.9 times what we spent on ads. It would have made a lovely number to put in a client report.

But we still needed to understand why it happened, whether we could repeat it and how much of the client's money we could responsibly put behind it.

So we kept digging.

We spent almost the same amount each day. Google credited us with two purchases from 90 clicks on day 15, four from 87 clicks on day 16 and none from 84 clicks on day 17.

The return went from 11.45× to zero in a day. We went back to the ad group report to see where those six orders came from.

One group’s share of campaign spend had jumped from 12% to 58%.

To see how much more we’d actually spent, put **Cost** and **Purchases** side by side for both periods in the ad group report. Divide each group’s cost by campaign cost and look for the biggest jump in share. For each period, subtract that group’s cost and purchases from the campaign totals to see what happened everywhere else.

That group’s own spend rose just 8%. Google credited it with four purchases, up from two. Across the other nine groups combined, spend fell **89%**. Google credited those nine groups with two purchases in each period.

Google estimated we’d missed 82% to 84% of eligible impressions because of rank during those three days. There was room to bid for more traffic. With six purchases on less than a quarter of our previous spend, we still had to work out what the next few orders might cost.

## 5. Measure what the extra spend bought

![A card beside three parcels compares the ad group’s 1.12× average return with 0.32× on the extra spend.](/media/shopping-bids/05-extra-spend.webp)

We wondered if we’d been too cautious with the group that brought in four of those six purchases. Over a full week, days 11–17, it had returned 4.26 times its ad cost.

**Days 18–19.** We removed the mobile and tablet bid reductions on day 18. Over those two days, the group spent **3.46 times** as much per day as it had the previous week. We hadn’t touched the six product bids yet.

**Day 20.** We raised six bids in that group to the same ceiling. This is why it’s worth expanding an entry like “six bids increased” in **Change history**. Two bids went up about 21%. Two others were now almost six times what they’d been.

**Days 20–21.** On day 20 we also cut 31 product group bids elsewhere. Thirteen came down by half and five more fell about 53%. Over the two days we added generic searches as negative keywords.

To check yours, sort **Search terms** by cost and compare the search with what the product page offers. Someone looking for “how to repair a kettle” may need instructions. Someone looking for “replacement kettle switch” may be ready to order. Check the negative keyword’s match type and which ad groups it affects. We could see what we’d blocked, but our report didn’t show purchase value by query, so we couldn’t calculate a return for each search.

### Did the higher bids earn their keep?

For the group with the six increases, compare days 11–17 with days 18–23. The second period includes both the device changes and the higher product bids. Since you’re comparing seven days with six, divide each period’s spend and sales value by the number of days in that period.

We’ve called the earlier daily cost 100 and scaled all four amounts by the same factor to keep the store’s figures private.

| One ad group | Days 11–17 | Days 18–23 |
| --- | ---: | ---: |
| Cost per day | 100 | 495 |
| Purchase value per day | 426 | 552 |
| Average return | 4.26× | 1.12× |

Google credited the group with about seven purchases in each period. We paid for 354 clicks in the first and 775 in the second.

Daily spend went up almost fivefold. Daily purchase value grew about 30%. Subtract the earlier figures from the later ones and you get **126 more in purchase value** for an extra 395 in cost. Divide 126 by 395 and you get **0.32× on the extra spend**.

For each additional dollar we spent, we saw about 32 cents more in sales, before the store paid for the goods or shipped them.

How much of that came from the six bids? Spend had already started climbing two days earlier, when we removed the device reductions. The holiday delivery cutoff had passed, too. We couldn’t separate those effects.

<!-- incremental -->

Compare the calculator’s result with the return you worked out in step 2. If your store needs 5×, even 2× on the extra spend leaves you short.

We’d handle those six bids differently today. The group’s return told us very little about how much more we could afford to pay for each product. We’d start with a small increase on one proven seller, leave the other bids and device settings alone, and give orders time to come through before deciding whether to keep the increase.

### Day 23 · Run the high-cost list again

By the last three days, four of the weaker groups were spending a fraction of what they’d spent in week two. We set each group’s own earlier daily spend to 100. Read across each row to see how much of that group’s spend remained.

| Ad group | Days 7–13 | Days 21–23 | Daily cost fell by |
| --- | ---: | ---: | ---: |
| A | 100 | 12.9 | 87.1% |
| B | 100 | 2.7 | 97.3% |
| C | 100 | 1.1 | 98.9% |
| D | 100 | 3.9 | 96.1% |

It’s easy to miss the next expensive item if you leave yesterday’s filters in place. Clear the item filter and sort the whole catalog by cost again.

That’s how we found another product with **158 clicks and no credited purchase in the preceding seven days**. We set its bid at about half the catch-all rate. The report ended on the day we made that change, so it was too soon to judge the result.

In week two, days 7–13, clicks had cost less than they did in days 1–6. By the end of the review, that trend had reversed. Comparing **days 10–16 with days 17–23**, average CPC rose 27%, clicks fell 15% and cost rose 8%. The later week included the device changes and the six increases.

To see where the return changed, split the campaign at the dates you marked on page 4. Divide each period’s total purchase value by its total cost. If you average the daily returns, a quiet day counts as much as your busiest one.

| Days | Campaign history | ROAS |
| --- | --- | ---: |
| 1–3 | Launch and move to Manual CPC | 0.93× |
| 4–9 | First item split and later exclusion | 0.77× |
| 10–14 | Mobile reduction and more individual bids | 0.42× |
| 15–17 | Wider bid cuts, tablet reduction and network change | 5.86× |
| 18–23 | Device reductions removed, then six bids raised | 1.07× |

Over the full 23 days, Google credited the campaign with 46 purchases from 5,039 clicks. The return, including those three days at 5.9×, was **0.94×**. That’s 94 cents in sales for every dollar the client spent on ads.

Before recommending another round of cuts, we looked up what this store had paid for clicks when the same products were selling well.

## 6. Find out when a higher click price makes sense

![The older account’s ratio of 1.58 purchases per checkout start, shown as 158 purchases per 100 starts.](/media/shopping-bids/06-checkout-counts.webp)

The second account we found in step 1 held eleven months of Shopping history. If we’d gone by the new campaign alone, we might have kept bids low and cut mobile traffic again. The older campaign paid more per click, did well on mobile and recorded about 14 cart additions per 100 clicks. The newer one recorded about five.

You can run the same comparison with an older campaign or a similar season in your current account.

1. Match the same products and variants. Flag price changes, stockouts and replacement item IDs. Separate ordinary weeks from promotions. Compare mobile with mobile and desktop with desktop.
2. Divide cart additions by clicks and multiply by 100. Repeat for checkout starts. If those actions are secondary, look under **All conversions** by conversion action. You’re counting events, and one shopper can add several products.
3. Divide purchases by checkout starts. Check that both actions cover the same buying paths and dates. Our older account recorded 1.58 purchases per start. The newer one recorded 0.88.

How do you get 158 purchases for every 100 checkout starts? An express checkout could bypass a tracked step. The purchase tag could fire twice. We couldn’t pin down the cause, so we checked how much the discrepancy mattered to the bidding decision.

Over its last eleven full weeks, the older campaign reported about 4.5× on Target ROAS. We recalculated that return using the newer account’s rate of purchases per checkout start.

Holding cost, checkout starts and average order value steady gives **4.5 × (0.88 ÷ 1.58) ≈ 2.5×**. Even at that estimate, we had a reason to consider a split test. We still had to check whether the store could tell a paid visit from a free one.

## 7. Trace a paid click the store called organic

![A paid Shopping visit carries an organic label in the store report.](/media/shopping-bids/07-paid-click-organic-tag.webp)

More than half the paid clicks we sampled in the older campaign carried the store platform’s organic tag. If the store credits those visits to free search, a product that’s selling through ads can look like a good candidate for a bid cut.

You can check this as part of your [Google Shopping and Merchant Center review](/services/shopping-ads/) without clicking your own ad.

1. In Google Ads, open **Landing pages** and inspect **expanded landing pages**. Export the URLs and clicks for the dates you’re reviewing. Filter for the exact parameter your store uses for free listings. Count the clicks attached to those URLs.
2. Check a high-traffic product, an item in another category and a recent feed change. In Merchant Center, compare the processed **link**, **mobile_link** and [ads_redirect](https://support.google.com/merchants/answer/6324450?hl=en) values. Use our [feed diagnostics guide](/blog/merchant-center-feed-diagnostics/) if they differ from what you submitted.
3. Read the account and campaign [tracking templates](https://support.google.com/google-ads/answer/6273460?hl=en) and final URL suffix. Look for the same parameter arriving with two values. Use the [URL test](https://support.google.com/google-ads/answer/6328603?hl=en) where available. Check the variant and tags after redirects.
4. Match a paid visit to the channel the store assigned it. Compare the incoming values with your [campaign naming conventions](/blog/ga4-utm-naming-conventions/). The channel label and the purchase count need separate checks. We couldn’t tie the tag to the mismatch in step 6.

This store used a separate advertising destination in Merchant Center and a campaign-level URL suffix. Free listings kept their own tag.

We checked two product records in Merchant Center, then filtered the latest week’s paid landing pages again. One product still carried the organic tag. It had received no clicks that week, so the paid click count for that tag was zero. We sent the item to the feed owner for correction.

## 8. Decide which bid you’d change next

![A calendar and phone mark day 14 as a review date with the result still pending.](/media/shopping-bids/08-first-review.webp)

Go back to the ten products you sorted by cost in step 1. Pick one. On page 8, write down what would convince you to change the bid and what would make you put it back. Do this before you save the change.

- **One product is taking most of the money.** Check its margin, availability and purchase history. Give it a separate bid and a spending limit. Confirm the catch-all still covers the products you want to keep advertising.
- **A good seller looks short of traffic.** Try one small increase. Compare the value of the additional orders with the extra cost after the usual delay. If the return falls short of what the orders need, restore the previous bid.
- **The store and Google disagree about a sale.** Hold the change. Match the transaction and value first. If you’re unsure which products are eligible, work through our [Google Shopping management guide](/blog/google-shopping-ad-management-2026/).
- **The problem keeps moving from one item to the next.** Look at the longer bidding history. If you’re considering a split test, check eligibility and estimate purchases per side. At 36 purchases a month, an even split might give you only 18 on each side. Decide how long you can afford to wait for a useful comparison.

### How we worked toward Target ROAS

In its strongest months, the older campaign used one return target across all the ad groups. Results weakened when each group got its own target, although we also saw a cut to the best seller around that time. The older campaign had run efficiently at roughly half the newer daily budget. We excluded the week when the budget doubled because a holiday promotion and a tracking interruption made it hard to tell what the extra money bought.

Our plan was to move to **one campaign-level Target ROAS** once the store confirmed the purchase values. We were considering a split test against manual bidding. At the end of the review, the campaign was still on manual bids, just as it had been during those three days at 5.9×.

To work out a starting target for your store, pull out the figures from pages 2 and 4.

1. **Check what Google will bid on.** Match purchase values to paid orders as you did in step 2. If an order is counted twice, resolve that before you let its value influence the next bid.
2. **Calculate what the campaign has earned.** Use comparable weeks with the same purchase tracking. Leave out the recent days still affected by the order delay you measured in step 4. Divide total credited purchase value by total ad cost and multiply by 100 to get a percentage.
3. **Put that beside what the store needs.** Suppose the campaign has been returning 400%. On an order worth 100, that’s an average ad cost of 25. Our example store can afford 20. You’ve got a gap of 5 per order to investigate. Go back to the most expensive items and see where you could close it.
4. **Choose a target you can explain.** Say the store needs 500% and comparable weeks have delivered 520%. You could test 500% and see whether that little bit of room brings in more orders at a cost you can afford. Check whether you can run a [Shopping experiment](https://support.google.com/google-ads/answer/11204214?hl=en) against manual bidding. Keep the products and total budget steady. Record your spending limit and what would make you stop on page 8.

Check tracking and delivery as soon as you save an edit. Keep auditing spend and orders daily, even on days you leave the bids alone. Review a manual bid after a week, or sooner if it reaches your spending limit.

If you’re [testing a bidding strategy](https://support.google.com/google-ads/answer/6167141?hl=en), use day 14 to check that orders are still coming through and the right products are showing. Allow time for the strategy to learn and late orders to arrive before you judge the result.

### What did the store keep?

Take the revenue you kept from paid orders and subtract fulfillment, product costs, fees, other acquisition costs and ad spend. Compare what’s left per day alongside the number of paid orders you shipped.

In the example from step 2, each order leaves 30 before ads. Ship 100 orders at an ad cost of 20 each and you keep 1,000 toward overhead and profit.

Now suppose you cut the ad cost to 15 but ship only 60 orders in the same number of days. You keep 900. At that lower cost, you’d need at least **67 orders** to come out ahead.

Save the report with its dates and filters, then put the account view back as you found it. On page 8, note which item you’ll check first next time and when you’ll look at it.

For us, the first item on that list would be the one with 158 clicks and no sale. We’d add up what the client had spent since we lowered the bid and look for orders tied to those clicks. If we’d reached the spending limit on page 3 without a sale, we’d pause the test and check for late orders before spending any more.

### How we checked the numbers

ZINC Digital audited the new campaign daily. For this article, we matched dated changes to Google Ads reports and checked earlier results in a second account belonging to the same store. The campaign periods cover 23 days, including the opening strategy change. The bid and spend indices preserve relative amounts. The 2.5× historical estimate and the 0.32× comparison have different assumptions, explained above. The example order and bid scenarios are illustrative.

[More Shopping and Merchant Center guides](/blog/category/shopping-ads/)`,
}, {
  id: 94006,
  format: 'feature',
  slug: 'scope-first-business-app-workflow',
  primaryService: 'apps',
  title: 'How to scope the first workflow for a business app',
  description: "Scope a business app with a real handoff. Test role permissions, returned visits, reassignments and duplicate saves using a fillable plan and acceptance log.",
  keywords: ['business app planning', 'workflow design', 'field service app', 'acceptance testing'],
  authorName: 'Kirk Musick, MS, MBA',
  authorId: 1,
  layer: 'Build',
  related: ['apps', 'business-intelligence'],
  dateGmt: '2026-12-13T01:24:31Z',
  modifiedGmt: '2027-01-01T14:44:20Z',
  markdown: `The technician taps **Complete**. The visit disappears from the schedule. The customer calls the next morning to ask when somebody is coming.

The gate was locked.

If the software gives the technician one way to get that visit off the screen, I can tell you which button is going to get used. That’s where I’d start scoping the app.

Open the [six-page service visit worksheet](/downloads/service-visit-acceptance.pdf) and the [visit test log](/downloads/service-visit-workflow.csv). The worksheet is for deciding what the app should do. Use the log to record what it actually did. The [two calculators](/downloads/service-visit-tools.html) work offline if you’re taking a copy to the dispatch desk.

## 1. Find out what the office means by complete

![A clipboard for visit V-101 lists the service request and the need for access.](/media/service-visit/01-visit-boundary.webp)

On a field service app our team built, technicians needed to see their assignments and the service history for the equipment on site. Their supervisor needed a different answer from that same visit record. If the repair was still open, who was going back?

For the rest of this exercise we’ll use a fictional maintenance call. Bring a blank work order, a copy of the schedule and a recent example of an unfinished job with the customer details removed. Ask the dispatcher, one technician and the person responsible for billing to sit down with you. Have each of them finish this sentence on their own.

> I know a visit is over when …

The technician might say, “I’ve left the site.” Dispatch may say, “I don’t need to send anybody back.” The office may need a signed account of the work. Ask them to show you where each of those facts is recorded today.

Now walk through the last awkward job in order. Who took the call? What did they promise? When did the office learn that the work was unfinished? Who had the customer’s number at that point? Use the times on the work order and schedule to settle disagreements. If the last two steps happened in a text exchange, put them on the paper. They count.

Write down a start and an end that you can demonstrate. For our example, the first release begins when dispatch accepts a service request. It ends when the office can verify the work and pass one completion to its existing billing process. If the visit can’t be completed, a named person must still have the next action.

If requests arrive through your website, compare the form with the [service page checklist](/blog/service-page-content-checklist/). A page promising a confirmed appointment when the form only sends an inquiry has created a problem before the dispatcher even sees it. Decide who confirms the time and what the customer hears in the meantime.

Before drawing a screen, ask the office to reject an incomplete paper order. Write down what was missing. If nobody will accept a job without an equipment number, that number has earned a place in the app.

## 2. Give the visit a number and keep its history

![The first two entries on the history for V-101 are Requested and Assigned.](/media/service-visit/02-record-history.webp)

Write V-101 at the top of a sheet. Use it on the request, the assignment, the failed attempt and the eventual completion. We’re using one visit record for the service obligation and a separate entry for each attempt. If your company calls the parent record a work order and each trip a visit, keep your terms. Draw the relationship and decide which number the office will search for.

Take four cards and label them Requested, Assigned, Returned to dispatch and Completed. Put the visit number on a slip of paper and move it between cards as the team describes each action. Have a second person record the time and reason for each move. You’ll need that second sheet when somebody asks how long the customer waited.

| Current state | Who acts and what they do | What the next person must see |
|---|---|---|
| Requested | Dispatch assigns A and confirms a window | A sees one assignment with the correct site and equipment |
| Assigned | A reports a locked gate and returns the visit | Dispatch sees the reason and the time it came back |
| Returned to dispatch | Dispatch confirms access and assigns B | B sees the new window and the earlier attempt |
| Assigned | B records the work and completes the visit | The office sees one completion and both attempts |
| Completed | The office accepts the evidence for billing | The existing billing process receives one reference |

For each row, ask which information you need **before** the action can succeed. Dispatch needs a site, the requested work and enough information to schedule it. The technician needs a reason to return it. Completion needs a record of the work performed. If a signature is required, decide what happens when the person who can sign is absent.

Keep billing acceptance separate from the technician’s completion. Otherwise, when the office rejects an illegible signature, the software might send another truck to a job that’s already done. In this example the office flags missing paperwork for a supervisor and leaves the physical work recorded.

Write one requirement in a form the crew can check. The [GOV.UK guide to writing user stories](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories) gives a useful way to pair the person’s need with acceptance conditions. I’d write this one on the dispatch copy.

> When a technician can’t get in, I need to see the visit in my open queue with the reason and original appointment time so I can arrange another visit without asking the customer to repeat the request.

Then put your finger on the rows that have to work for that sentence to be true. You can now estimate a piece of work with a beginning, an exception and an observable result.

## 3. Decide who can change each part of the record

![Dispatch, technician and office passes represent separate accounts for the exercise.](/media/service-visit/03-who-can-edit.webp)

Make a copy of the table for each role. Put a check mark beside the actions that person can perform. For every check mark, add a condition. If the rule says “Technicians can complete visits,” ask whether A should be able to complete a job that now belongs to B.

| Role | Allowed in this example | Action to refuse |
|---|---|---|
| Dispatcher | Create, schedule and reassign an open visit | Record work as though they performed it |
| Assigned technician | Read relevant history, add work and return or complete the current assignment | Move another technician’s appointment |
| Former technician | See that the job has left their schedule | Save a change from an old screen |
| Office | Read completion evidence, flag missing evidence and approve the handoff to billing | Turn an attempted visit into a completed one |
| Supervisor | Record a reasoned correction under the agreed policy | Silently replace the original account of the work |

Use real job titles from your organization. Somebody may hold two roles on a Friday afternoon. Find out whether they need both sets of permissions on that shift and whose name will appear in the history if they use them.

Now agree on the smallest amount of information each person needs. A technician may need the service entrance and the model number. That doesn’t establish a need for the customer’s billing history. Show each person a sample record and ask them to cross out anything they don’t use. Put access details in the approved system, well away from a shared test worksheet.

For the demonstration, arrange separate test accounts for dispatch, technicians A and B, the office and a supervisor. Use made-up customer details and a test billing destination. Confirm the exercise can’t send a real invoice or appointment message. Each participant should use the same kind of device they use at work.

For the correction test, give the supervisor a separate completed visit, V-105, still waiting for office review. The work slip says 2:15 p.m. and the app says 2:50 p.m. Ask them to correct the time. Record the old time, new time, person making the change, reason and when it happened. Ask the office to read back the correction. If the item has already been invoiced, route the discrepancy to whoever owns adjustments in that billing system. The app shouldn’t quietly change the evidence that supported the invoice.

## 4. Hand over the phone at the locked gate

![V-101 is still open on the phone beside a locked padlock. The technician can return the visit.](/media/service-visit/04-locked-gate.webp)

Give the technician the phone and read the job aloud. Then let them try it.

> You’re at the right address for V-101. The gate is locked. You haven’t done the work and you have another appointment. Show me what you’d do.

If you tell them to press Return, you’ve tested whether they can find a word you just supplied. The [moderated usability testing guide](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) explains how to give somebody a realistic task without giving away the route through it.

Start a timer when the technician decides to leave. Stop it when dispatch can see the visit and knows what to do next. If the technician calls dispatch, make a note of why. The call may be part of the agreed process. The important thing is to discover whether it’s the only reason the job didn’t disappear.

1. Assign V-101 to A. Confirm the original appointment appears once on A’s schedule.
2. Let A attempt the task. Record the words they looked for and any point at which they hesitated. If they choose Complete, pause and ask what they expected to happen.
3. Have dispatch find the job without speaking to A. Ask the dispatcher to name the customer’s next step, who owes the call and when it is due.
4. Have the office look up V-101. It should have one failed attempt, one open obligation and no completion ready for billing.
5. Confirm a new time and reassign the same visit to B. Check that the failed attempt and original time survived. If the business charges for a callout, test that charge separately under its own rule.

At the end of the shift, reconcile the queue. Suppose dispatch started with seven returned visits, received five more and resolved eight by rebooking or closing them under an agreed rule. Four should remain. If the screen shows three, start with the IDs.

<!-- backlog -->

This calculation counts entries into and exits from the returned queue. A rebooked visit can leave that queue while it remains open on the service schedule. If it comes back a second time, count the second entry as well. Count distinct visit IDs to find how many jobs were affected. If one customer can have several jobs, count customer IDs separately.

The fastest way to find the missing entry is to compare the expected list with the displayed list in both directions. One missing visit and one unexpected visit give you a perfectly balanced count. Save both lists with the time and filters visible.

## 5. Try to save yesterday’s assignment

![The first phone shows V-102 as read only after the second technician receives the assignment.](/media/service-visit/05-reassignment.webp)

Start a second visit, V-102. Assign it to A and leave the detail screen open. Have A type a harmless note without saving it. From a different device, ask dispatch to transfer V-102 to B. Have B confirm they can see it.

Now let A press Save. You want a clear explanation that the assignment changed, no update to B’s work and no second assignment. A missing button after a refresh proves very little about the screen A already had open.

Ask the developer to show where the application checks the current assignment when the save arrives. Then ask dispatch to open the history. The transfer to B should be there. A’s late note should be absent from the active record. Decide how a legitimate observation can reach the new owner for review without overwriting their work.

Try the same exercise with a short loss of connection on the test device, if offline work is part of the proposed release. Have A queue the note, let dispatch reassign the visit and reconnect A’s phone. The user needs to know whether the note is pending, accepted or refused. Don’t offer offline completion until the crew can tell the difference.

Go back to V-101. This time B gets in, does the work and taps Complete twice. Refresh both the phone and the office queue. I’d ask the person in the office to keep their hands off the approval button for a minute.

1. Open V-101 in the office. You should see two attempts, one completion by B and one item waiting for review. Check the work and time against B’s entry.
2. Search the test billing system for V-101. There should be **no billing reference yet**. If one already exists, save its timestamp and stop. Something sent the job through before the office had a say.
3. Ask the office to check B’s evidence and accept it. Wait for the handoff to finish. Open the test billing system again. Copy the one reference you find into the log beside V-101.
4. Ask the developer to repeat that same handoff in the test environment, as if billing had received it but the reply never made it back. Search again. You should find exactly one entry with the original reference. A second reference or two entries carrying the same number both fail the test.

When the phone says “Complete,” the technician can leave. The person who signs off on billing needs to see what arrived at the other end.

## 6. Decide whether the crew can use the first release

![A visit test sheet keeps returning, reassigning and completing a job separate.](/media/service-visit/06-acceptance.webp)

Give somebody who missed the design meeting a clean copy of the test log. Ask them to run the same sequence with new IDs. For each row, write down the starting state, the person acting, what you expected, what actually happened and where another person can verify it. Keep failed observations when you retest. Add a dated row for the second attempt.

Give the tester two more work orders. I want to know what happens on an ordinary call and what happens when the work is good but the paperwork isn’t.

**V-103, first trip.** Dispatch assigns A. A finds the customer, completes the repair, attaches a legible test work slip and taps Complete once. Check for one attempt and one completion in the office. Look for the visit in test billing before and after the office accepts it. You should go from zero entries to one.

**V-104, unreadable work slip.** Dispatch assigns B. B finishes the repair and attaches a test slip with the equipment number obscured. Have the office flag the missing number and send the paperwork to the supervisor. Check that dispatch still sees completed work, nobody has a new trip on the schedule and billing has received nothing. The supervisor gets a legible copy from B, attaches it beside the original and returns it to the office. Check the history, then have the office accept the corrected evidence. Billing should receive one reference, with one physical visit still on record.

Before running the tests, ask the owner which mistakes would make them put the paper schedule back on the desk. Here are the six decisions I’d write down.

| Test | Evidence required | Decision if it fails |
|---|---|---|
| Normal completion | One visit and one billing entry after approval | Hold the pilot |
| Locked gate | Returned visit has an owner and no completion | Hold the pilot |
| Reassignment | B can work and A’s late edit is refused | Hold the pilot |
| Repeat submission | One accepted completion and one handoff | Hold the pilot |
| Correction | Office can see the original and the change | Resolve before using that process |
| Missing paperwork | No new trip and no billing entry until the office accepts the correction | Hold the pilot |

<!-- coverage -->

Suppose you plan to check those six cases on each of the two phone models the crew uses. That gives you 12 planned tests. Ten pass, one fails and one is still waiting for the second phone. You’ve run 11 tests and passed 10. I’d be far more interested in whether that one failure sent the same job to billing twice. Read the failed row aloud and have the person who would deal with it decide what happens next.

I’d leave automatic invoicing, route optimization and a management dashboard out of this first [business app](/services/apps/). Collecting a signature belongs in it if the office cannot accept the work without one. The distinction comes from watching the handoff.

For a pilot, pick one crew and a short list of visits. Agree who will compare the schedule with the open and completed lists at the end of the day. Keep the existing dispatch method available and decide which record is authoritative if you have to switch back. Reconcile every outstanding ID before moving the rest of the crew.

Once the team trusts the records, use the [business intelligence guide](/blog/business-intelligence-basics/) to define a repeat visit and the time it takes to rebook one. The [business app guides](/blog/category/apps/) can help with the next part of the specification.

My last question for dispatch would be the one the customer asked the next morning. When is somebody coming? Show the dispatcher V-101 as it stood just after the gate was locked. Can they tell you who owes the customer a call and when?`,
}, {
  "id": 94004,
  "slug": "what-ai-discovery-changes-editorial-plan",
  "primaryService": "ai-search-optimization",
  "title": "What AI discovery changes about your editorial plan",
  description: "Turn a customer question into an editorial assignment. Compare AI search visibility, check cited sources and decide whether to update a service page or write a guide.",
  searchDescription: "Turn a customer question into an editorial assignment. Compare AI search visibility, check cited sources and decide: update a service page or write a guide.",
  "keywords": [
    "AI discovery",
    "editorial planning",
    "content evidence",
    "AI search reporting"
  ],
  "authorName": "Wendy Funnell",
  "authorId": 3,
  "layer": "Demand",
  "format": "feature",
  "related": [
    "ai-search-optimization",
    "seo"
  ],
  "dateGmt": "2026-11-04T15:06:39Z",
  modifiedGmt: '2027-01-01T14:44:20Z',
  markdown: `The kitchen designer has made you a lovely little drawing. There’s a place for the coffee machine, a drawer for the baking trays and, rather miraculously, somewhere for all the lids.

There’s just one thing you’d quite like to know before you agree to anything. How long will you be without a sink?

Imagine you’ve been asked to look after the blog for this kitchen showroom. You’ve a free Tuesday in the diary and a piece on kitchen trends pencilled in. Then you discover that the showroom’s installation page says the team will ‘take care of everything’.

A customer has just rung to ask why there’s no plumber on her quotation. She’d asked an AI search service and it told her the showroom arranged everything. You know it depends on the quotation. Where, on the showroom’s website, could she have found that out?

I think we’ve found a better use for Tuesday.

Open the [editorial decision register](/downloads/ai-editorial-decision-register.csv) and the [six-page worksheet](/downloads/editorial-plan-review.pdf). The [two calculators](/downloads/editorial-plan-tools.html) work here and offline. Bring one service page, a question somebody asked the business and the name of the person who could give you a straight answer.

Our kitchen showroom is fictional. You can do this with a delivery, a first appointment or an awkward bit of a quotation. Choose something a customer needs to arrange, preferably before they part with any money.

## 1. Put the customer’s question in the diary

![A note about the sink has taken the place of Tuesday’s proposed article.](/media/editorial-plan/01-reader-question.webp)

I’d go and sit beside whoever answers the telephone. Ask them to think of the last customer who was quite happy with the kitchen but hadn’t decided whether to go ahead. What did they need to know? What happened after the call?

Suppose the first answer is, ‘She was worried about disruption.’ Write it down, then ask what the lady actually said. There’s quite a bit of daylight between disruption and ‘My father lives with us. Where am I going to wash up while the worktop’s being fitted?’

Take the identifying details out of your notes. Leave in the circumstances that change the answer. A family planning a few meals out has a different problem from somebody who needs a working sink every day.

I’d start a short list beside the telephone.

| What somebody asks | What they need to decide | Where I’d look first |
|---|---|---|
| How long will we be without the sink? | Whether to arrange somewhere else to stay | Installation page and proposed timetable |
| Do I have to find a plumber? | Who to book and what to include in the budget | Quotation and agreed scope |
| Can I use the washing machine? | Whether another appliance will be affected | Site survey and the fitter’s notes |
| Can you start before half term? | Whether those dates are still available | The person who manages bookings |

I wouldn’t promise the last answer in a blog. I would tell the reader how to get it and which information to have handy. That’s one item off the writing list already.

Now open the page you’d send that family. Start on a phone. Give yourself the same information the caller had, which probably doesn’t include the name of your installation package. Can you get to the relevant paragraph from the page you landed on? Copy the sentence where you run out of help. If you put ‘improve the installation page’ in the register, you’ll have to do this bit again next Tuesday.

## 2. Check which pages appear in AI search reports

![Impressions and clicks have separate columns in the search report.](/media/editorial-plan/02-report-evidence.webp)

An AI answer may introduce the family to the showroom before they’ve read a word of our website. I’d like to know which page was offered, particularly if a blog we wrote three years ago still promises a service we’ve stopped providing.

Start with [Google’s introduction to its generative AI reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports). In the correct Search Console property, open the [generative AI performance report for Search](https://support.google.com/webmasters/answer/16984139). You’re looking at supported Search features, including AI Overviews and AI Mode. Keep Discover figures on their own.

1. Choose a complete period. Write down its dates, the property and the country. If you filter to mobile, use that same filter when you compare periods.
2. Choose Pages. Find the installation URL. Check the destination after any redirects and the canonical page if you have several versions. Save the URL you found, even if you had quite another one in mind.
3. Record impressions and clicks for the same row. If you’re comparing several pages, keep a copy of the export with the filters in its name. A click on the showroom’s home page doesn’t belong in the installation page’s column.
4. Compare an earlier period of the same length. Mark any change of address, page rewrite, campaign or seasonal event that could have changed the audience. Check which days are complete before including them.

Imagine the installation page had 400 impressions and 12 clicks in the first period. Next time it had 600 impressions and 15 clicks. An impression records an appearance of the link under the report’s rules. It doesn’t tell you whether the person saw the sentence about the sink.

<!-- visibility -->

The showroom received three more clicks. Its click-through rate went from 3% to 2.5%, a fall of half a percentage point. At 600 impressions it would have taken another three clicks to get back to 3%. I’d be reluctant to cancel a useful piece of work over three clicks.

If you combine two pages, add their clicks and impressions separately before dividing. A page with one click from two impressions shouldn’t get the same say in the average as a page with hundreds of appearances. And check whether your overall Search figures already include the activity before adding anything to them.

In Bing Webmaster Tools, look for [AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/). Note the cited URL, date range and citation count in a separate column. Microsoft also describes a sample of phrases used to retrieve material. Those phrases can suggest what to investigate. They aren’t a transcript of a customer’s conversation. A citation won’t tell you where you ranked or who booked a kitchen.

### What if there’s no report?

Check the property and your access first. Google says there may be too few impressions to show the report. Check the [site’s participation setting](https://support.google.com/webmasters/answer/16908024?hl=en) with the person responsible for it. Leave it as you found it. An empty report goes in my notes as ‘unavailable’. A measured zero goes in as zero.

Other services make their own arrangements. [OpenAI’s crawler guidance](https://developers.openai.com/api/docs/bots) distinguishes OAI-SearchBot for search from GPTBot for potential model training. Ask the site owner about their choices if access is in question. You can ring the fitter and improve the page while somebody checks.

## 3. Get the fitter to take you through Tuesday morning

![Worktop samples and a drawing of the sink sit beside an installation sheet for the fitter and plumber.](/media/editorial-plan/03-check-facts.webp)

Put the relevant quotation, installation agreement and a recent, anonymised job schedule on the desk. They’ll tell you rather different things. The agreement describes what the customer bought. The schedule tells you what happened on one particular job. I wouldn’t turn one exceptionally quick visit from a plumber into a promise to every customer.

Ask the person who arranges the work to start with the last moment the household can use the old sink. Follow the job until somebody has connected the new one and confirmed it’s ready to use. Each time you hear ‘then they come out’, stop and ask who ‘they’ are and who made the appointment.

| Question for the meeting | Evidence to keep | What could change the wording |
|---|---|---|
| Who agrees the disconnection date? | Booking confirmation and role responsible | A change to the start date |
| When can the new sink be fitted? | Worktop order and fitting sequence | A template visit or a different material |
| Who arranges reconnection? | The plumbing line on this quotation | Customer arranging a separate trade |
| What happens if a date slips? | Current contact and notification procedure | A change of project manager |

Read a sentence back to the person who gave it to you. ‘So everyone can use the new sink on Wednesday?’ Give them time to tell you why that might be quite wrong. The exception they mention is often the sentence your reader came for.

In the register, enter the source, the person responsible for it, the date they checked it and what would make it out of date. Keep private contracts out of the published page. Ask for an approved explanation in ordinary language.

If the agreement and the person taking bookings disagree, mark the point for a decision. Don’t split the difference and write ‘usually within a few days’. I’d much sooner tell the customer which two dates to ask for and where to find the person who can confirm them.

## 4. Give the writer a paragraph to fix

![An installation page draft pairs a kitchen photograph with the service the customer is considering.](/media/editorial-plan/04-page-edit.webp)

Let’s suppose our fictional showroom has checked the paperwork. Its project manager confirms removal dates. Plumbing is included on some quotations. The worktop appointment can affect the date the sink is ready. That’s enough to do something useful with ‘we take care of everything’.

Here’s the paragraph I’d put in front of the project manager for approval.

> Before you arrange to be away, ask your project manager to confirm when the old sink will be disconnected and when the new one can be used. Check the plumbing line on your quotation. If you’re booking your own plumber, ask us when the worktop will be ready before you confirm the visit. We’ll tell you which dates are firm and which still depend on the worktop appointment.

That last sentence is a commitment. Take it out if nobody has agreed to provide those dates. If the showroom gives customers a named contact in their booking email, say where to find it. If there’s a form, open it on a phone and make sure a customer can actually ask the question.

I’d put this paragraph on the installation page, close to the timetable. It changes how somebody uses that service. Now look at what’s left in the notebook.

- If the designer has a useful list of things families can do before the old kitchen comes out, commission a preparation guide. Link to it beside the timetable and give readers a route back to the booking arrangements.
- If you’ve found an old blog promising reconnection the following morning, correct that passage as well. Search the website for the exact phrase and check any brochures people can still download.
- If a different showroom offers different arrangements, ask the local manager to check their page. I wouldn’t give somebody a hundred miles away our plumber’s diary.

Use the [content brief guide](/blog/content-briefs-search-intent-internal-links/) to put the assignment together. In my diary I’d put the page address, the family’s question, the paragraph that needs attention, the project manager’s appointment and the document they’ll bring. I’d also name the person who can approve the wording and the person who will change it on the site.

‘Ask the team’ can take up a remarkable amount of a week.

The [guide to organising related articles](/blog/build-a-content-hub-people-can-use/) will help if you have several useful pages. For a single answer, have a go at the existing paragraph first.

## 5. Read the answer with the source beside it

![Two cards pair an answer about the kitchen sink with the source an editor needs to check.](/media/editorial-plan/05-review-answers.webp)

Before you publish, save the old wording, URL and review date. Ask someone who missed the meeting to open the draft and tell you when they’d book a plumber. If they say Wednesday, ask them to show you which words suggested Wednesday. You may need to move the condition nearer the date.

After the approved change is live, open the public page in a fresh session. Follow the link from the article, check the heading, read the paragraph and try the route to the project manager. Look at the mobile version. A perfectly good answer is difficult to use if the button immediately above it takes you away.

Now try an ordinary question in the search service you’re reviewing. Use a fictional enquiry without customer details. Keep a short record of the exact question, service, date, location if relevant, answer and source links. One observation is quite enough to investigate a mistake. It tells you very little about how often everybody else sees it.

Suppose you ask, ‘Who books the plumber when this showroom replaces my kitchen?’ The answer says the showroom always arranges it. Here’s how I’d follow that up.

1. Open the cited link. Does it go to the page you edited, another branch, a downloaded brochure or a third party?
2. Find the sentence that supports ‘always’. If you can’t, write ‘no supporting sentence found’ against that observation. Don’t put the claim on your site simply because you’ve seen it repeated.
3. If an old page really does make that promise, show it to the service owner. Correct the source you control and check where it’s linked. If it’s somebody else’s page, record who can request a correction.
4. If the page is sound, keep the observation and check again on the agreed date. Distinguish an inaccurate summary from an inaccurate source. Save a later, different answer alongside the first one.

The [AI answer review](/blog/ai-search-content-strategy/) goes further into checking sources. It’s especially useful when a business has several services with similar names.

![The editorial assignment links the customer’s decision, evidence, approver and next review.](/media/blog-review/ai-editorial-commissioning-loop.svg)

## 6. Decide what to do with the next free Tuesday

![An editor’s calendar and a stack of enquiry notes are ready for Tuesday’s review.](/media/editorial-plan/06-plan-review.webp)

Go back to the person who answered the phone. Ask a question they can answer from their records. ‘Of the kitchen installation enquiries you reviewed, how many still needed us to explain who books the plumber?’

Agree what counts before you begin. Count each enquiry once, even if the family rang three times. Separate ‘I understand I need a plumber, can you confirm the date?’ from ‘I thought you were booking one’. The first person may have followed the new instructions perfectly.

Imagine you reviewed 20 suitable enquiries before the change and found eight cases of confusion. Afterwards you reviewed 30 and found six. Use the same definition, source and length of time for both groups. Mark any change in how staff recorded the calls.

<!-- questions -->

That’s 40% in the first set and 20% in the second. It’s also just two fewer confused families in the records. We don’t know who read the paragraph. We might have had a different mix of quotations or a new person answering the telephone. I’d sit down with the six remaining questions. If all six people had the same quotation, I’d want to see the plumbing line on it.

Keep three entries in the register. Record appearances and citations by service. Record visits you can identify, leaving uncertain traffic unattributed. Record enquiries and any evidence of a connection, such as a family mentioning the guide. Don’t join an anonymous click to a caller simply because they happened on the same day.

Here’s how I’d use the next appointment in the diary.

| What the review turns up | Tuesday’s job |
|---|---|
| The page is accurate, but callers can’t find the quotation detail | Add an approved example of where to look |
| The cited brochure is wrong | Correct the brochure and the pages offering it |
| Families understand the arrangements and want help preparing | Brief the practical preparation article |
| Too few comparable enquiries have come in | Keep the notes, agree a later review and deal with any factual error now |

If the same promise keeps turning up elsewhere, take the question, the dated examples and the pages you checked to your next [search visibility review](/services/ai-search-optimization/). The [AI search guides](/blog/category/ai-search-optimization/) cover the other places to look.

And if I were the customer, I’d have one last question for the showroom. ‘When the old sink comes out on Tuesday, where can I fill the kettle?’`,
},
{
  id: 94001,
  slug: 'wordpress-php-security-moving-to-astro',
  primaryService: 'web-design',
  title: "WordPress security—and why we moved ZINC to Astro",
  description: "Astro does not use PHP. Kirk explains what WordPress owners should check now, why ZINC moved, and what a sensible website migration should include.",
  keywords: ['WordPress security', 'PHP security update', 'WordPress to Astro migration', 'Astro website'],
  authorName: 'Kirk Musick, MS, MBA',
  authorId: 1,
  layer: 'Build',
  format: 'feature',
  related: ['web-design', 'seo'],
  dateGmt: '2026-10-27T11:00:04Z',
  modifiedGmt: '2026-12-12T14:10:00Z',
  markdown: `I’d like two names from anyone responsible for a WordPress site. Who keeps the software underneath it current? Who checks that a customer can still send an inquiry after the update?

If you get the same name twice, that’s fine. If you get a list of plugins, ask again.

We moved ZINC’s public website from WordPress to Astro. I’ll explain why, but a security problem on the site you run today needs attention long before a replacement goes live.

## Get a specific answer from your host

WordPress runs on PHP, software your hosting company may manage separately. On October 21, 2026, the PHP team announced fixes for two critical vulnerabilities that could allow unauthorized code to run on affected servers. There was follow-up guidance on October 23 and a separate update to Windows builds on October 26. The [PHP project’s notices](https://www.php.net/archive/2026.php) give your host the details.

For a business owner, this is the question worth sending.

> Which PHP installation serves our live site? Please confirm that it receives security updates, that the October advisories and subsequent fixes have been checked against our configuration, and that any required updates have been applied. Who checked it, when, and what did you test afterward?

Ask about the software actually running the site. Hosting providers sometimes supply fixes through their own supported packages. A version number copied from an old article won’t tell you what’s installed or covered today. The [PHP support calendar](https://www.php.net/supported-versions.php) explains how long the project maintains each branch.

Have the person responsible check WordPress, its themes and its plugins separately. Ask them to verify logins and the functions that bring in business, including forms, bookings or checkout. If there’s reason to suspect a compromise, have your host and incident response team investigate promptly. A replacement site can’t tell you what happened to the old one.

![Check the current installation first, identify what will remain after a move and test the replacement with the people who use it.](/media/blog-review/platform-responsibility.svg)

## Why we chose Astro for ZINC

Most people visiting this website should see the same case study, service page or article. We can prepare those pages when we publish them. There’s very little reason for our visitors to wait for a publishing system to put an article together each time they ask for it.

Astro lets us generate those public pages ahead of time. We also wanted direct control of the design and the way our project examples work on a phone. We chose to replace the WordPress installation, along with its themes and plugins.

**Astro itself doesn’t use PHP.** Our current site also has its own editing system, so we don’t need a separate WordPress installation behind it. The inquiry form, private administration, hosting and software dependencies still need maintenance. We own that work.

There’s an important question hidden in a proposal to “move to Astro.” [You can keep WordPress for editing](https://docs.astro.build/en/guides/migrate-to-astro/from-wordpress/) and use Astro to publish the public pages. In that arrangement, the WordPress installation still uses PHP. Ask the agency to list what it intends to keep and who will support each part.

## When I’d keep WordPress

If I ran a membership business with an established renewal process, I’d want to see a working renewal before agreeing to replace the system that handles it. The same goes for a store with years of order history and custom shipping rules.

| What works for you today | What I’d ask to see |
| --- | --- |
| Your team likes WordPress and key features depend on it | A maintenance plan and the cost of fixing the current problems |
| Editors need WordPress but you want to change how public pages are delivered | A demonstration of publishing from WordPress to Astro and a support plan for both |
| The site mainly publishes articles, services and project examples | A working replacement editor, form delivery and a plan for preserving useful links |

Compare the total cost of hosting, support, editing and recovery. Include staff time. If changing a phone number starts a three-day email exchange, that belongs in the cost of running the site.

## Make the proposed replacement earn the job

[Download the website platform decision sheet](/downloads/website-platform-decision.csv) and open it in a spreadsheet. The example starts with an inquiry form. Duplicate the blank row for every function a customer or staff member relies on. Record what runs it today, what would replace it, which services it still depends on and who will test it.

For the inquiry form, I’d ask for this demonstration on a private test site with an approved test recipient.

1. Open an old service-page address on a phone. Check that it reaches the correct service.
2. Send a clearly identified test inquiry. Check the confirmation the customer sees.
3. Have the recipient open the message or saved inquiry and read back what came through. Check that a reply would go to the intended address.
4. Ask who gets an alert if delivery fails and how the business would recover the inquiry.

A thank-you page proves you can display a thank-you page. It tells you very little about the inbox.

Give an editor the same chance to change a service, add an image, preview an article and correct a mistake. Write down what happened in the observed result column. Put a name and a date beside anything the team still needs to show you.

## Keep the links customers already use

Before a move, inventory the pages, articles, media and inbound links worth preserving. Keep working addresses where you can. For each URL that has to change, map it to the closest useful replacement and test the redirect. Someone following a link to a particular service should land on that service.

[Google’s site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) covers URL mapping and monitoring. Our [SEO guide](/blog/four-pillars-of-seo-operators-view/) explains how the technical work fits with what a customer finds when the page opens.

When you compare [website proposals](/services/web-design/), put the completed sheet beside the price. If the proposal leaves a required function without an owner or a working demonstration, you still have a question to settle before you sign.`,
}, {
  "id": 94002,
  "slug": "build-a-content-hub-people-can-use",
  "primaryService": "seo",
  "title": "How to organise your website’s blog",
  "description": "Organise useful articles around your services, answer customer questions and connect related pages. Includes a workbook, diagrams and launch checklist.",
  "keywords": [
    "content hub",
    "content planning",
    "internal linking",
    "business blog"
  ],
  "authorName": "Wendy Funnell",
  "authorId": 3,
  "layer": "Demand",
  "format": "feature",
  "related": [
    "seo",
    "ai-search-optimization"
  ],
  "dateGmt": "2026-10-30T14:04:34Z",
  modifiedGmt: '2026-12-12T14:10:00Z',
  markdown: `You’ve booked a cleaner for the first time. They’re coming on Thursday. It’s Wednesday evening and you’re standing in the kitchen, cleaning.

There’s a perfectly reasonable question in here somewhere. What, exactly, are you meant to do before they arrive?

The cleaning company may well have written a splendid answer. Unfortunately, it’s tucked away amongst three years’ worth of articles under ‘News’, between a charity walk and a photograph of the new van.

Let’s see if we can make it a little easier to find.

## Give the articles a home

Take a service your business offers, or a collection you sell in your shop. Write its name at the top of a sheet of paper. For our imaginary cleaning firm, it’s **Regular home cleaning**.

Underneath, jot down the questions that come up when someone rings. What’s included? Will it cost more if there’s a dog? How often should I book? Do I have to be in? Ask the people who take those calls and the people who turn up on the doorstep. They’ll often give you slightly different lists.

The **blog category** brings those answers together. Give it a short introduction and help people choose an article according to what they’re trying to do. Your **service page** explains what you offer, where you work and how to ask for a quote. The two pages have every reason to introduce readers to one another.

We call that central category a *pillar*. You’ll come across other meanings. [HubSpot uses the term for a substantial page on a topic](https://knowledge.hubspot.com/content-strategy/pillar-pages-topics-and-subtopics) with related articles around it. Here at ZINC we organise our blog around our eleven services. Each article has one main category, and a longer guide can sit quite happily within it.

![The regular home cleaning category leads to a choosing guide and four practical articles. A separate service page takes quote requests.](/media/content-hub/pillar-map.svg)

[Download the six-page planning workbook](/downloads/content-hub-workbook.pdf) if you’d like to work through your own example as we go. Save a copy, open it in a PDF reader that supports forms, or print it and use a pencil. The [two-page illustrated guide](/downloads/content-hub-architecture.pdf) is handy if a colleague is looking after the website.

## Decide what belongs together

We’d like a household considering a regular clean to understand the service and feel comfortable asking for a quote. End-of-tenancy cleaning, office contracts and holiday-let changeovers can wait. They’re perfectly good subjects for a business that offers them, but they’re unlikely to help our reader get ready for Thursday.

Use the planning sheet to write down your reader, what they need to decide, the service that fits and anything you’re leaving out. Look at your existing articles and the searches that brought people to them. Search Console can show you questions your website appeared for. Your receptionist may have quite a few more.

Now try to give each question an address.

| What the reader wants to know | Where I’d send them | What I’d expect to find |
| --- | --- | --- |
| How do I choose a cleaner? | A guide to choosing regular home cleaning | An overview of visits, costs and what to ask |
| Will anyone clean the oven? | What’s included in a regular clean? | A checked list of tasks, extras and exclusions |
| How often should I book? | Weekly or fortnightly? | Examples of how different households might choose |
| What will it cost? | How a cleaning quote is worked out | The details that affect the price and where to request a quote |
| What do I do before Thursday? | Getting ready for your first clean | Access arrangements, pets, belongings and anything you’re asked to provide |
| Can I book this firm? | The service page | The area covered, the service and a way to enquire |

That’s one guide and four articles in our category. Yours may have two or twenty. The number depends on how many genuinely different answers you have.

## Read what’s already there

Open the articles labelled ‘What’s included in a weekly clean?’ and ‘What does regular cleaning cover?’ If you swapped the headings, would anybody notice?

Before commissioning a third, put the two addresses in the workbook. Record which facts are still correct, which paragraphs are worth saving, where links come from and who can confirm the details.

- **Keep** an accurate article that’s doing its job. You may only need to make it easier to find.
- **Update** a useful answer when a detail has changed or an important exception is missing.
- **Combine** two articles if they really do answer the same question. Choose the address to keep and bring across the useful bits from both.
- **Write** a new piece when you have a question with nowhere suitable to send the reader.

If you combine pages, ask your website team to redirect the old address to the finished article, update the links and try the old address afterwards. [Google’s guidance on choosing a preferred URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) deals with duplicate or very similar pages. You still need to decide what’s worth keeping.

A page with very few visitors might be answering a question for people who’ve already booked. I’d be rather sorry to lose our Wednesday evening article simply because it seldom produced a new enquiry.

## Give the writer the awkward little details

Imagine the brief says ‘Explain how to prepare for a clean’. A writer could make a fair start on that. What they can’t know is whether this particular firm brings a vacuum cleaner, collects a key or minds a friendly Labrador helping with the dusting.

Ask the team for the actual arrangements. Then give the writer the customer’s question, the facts you’ve checked, the person who can answer anything outstanding and the next page the reader might need. There’s a [brief you can follow here](/blog/content-briefs-search-intent-internal-links/).

Put the answer near the beginning. If the cleaner brings the equipment, say so. If a customer needs to supply something, tell them what. Once you’ve written the piece, [Google’s helpful content questions](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) are useful for spotting advice that still leaves a reader hunting for the answer.

## Join the pages where the questions arise

A visitor reading about weekly and fortnightly visits will probably want to compare what gets done. Put a link to **what’s included in a regular clean** beside that explanation. On the price page, offer a link to the quote form just after you’ve explained which details the firm will need.

![The category links to the articles. Each article links back to its category and service, with a route between related questions.](/media/content-hub/link-plan.svg)

The category should reach all its articles. Give each article a route back to the category and to the service. On the service page, offer a little reading for anyone who still has questions. Make sure someone starting at the main menu can find the category in the first place.

On your linking sheet, write down the page you’re starting from, the words you’ll make clickable and the page you expect to reach. Then open the website and follow each link. It’s astonishing how well links behave in a spreadsheet.

Your website team can use [Google’s link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) and [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) to check the practical details. You can usually organise the articles without changing all their addresses.

## Have a look round our own blog

You’re reading an article in our [SEO category](/blog/category/seo/). The [SEO service page](/services/seo/) explains what we do for clients. Our [guide to the four parts of SEO](/blog/four-pillars-of-seo-operators-view/) explains the work itself. You can come in through any one of those pages and find the others.

If you already have most of the answers, [review the older pieces](/blog/content-refresh-review/), [check the service page](/blog/service-page-content-checklist/) and [follow the links](/blog/internal-link-audit/).

Sometimes a useful answer lives in a neighbouring category. Our [AI search articles](/blog/category/ai-search-optimization/) include a guide to [making your content easier to understand](/blog/ai-search-content-strategy/) and another on [what to put in the editorial diary](/blog/what-ai-discovery-changes-editorial-plan/). Both might help you plan your blog. Neither needs a second copy under SEO.

## Try it on somebody who hasn’t seen the plan

Hand them a phone, open the homepage and tell them they’ve booked their first clean for Thursday. Ask them to find out what they need to do before the cleaner arrives. Sit on your hands if you must. The moment you start pointing, you’re testing your directions.

Where did they look first? Which words did they expect to see? Could they answer the question when they found the article? Now ask them to find out whether the company works in their area and how to get a quote.

Use the workbook’s 24 checks to record what happened. Mark **Pass**, **Fix** or **Not applicable** and add a reason or an example. Leave anything you haven’t tried open. In particular, check these five things together.

1. **The plan.** Every page has a purpose, an address and a sensible next step. You’ve checked for overlaps and agreed what belongs elsewhere.
2. **The answers.** Somebody who knows the work has checked the service details, prices, exclusions and examples. Titles, summaries and bylines match what’s on the page.
3. **The routes.** The menu, category, articles and service connect. Your website team has checked old links, preferred addresses, indexing settings, the sitemap and any structured information supplied to search engines.
4. **The practical bits.** Try the links and forms on a phone and with a keyboard. Read the tables, check the image descriptions and open the downloads. With permission, send a test enquiry and have the recipient confirm it arrived.
5. **The follow-up.** Put a name and a date beside each repair. Record the figures you’re starting with and agree when you’ll look at them again.

There are [scalable copies of the category map](/media/content-hub/pillar-map.svg) and [the linking plan](/media/content-hub/link-plan.svg) if you’d like to use them in your working document.

## What would you like to be different afterwards?

For the choosing guide, you might look at which searches bring people in and how many suitable quote requests follow. Compare similar periods and keep a note of promotions, seasonal changes and the size of the sample. [Google’s advice on AI search](https://developers.google.com/search/docs/appearance/ai-features) is worth reading before anyone promises a particular arrangement will earn you a citation.

For our first-visit article, I’d ask the person who answers the phone whether new customers are still ringing on Wednesday to ask what to do. Keep a record of the questions alongside the number of first visits. If everyone’s still asking about the vacuum cleaner, we know exactly which paragraph to revisit.

And if our reader can put the vacuum cleaner away and sit down with a cup of tea, that particular article has done a very good evening’s work.`,
}, {
  "id": 94003,
  "slug": "what-can-you-afford-to-spend-on-an-order",
  "primaryService": "business-intelligence",
  "title": "How much can you afford to spend on ads per order?",
  description: "Calculate your ad spend per order, customer acquisition cost and break-even ROAS. Check how refunds, discounts and shipping change the answer with four calculators.",
  searchDescription: "Calculate ad spend per order, customer acquisition cost and break-even ROAS. Check how refunds, discounts and shipping change the answer with four calculators.",
  "keywords": [
    "ecommerce acquisition cost",
    "order contribution margin",
    "customer acquisition cost",
    "break-even ROAS"
  ],
  "authorName": "Kirk Musick, MS, MBA",
  "authorId": 1,
  "layer": "Demand",
  "format": "feature",
  "related": [
    "shopify",
    "shopping-ads",
    "business-intelligence"
  ],
  "dateGmt": "2026-11-02T15:13:34Z",
  modifiedGmt: '2027-01-01T14:44:20Z',
  markdown: `“Can we spend $25 on ads to sell a $100 kettle?”

Before I answer, I’d like to see the order where the customer got a refund and kept the kettle.

She’d paid $90 for the kettle after a $10 discount. A few days later it went on sale for $70. She called, the store matched the new price and $20 went back on her card. Nobody at the warehouse saw that kettle again.

If I give the store credit for every kettle on the refund list, I’ve just added $34 to inventory for a kettle that’s sitting in somebody else’s kitchen.

For this offer I’d set the **ad limit at $18 per first order**. Paying $25 would still leave $5 from each sale. The owner needs $12 to cover overhead and profit. Across 100 orders, that’s $700 we’d have to find somewhere else.

The store and the figures are fictional. I’ve used US dollars throughout and kept client figures out of the example. Follow along with the [fillable order worksheet](/downloads/order-acquisition-worksheet.pdf), [Excel calculator](/downloads/order-acquisition-calculator.xlsx) or [four offline calculators](/downloads/order-acquisition-tools.html). Have your costs handy? Enter them in step 4 and the break-even ROAS calculator in step 6 will use your numbers.

## 1. Pick the orders the next ad is supposed to win

![A tablet shows 100 first orders and 100 customers beside a packing slip for the yellow kettle.](/media/order-acquisition/01-first-orders.webp)

Pull up the orders behind last month’s sales. If a hotel bought 40 kettles for its rooms, leave that order on a separate line. It tells you very little about what you can afford to spend to get one new customer to buy one kettle.

Get someone from operations and someone who can read the settlement statements. Agree on the market, currency, time zone, channel and exact offer. Use a group old enough that customers have had time to send things back and the warehouse has had time to inspect them.

1. In Shopify, open Orders. Filter to the order dates, then [export the orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders). Keep a private, unchanged copy. Work with order IDs and a customer key. Leave names, addresses and payment details out of your working sheet.
2. Establish which people were buying for the first time. Check each customer’s earlier paid history, including any earlier store you migrated from. Use [New customers over time](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/customers-reports) as a cross-check. Someone who bought again on Friday can still have placed a first order on Monday.
3. Keep the item detail for costing. Make a second table with one row per order. Shopify can give you several rows for one basket. Sum item quantities on the item table. Count distinct order IDs on the order table. Don’t copy an order total onto every item and then add the column.
4. Separate tests, duplicates and unpaid checkouts. List cancellations, replacements and chargebacks separately until you know what actually happened. A replacement can cost you a second delivery without earning a second sale.
5. Count the first orders and distinct new customers independently. Write both totals on page 1. For this calculation, you want one qualifying first order for each new customer. Resolve ties, guest checkouts and merged accounts before assigning a cost per customer.

Our group contains 100 paid first orders from 100 people. Each order was for one kettle. A fully refunded order remains in the original count. We spent money to win that order and ship it. Removing the customer would change what we call acquisition cost without changing a cent of the invoice.

If you’re working with bundles, include the whole basket and all its costs. Split materially different offers before averaging. You can always combine the totals later.

## 2. Put each refund back against the sale

![The sale and refund for order 1042 share an ID even though the paperwork arrived on different days.](/media/order-acquisition/02-match-refunds.webp)

Open two records for order 1042. The December receipt shows a $100 kettle, a $10 discount and $4 shipping. The customer paid $94 before any applicable tax. In January the store refunded $90 of merchandise and kept the agreed shipping charge. For this example the revenue retained on that order is $4.

Leave the January refund where it belongs in the books. In your analysis, attach the $90 to December’s order ID. You’re answering a question about the orders acquired in December. [Shopify’s sales report definitions](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) explain why a reversal can appear on a different day from the original sale.

Here’s how to make the match without multiplying the refund.

- On a separate tab, record each reversal once. Give it its own reference, the original order ID, processing date, merchandise amount and any shipping or tax refunded.
- Sum the reversals by original order ID before joining them to the orders. If you have two refunds and three item lines on one order, joining the raw tables can give you six rows.
- Keep unmatched IDs visible. Pick one partial refund and one full refund and compare the amounts to their receipts. Check whether a chargeback replaced a refund you’ve already counted.

When you open the orders export, treat **Refunded Amount** as a place to start. It won’t tell you how many units the warehouse received. Open the order and read the refund details. Separate the item amount, shipping and tax. Follow the return record through to receiving. [Shopify allows a refund without a return](https://help.shopify.com/en/manual/fulfillment/managing-orders/refunding-orders), as in the price match above.

In this group, eight people sent a kettle back and received the full $90 merchandise price. Four other customers got the $20 price adjustment and kept the kettle. That gives us 12 refunds, eight units back and $800 to take out of merchandise sales. The $80 in price adjustments goes in the refund column in this example. If your export already includes it in discounts, leave it out of refunds.

| Sales record | All 100 orders | Average per original order |
|---|---:|---:|
| Product price before discounts | $10,000 | $100 |
| Discounts | −$1,000 | −$10 |
| Merchandise reversals | −$800 | −$8 |
| Shipping collected after shipping refunds | $400 | $4 |
| Revenue retained | $8,600 | $86 |

If your report already shows $8,200 in net merchandise sales for those orders, add the $400 in retained shipping once. Discounts and reversals are already in that $8,200. If your number comes out to $6,800, look for a second deduction of the $1,000 and $800.

Keep sales tax and duties collected for others outside this example. Have the person responsible for your books confirm how your own charges should be treated.

## 3. Ask the warehouse what came back

![A returned yellow enamel kettle beside its open carton, ready for inspection.](/media/order-acquisition/03-inspect-returns.webp)

Give the receiving clerk the eight return references. Ask them to mark each one as available to sell, awaiting inspection, written off or covered by a supplier credit. Get the receiving reference and date. A carrier scan saying “delivered” won’t tell you whether the lid was in the box.

Suppose the original landed cost was $34 per kettle. That puts $3,400 of product into the shipments. Five returned units are worth their full $34 cost. One can be sold as an open-box item and the store verifies a $30 recovery value. Two came back damaged and the supplier declined the credit. We assigned them no recovery value. That gives us $170 plus $30 back.

The product cost for these orders is now $3,200. We’ve already taken the refunds out of sales. Here we’re crediting the value of stock the business has again. Crediting the $100 retail price would give us the benefit of a sale we haven’t made.

| Cost | Evidence to use | Per order |
|---|---|---:|
| Product after recovery | Purchase invoices, inbound freight and receiving log | $32 |
| Outbound delivery | Carrier invoice including adjustments | $8 |
| Packing, picking and fulfillment | Warehouse bill and materials | $4 |
| Payment and transaction fees kept | Processor settlement and fee reversals | $3 |
| Return labels, inspection and handling | Return shipments and warehouse charges | $3 |
| Total | $5,000 divided by 100 | $50 |

Open [Shopify’s profit reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports) and check whether the variants had a cost recorded when they sold. Compare the number of costed items with the number shipped. If 96 of 100 are costed, pull the missing four invoices. A blank cost isn’t evidence of free stock.

Take order 1042 back to the payments report. The customer got the merchandise price back. Did the store get the processing fee back? With [Shopify Payments](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/refunds) the original card fee stays with the processor. If you use another provider, read the settlement before you fill in that row.

Match the tracking number to the freight bill. A carrier can remeasure the parcel and [adjust the label charge later](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/billing-and-taxes). For a Shopify shipping label, check the order timeline and the next bill. If the label was $7 and the adjustment was $1, put $8 in the sheet. Don’t add the dollar again when you import the final bill. Here customers paid $4 toward shipping and the final carrier bill averaged $8. We included the $4 in revenue, so we deduct the full $8.

There’s a trap in that $3 return cost. Say return freight, inspection and handling totaled $300. Divide by the eight parcels that came back and you get $37.50. That’s useful if you’re negotiating the cost of processing a return. For the bid decision, spread the $300 over all 100 orders we paid to acquire. Put $3 in the calculator. I’d want to see what the warehouse charged for those eight returns before taking $37.50 as the going rate.

If none of the $200 inventory recovery can be verified today, run the example at $34 product cost. That takes $2 off the per-order ad limit. Record who will resolve it. You can make a conservative decision while the receiving ticket is missing.

## 4. Set aside what the business needs to keep

![A calculator shows an $18 advertising limit beside the $100 kettle.](/media/order-acquisition/04-media-limit.webp)

Subtract $50 of order costs from $86 of retained revenue. The $36 left is the contribution before acquisition costs. That’s about 41.86% of retained revenue. Dividing by the $100 tag price would give you a different percentage.

For this offer the owner wants $12 per first order for overhead and profit. Ask where the $12 came from. One way to check it is to take the overhead these orders must support, add the intended profit and divide by a realistic number of orders. If the forecast assumes twice last year’s volume, run the calculation at last year’s volume as well.

That leaves $24 for acquiring each customer. We’ve committed $600 to creative and agency costs for this group. Spread over the 100 orders, that’s $6 each. Keep a note of how you allocated shared costs. Remove those same fees from the overhead calculation if they’re already here.

**$86 − $50 − $6 − $12 = $18 available for ads.**

![The spending calculation from $86 retained revenue through costs, acquisition expenses and the owner’s allowance to $18 for ads.](/media/order-economics/spending-bridge.svg)

<!-- margin -->

Try three changes separately. Replace $32 with $34 to test the pending returns. Set shipping income to zero to test free delivery. Increase the owner’s allowance to $15. The limits are $16, $14 and $15 respectively. Reset this step after each change.

In the Excel file, enter the averages in the teal cells on First order. Check rows 21 through 25 first. If your media ceiling comes out negative, record the deficit. Setting the available budget to zero stops you spending more. It doesn’t fix the offer.

## 5. Reconcile acquisition cost to actual spend

![One customer is connected to three parcels. Three shipments can still represent one new customer.](/media/order-acquisition/05-customer-cost.webp)

Open the ad invoices for the same activity. Use actual spend, including the cost of clicks that didn’t convert. The campaign budget is only a setting. If your ads reach returning customers too, document how you separated the acquisition spend. When the evidence won’t support a split, label the result as a blended estimate and keep it out of a channel-specific claim.

Suppose one buyer places a first order in the morning and two repeat orders that afternoon. Your dispatch list has three parcels. Your customer file has one new person. Only the first basket belongs in this exercise. Compare the store’s distinct customer keys to the orders you selected in step 1. Two platforms claiming a sale don’t give you a second customer.

| Check | At the $18 limit | At the proposed $25 |
|---|---:|---:|
| Media invoice for the group | $1,800 | $2,500 |
| Creative and agency costs | $600 | $600 |
| Total customer acquisition cost per new customer | $24 | $31 |
| Left after acquisition | $1,200 | $500 |
| Difference from $1,200 required | $0 | −$700 |

<!-- customers -->

Change total media spend to $2,500. The store keeps $500, or $5 a sale. That $700 gap is a shortfall against the owner’s goal. Calling it a $700 loss would make it sound as though the orders brought in less than they cost.

Now try 80 first orders, 80 customers and the original $1,800 spend. If the creative invoice stays at $600, the allocation in step 4 must change to $7.50. Your ad limit becomes $16.50, or $1,320 for the group. The $480 gap is easy to miss if you leave the old fee allocation in the sheet.

Restore the example in both steps. In Excel, the counts go in B5 and B6, and the **total** media invoice goes in B18. Check the last dollar of the difference against B31. If your [business intelligence team](/services/business-intelligence/) reconciles several systems, agree on the [reporting definitions](/blog/business-intelligence-basics/) before automating the calculation.

## 6. Calculate break-even ROAS and the return you need

![A $90 merchandise purchase on the phone sits beside the $86 retained average after refunds and shipping.](/media/order-acquisition/06-compare-roas.webp)

Ask the person managing the account to show you the conversion action and the value it receives. Follow the [GA4 purchase walkthrough](/blog/ga4-ecommerce-event-validation/) for the store event. Check the Ads action separately. The [measurement guides](/blog/category/business-intelligence/) cover the tracking checks if the records disagree. An integration can send the discounted merchandise total while your store report includes shipping, tax and later refunds.

In our example each checkout sends $90 of merchandise. Across the original 100 orders we ultimately retain $86 per order on average. The $86 isn’t what order 1042 paid. It’s the outcome across the entire group.

Return on ad spend, or ROAS, is the chosen purchase value divided by ad spend. Use the same purchase population and dates on both sides. Here we assume full credit for these 100 purchases solely to make the arithmetic visible.

| Value basis | At the $18 media limit | At $30 in media |
|---|---:|---:|
| Retained average of $86 | 4.78× | 2.87× |
| Discounted merchandise of $90 | 5.00× | 3.00× |
| List price of $100, if mistakenly sent | 5.56× | 3.33× |

The $30 in the last column comes from the $36 contribution less the $6 for creative and agency work. Spend all $30 and there’s nothing left for overhead or profit. I’d call that break-even before overhead. An ad buyer working to that target would have nothing left to put toward rent or payroll.

<!-- returns -->

A 4.78× target on a $90 value would imply about $18.83 per sale if achieved exactly. That’s roughly $83 beyond the allowance over 100 sales. Copying a sound calculation into the wrong column is enough to create the overrun.

Read [Google’s explanation of Target ROAS](https://support.google.com/google-ads/answer/6268637?hl=en) before translating a ratio into a bidding setting. Check whether you send [conversion adjustments](https://support.google.com/google-ads/answer/7686280) after refunds. If values already reflect those reductions, don’t reduce them again. A target is an average objective. It won’t enforce a per-order spending cap.

## 7. Price the promotion before it goes on the site

![A $5 discount tag and a delivery tag hang from the same parcel.](/media/order-acquisition/07-promotion.webp)

A week later the store owner asks about a $5 coupon. The carrier also wants another $2 because the promotional packaging pushes the parcel into a different rate. Put the actual packed box on the scales, measure it and ask for the rate to a ZIP code you regularly ship to.

Open Downside test in Excel or use the calculator below. Enter only the changes from your starting figures. Keep everything else fixed long enough to see what that one decision costs.

| Offer | Available for ads | Difference on 100 orders |
|---|---:|---:|
| Original | $18 | $0 |
| Another $5 off | $13 | −$500 |
| $4 more refunds and $1 more handling | $13 | −$500 |
| $5 off and $2 more delivery | $11 | −$700 |

<!-- offer -->

The last row leaves $11. Keep paying $18 for a buyer and the store keeps $5. At the proposed $25, it loses $2 per order before fixed overhead. That’s why I’d take the packed box to the meeting.

How many more orders would cover the difference? At $5 left per order, it would take 240 orders to match the original $1,200 contribution after acquisition. That assumes the cost per sale, fulfillment capacity and $6 allocation all stay constant. It also misses the owner’s $12 requirement on every order. It’s a useful question for a promotion forecast, and a poor reason to waive the requirement.

Before changing a campaign, [check which products the clicks actually sold](/blog/google-shopping-ad-management-2026/). Then [work back to a Google Shopping bid](/blog/google-shopping-item-bids/) using the purchase rate for that same offer. Check the live price through checkout with the [Shopify launch checklist](/blog/shopify-seo-launch-checklist/).

## 8. Decide who can approve the next dollar

![An order review pad shows sales and costs checked, with returns still open.](/media/order-acquisition/08-sign-off.webp)

Bring the worksheet to the budget meeting. The final page has a place to record each decision. For a fix, write down the missing evidence, the person responsible and when they’ll have it. If a line doesn’t apply, record why.

1. **Scope.** Which dates, currency, time zone, orders and customers are in the calculation?
2. **Order quality.** Did you remove tests and duplicates, and account for cancellations, unpaid orders and their costs?
3. **Revenue.** Did you count discounts and refunds once, exclude tax and duties and include only the shipping income you kept?
4. **Returns.** Have you matched refunds to the original purchases and allowed enough time for returns?
5. **Costs.** Can you find the product, packing, delivery, payment, return and chargeback costs on a bill or in a record?
6. **Recovery.** Which returned items can you sell again? Have you counted each recovery and loss just once?
7. **Acquisition.** Where did you allocate shared creative and agency fees?
8. **Denominators.** Did you count first orders and distinct new customers separately, using the store records?
9. **Allowance.** Is the amount left for the business enough to cover the overhead and profit you agreed on?
10. **Reconciliation.** Do the per-order figures multiply back to the totals?
11. **Downside.** Does the offer still work if delivery or returns cost more? When would you stop?
12. **Ownership.** Who checks the numbers each week and again after returns close?

For the kettle, my note to the ad manager would read like this.

> Keep the existing offer below $18 in media per paid first order. Use $16 while the inventory credit is unverified. Hold the $25 proposal. Before the coupon goes live, get a packed shipping quote and recalculate the limit.

Set a date to replace estimates with invoices and a second date after the return window. Save the old calculation beside the new one. Circle the first figure that changed and see what it did to the $18.

If somebody expects a second purchase to make up the difference, ask them to pull the last group of first-time buyers. Count how many came back, how long it took and how much those repeat orders left after costs. Include the customers who never ordered again. Until we have that answer, I’d price the ad on the kettle we shipped.`,
}
];
