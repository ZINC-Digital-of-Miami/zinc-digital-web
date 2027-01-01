import type { AddedArticle } from './article-additions.ts';

export const articleFeatures: AddedArticle[] = [{
  id: 94007,
  format: 'feature',
  slug: 'google-shopping-item-bids',
  primaryService: 'shopping-ads',
  title: 'How to cut Google Shopping costs one product at a time',
  description: 'Find costly products, set individual Google Shopping bids and check the return on extra spend. Follow a daily audit with three calculators and a fillable worksheet.',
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
  description: 'Follow one service visit from request to completion. Map who can change it, test a locked gate and use a worksheet to decide what your first app needs.',
  keywords: ['business app planning', 'workflow design', 'field service app', 'acceptance testing'],
  authorName: 'Kirk Musick, MS, MBA',
  authorId: 1,
  layer: 'Build',
  related: ['apps', 'business-intelligence'],
  dateGmt: '2026-12-13T01:24:31Z',
  markdown: `The technician taps **Complete**. The visit disappears from the schedule. The customer calls the next morning to ask when somebody is coming.

The gate was locked.

If the software gives the technician one way to get that visit off the screen, I can tell you which button is going to get used. That’s where I’d start scoping the app.

## Pick a piece of work you can follow

On a field service app our team built, technicians needed their assignments and the service history for the equipment in front of them. Supervisors needed to see what still required attention. Both worked from the same visit. That distinction matters more in an early design meeting than the number of screens anybody wants.

For this exercise, use a fictional maintenance call. Bring a blank work order, the schedule your dispatcher uses and the person who took the last call about an unfinished job. Leave customer information off the copies.

Ask that person to finish this sentence. “I know a visit is over when…”

If the dispatcher says “the technician leaves” and the office says “we have a record of the work we can bill for,” you’ve just found a requirement. Somebody has to distinguish an attempted visit from a completed one.

## Write down what changes hands

Start where a customer asks for service. If the request comes through your site, use the [service page checklist](/blog/service-page-content-checklist/) to check what the customer was promised and which details the form already collected. Give the request an ID and carry it through the job.

Here is the entire first release I’d put in front of this crew.

| Person | What they do | What the next person sees |
| --- | --- | --- |
| Dispatcher | Log the site, requested work and time window | One requested visit in the queue |
| Dispatcher | Assign that visit to a technician | The technician sees the address, work and relevant history |
| Technician | Record the work and mark it complete | The office sees who did the work and when |
| Technician denied access | Choose “Return to dispatch” and give a reason | The same visit is back in the queue with the reason attached |

Give dispatch the authority to reassign a visit. Allow a technician to update the visit assigned to them. Let the office read the completion record. Now ask who can change it after the customer has been billed. If the answer is “only the supervisor,” write down how a correction preserves the original entry and who made it.

The [GOV.UK guide to writing user stories](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories) is useful here. It pairs the person’s need with conditions you can check. “Manage visits” leaves a developer guessing. “When I send a visit back, dispatch can see why and give it a new time” gives both of you something you can demonstrate.

## Run the locked-gate test

[Download the service visit worksheet (CSV)](/downloads/service-visit-workflow.csv) and open it in Excel or Google Sheets. The example rows describe the visit above. Copy the blank rows into a fresh sheet along with the headings, then use the language on your own work orders. Leave the observed result blank until somebody tries the task.

Use a fictional address and four test accounts. You need a dispatcher, two technicians and someone in the office. Have dispatch assign visit **V-101** to the first technician. Hand that person the phone and tell them the gate is locked. Resist the urge to point at a button. The [GOV.UK guide to moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) explains how to give someone a realistic task without walking them through the answer.

Ask dispatch to find **V-101** and explain the delay without calling the technician. You should see one open visit with the failed attempt in its history. Have the office look it up, too. Is anything ready to bill? There shouldn’t be.

Have dispatch book another time on **V-101**. This time the gate is open. Record the work, tap **Complete** twice and refresh the office screen. There should be one completed visit ready for billing, with the original attempt still on the record.

Now try the part that tends to get missed in a demo. Assign **V-102** to the first technician and leave it open on the phone. Have dispatch give the job to the second technician. Try saving a change from the first phone. The app should refuse the edit. Check the second technician’s account to make sure the assignment is there and the old edit never got through.

## Decide what can wait

I’d leave route optimization, automated invoices and a management dashboard out of this release. The office can use the completion record in its existing billing process. If it actually needs a signed work order to do that, collecting the signature belongs in the first release. A missing signature stops the job.

The [app](/services/apps/) has to put an unfinished visit back in somebody’s hands. Once that works, you can ask how often visits come back and what causes the delay. That’s the point to use the [business intelligence guide](/blog/business-intelligence-basics/) to agree on what counts as a repeat visit.

For your own [app plan](/blog/category/apps/), take the last job that went sideways and ask the team to show you what happened to it. If you have to open a group text to find out who owns it now, you know where the first release is still short.`,
}, {
  "id": 94004,
  "slug": "what-ai-discovery-changes-editorial-plan",
  "primaryService": "ai-search-optimization",
  "title": "What AI discovery changes about your editorial plan",
  "description": "AI discovery changes what an editorial calendar must account for. Plan evidence, maintenance and measurement without confusing visibility with business results.",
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
  modifiedGmt: '2026-12-12T14:10:00Z',
  markdown: `The kitchen designer has made you a lovely little drawing. There’s a place for the coffee machine, a drawer for the baking trays and, rather miraculously, somewhere for all the lids.

There’s just one thing you’d quite like to know before you agree to anything. How long will you be without a sink?

Imagine you’ve been asked to look after the blog for this kitchen showroom. You’ve a free Tuesday in the diary and a piece on kitchen trends pencilled in. Then you discover that the showroom’s installation page says the team will ‘take care of everything’.

I think we’ve found a better use for Tuesday.

## What can an AI search report tell us?

Someone might read about the showroom in a search answer long before they set foot in it. I’d like to know which of our pages helped form that answer and, if at all possible, whether we’ve left the poor soul any the wiser about the sink.

[Google’s announcement about generative AI reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) gives us a starting point. In Search Console, open the [generative AI performance report for Search](https://support.google.com/webmasters/answer/16984139) and look under Pages for the installation guide. Check the dates and the country you’re interested in. Google documents impressions, clicks and click-through rate for supported features, including AI Overviews and AI Mode.

An impression tells us a link was shown. A click tells us somebody followed it. If those impressions also appear in your overall Search figures, adding the two totals together would give the showroom a rather splendid imaginary audience.

[Microsoft’s AI Performance report](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) can show which pages have been cited. A citation won’t tell you where you ranked in the answer or whether anybody made an appointment. And none of these figures will tell you what the fitter actually does on Tuesday morning. For that, I’m afraid we shall have to ask the fitter.

## Have a look at the page you already have

Our showroom is fictional. Take a real service page of your own and the next article you’re proposing to write. Read them as someone trying to organise their week.

What happens first? Which bits will the company take care of? Is there anything you need to arrange yourself? Put a small mark beside the point where you’d have to pick up the phone.

We’ve built separate pages for services a single business provides. It’s surprisingly easy to explain each job beautifully and leave a gap where one finishes and the next begins. A customer who needs both has every reason to be interested in that gap.

For the showroom, I’d ask the person who books the trades to talk me through the day the old kitchen comes out. Who disconnects the water? Who books the plumber? What might delay reconnection? What can the customer arrange before the work begins?

You can see why I’m reluctant to promise the reader a precise number of days. The answer may depend on the worktop they’ve chosen, the plumbing work involved or an appointment somebody else needs to make.

## Turn that conversation into an assignment

Here’s what I’d put in the diary.

> Check the installation page with the project manager. Help a family work out when they’ll lose the use of the sink, who will reconnect it and which parts of the timetable the showroom can confirm before work starts. Check the wording against the current installation agreement. Revisit it if the booking arrangements change.

That’s quite a different piece of work from ‘Write something about kitchen installation’. There’s a person to speak to, something to read and a point at which we’ll know we’re finished.

Our [guide to writing a content brief](/blog/content-briefs-search-intent-internal-links/) will help you put the details together. One little favour for the writer, though. Pop the project manager’s name and the date they’re free to talk in the brief. ‘Speak to the team’ can take up a remarkably large part of a week.

| What you discover | Where I’d put the answer | Who can check it |
| --- | --- | --- |
| The installation page still describes an old arrangement | Correct the page and any guides that repeat it | The person who books the work |
| The service is clear, but families need help planning meals and washing up | Write a practical guide and link it from the installation page | Someone who helps customers prepare |
| The timetable depends on a supplier’s visit | Explain the dependency and how to confirm the date | The person who coordinates the supplier |

The [blog organisation guide](/blog/build-a-content-hub-people-can-use/) shows how to keep the practical article and the service page within easy reach of each other. A reader who finds the article first ought to be able to get to the booking details without a tour of the entire website.

![An editorial assignment connects the reader’s decision with the person checking the facts, the pages to maintain and the results to review.](/media/blog-review/ai-editorial-commissioning-loop.svg)

## What if you can’t find the report?

Check with the person who looks after Search Console. Google says a property with very few impressions in these features may have no report to show you. There’s also a [setting for participation in Google’s generative search features](https://support.google.com/webmasters/answer/16908024?hl=en). Ask what the business has chosen before drawing conclusions from an empty screen.

Other services have their own arrangements. [OpenAI’s crawler guidance](https://developers.openai.com/api/docs/bots) explains the distinction between OAI-SearchBot, used for search, and GPTBot, used in connection with training. Leave those choices with the person authorised to make them. We’re reviewing the editorial diary.

## What deserves the next free Tuesday?

Open the [editorial decision register](/downloads/ai-editorial-decision-register.csv) in your spreadsheet programme. Keep the showroom example for reference and copy the blank row for your own page. Fill in the reader’s question, the person who can check the answer and the date you’ll look again.

When that date comes round, keep three things separate.

- **Where the page appeared.** Record the report, dates and URL. If you’re checking an AI answer yourself, save the exact question, service, time, answer and links. Read the wording against your approved facts.
- **Who came through to the site.** Check the available clicks, landing pages and referrals. Leave a visit unattributed if you can’t establish where it came from.
- **What people asked the business.** Did a prospective customer mention the guide when arranging an appointment? What did they still need to know? Ask whoever answered the enquiry.

If the guide is being cited with an old timetable, follow the link. You might find an out-of-date paragraph on a page you’d quite forgotten about. If the correct page is getting visits but the same question keeps coming in, try reading the answer aloud to somebody who hasn’t seen it before.

There’s a [walkthrough for checking AI answers](/blog/ai-search-content-strategy/) and more in our [AI search articles](/blog/category/ai-search-optimization/). If you’d like us to [look at your search visibility](/services/ai-search-optimization/), bring the question and the pages you’ve checked.

And do ring the showroom with one last question. ‘If the sink’s coming out on Tuesday, when can I fill the kettle again?’ If the answer is already on the page, you can have your piece on kitchen trends back.`,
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
  "title": "What can you afford to spend on an order?",
  "description": "Calculate an order’s media spending limit after discounts, returns, delivery and fees. Includes a worked example, Excel calculator and fillable checklist.",
  "keywords": [
    "ecommerce acquisition cost",
    "order contribution margin",
    "customer acquisition cost",
    "break-even ROAS"
  ],
  "authorName": "Jaymie Wilhoit",
  "authorId": 2,
  "layer": "Demand",
  "format": "feature",
  "related": [
    "shopify",
    "shopping-ads",
    "business-intelligence"
  ],
  "dateGmt": "2026-11-02T15:13:34Z",
  modifiedGmt: '2027-01-01T06:48:58Z',
  markdown: `You sold a $100 item. Can you spend $25 on ads to get another order just like it?

I’d love to say yes. In the little store we’re about to run together, $25 is seven dollars too much. And we haven’t done anything particularly wild. We gave the customer a discount, shipped a box and had a few returns.

Let’s find your number while there’s still time to change the offer.

## Pull a group of first orders

Open the [order calculator in Excel](/downloads/order-acquisition-calculator.xlsx). You can try the example first, then replace the inputs with your own figures. The [fillable worksheet and checklist](/downloads/order-acquisition-worksheet.pdf) gives you a place to record where each number came from and who checked it. You can print it, too.

Choose first orders from new customers over a period old enough for the usual returns and refunds to have come through. Keep one row per order with its order ID and a separate customer identifier. Use a consistent currency and time zone. Ask your bookkeeper for the product costs, carrier bills, packing expenses, fees and return costs for those orders.

Keep test orders and duplicates out. Decide together how to treat unpaid orders, cancellations, replacements, exchanges and chargebacks. A canceled order can still leave a processing fee on the bill.

We’ll use **100 paid first orders from 100 different new customers**. I made up these US dollar amounts for the exercise. ZINC and client financials stay private. A fully refunded order remains in the original 100, and the refund comes out of revenue. Dropping it would make our next promotion look much more affordable than it is.

## What happened to the $100?

Take the totals for those 100 orders and divide each by 100. That way the handful of orders that came back have their fair share in the average.

| Money in and out | Average per first order |
| --- | ---: |
| Product price before discounts | $100 |
| Discount | −$10 |
| Product refunds and other sales reversals | −$8 |
| Shipping collected after shipping refunds | $4 |
| **Revenue we keep** | **$86** |

That gives us $8,600 for the group. We’ve excluded sales tax and duties collected for others. [Shopify’s sales report definitions](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) explain what’s in net sales and total sales. If your starting figure already reflects the refund, please don’t give it another $8 on the way out.

Match later refunds to the original order IDs. Otherwise, a busy return week in January can make a lovely December promotion look better than it was.

Now check what you paid to get those orders to customers and handle the ones that came back.

| Bill | Average per first order |
| --- | ---: |
| Product cost after verified recovery on returned stock | $32 |
| Delivery paid by the store | $8 |
| Packaging, picking and fulfillment | $4 |
| Payment and transaction fees the providers kept | $3 |
| Return labels, inspection and handling | $3 |
| **Order costs** | **$50** |

The customer paid us $4 for shipping and the carrier charged us $8. Both amounts belong in the calculation. Offering free shipping would remove the first one. The carrier is unlikely to share our enthusiasm.

[Shopify’s profit reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports) depend on having a cost recorded when the item sold. Check for missing costs. Only credit returned inventory you can actually sell again, and make sure a write-off or chargeback loss hasn’t already come out of revenue. Include any separate fees once.

## Here’s where the ad budget comes from

Our $86 of revenue less $50 of order costs leaves **$36**. That’s the contribution before we pay to acquire the customer. We still have bills.

For this example we’d like to keep $12 per first order for overhead and profit. That leaves $24 for the cost of winning the new customer. We’ve already committed $6 of that to campaign creative and agency fees.

**$86 − $50 − $6 − $12 = $18 available for ads.**

![From $86 in retained revenue, subtract $50 in order costs, $6 for other acquisition costs and $12 for the business to leave $18 for media.](/media/order-economics/spending-bridge.svg)

If we spend the $25 we were considering, we’ll have $5 left for the business instead of $12. Multiply that $7 gap by 100 orders and you’re $700 short of the amount you meant to keep.

Choose your own allowance with the person responsible for the finances. Allocate shared creative and agency fees once, and write down how you divided them among campaigns. Keep anything you’ve already counted out of the overhead allowance.

If there’s nothing left for ads, take another look at the offer, the basket or delivery costs before raising the budget.

## Check the customer count

A returning shopper who buys three times is still one person. That matters when you work out customer acquisition cost, usually shortened to CAC.

In our example there are 100 first orders and 100 new customers. Here’s how the whole group adds up if we spend right up to the limit.

| What you want to know | Calculation | Answer |
| --- | --- | ---: |
| Ad spend per first order | $1,800 divided by 100 first orders | $18 |
| Other acquisition costs per new customer | $600 divided by 100 customers | $6 |
| Total acquisition cost per new customer | $2,400 divided by 100 customers | $24 |
| Money left for overhead and profit | $8,600 less $5,000, $1,800 and $600 | $1,200 |

Check $1,200 against the $12 you wanted to keep on each of 100 orders. If your own totals don’t match, go back to the export before changing a campaign.

Use the store’s order and customer records for the counts. Two ad platforms can both take credit for one sale. If you can’t reliably split spending between new and returning customers, label your result as a storewide average. It won’t tell you which channel brought in each new customer or how many sales would have happened anyway.

## Why two perfectly good reports can disagree

Return on ad spend, or ROAS, divides the purchase value you’re measuring by what you spent on ads. On our retained revenue basis, $86 divided by $18 is about **4.78 times**, or **478%**.

If your account received the original $100 as purchase value, that same $18 would show about 5.56 times. Same order. Same advertising bill. Which number did the store send?

Use the [purchase event walkthrough](/blog/ga4-ecommerce-event-validation/) to follow a test order and compare the recorded value with the receipt. Check how shipping, tax, discounts and later refunds are treated. [Google’s Target ROAS guidance](https://support.google.com/google-ads/answer/6268637?hl=en) explains how that value affects bidding. I wouldn’t copy our 478% into a campaign without matching the numbers first.

Could you go lower? Give up the entire $12 allowance and the media limit becomes $30. That’s about **2.87 times** on $86. You’ve covered the $50 order cost and $6 in other acquisition expenses. There’s now nothing left from that order toward rent, salaries or profit.

## Try the promotion before you pay for it

Open the downside example in the [calculator](/downloads/order-acquisition-calculator.xlsx). Leave the other inputs alone and try these changes one at a time.

| What you change | New limit for ads |
| --- | ---: |
| Keep the original basket | $18 |
| Give another $5 off | $13 |
| Add $4 in refunds and $1 in return handling | $13 |
| Give another $5 off and pay $2 more for delivery | $11 |

Now try the basket you expect people to buy. Maybe your bundle changes the product mix or pushes the box into a different shipping rate. If you’re launching a [Shopping campaign](/services/shopping-ads/), use the [Shopify launch checks](/blog/shopify-seo-launch-checklist/) to confirm that the price, product and checkout agree with the offer you just worked through.

Once you know how much you can spend on an order, [work backward to an affordable Google Shopping bid](/blog/google-shopping-item-bids/). You’ll need the clicks and purchases for the same products.

## A twelve-point check before you raise the budget

Bring the [worksheet](/downloads/order-acquisition-worksheet.pdf) to the meeting. Mark each line as you work through it. If something needs fixing, write down who’ll come back with the answer.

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

Start below the limit. If a new offer has you estimating a few numbers, mark them on the sheet and choose a date to swap them for the actual bills and refunds.

If you’re happy to lose money on a first order because customers come back, bring the repeat orders, their costs and the time it took to earn the money back. Agree on the cash you’re willing to risk and how long you’ll wait.

Otherwise, give your ad manager the number that works on the first box you ship. In our little store, I’d bring the $18 limit and the proposed $25 spend to the same meeting. We’ve got seven dollars to find before we order more boxes.`,
}
];
