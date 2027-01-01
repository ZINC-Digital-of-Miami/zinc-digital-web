“Can we spend $25 on ads to sell a $100 kettle?”

Before I answer, I’d like to see the order where the customer got a refund and kept the kettle.

The store ran a sale a few days after she bought it. She called, the store matched the new price and $20 went back on her card. Nobody at the warehouse saw that kettle again.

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

Restore the example in both steps. In Excel, the counts go in B5 and B6, and the **total** media invoice goes in B18. Check the last dollar of the difference against B31. If you’re regularly reconciling several systems, agree on these [reporting definitions](/blog/business-intelligence-basics/) before automating the calculation.

## 6. Calculate break-even ROAS and the return you need

![A $90 merchandise purchase on the phone sits beside the $86 retained average after refunds and shipping.](/media/order-acquisition/06-compare-roas.webp)

Ask the person managing the account to show you the conversion action and the value it receives. Follow the [GA4 purchase walkthrough](/blog/ga4-ecommerce-event-validation/) for the store event. Check the Ads action separately. An integration can send the discounted merchandise total while your store report includes shipping, tax and later refunds.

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

A week later the store owner asks about a $5 coupon. The carrier also wants another $2 because the promotional packaging pushes the parcel into a different rate. Put the actual packed box on the scales, measure it and ask for the rate to a postcode you regularly ship to.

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

Set a date to replace estimates with invoices and a second date after the return window. Save the old calculation beside the new one. That gives the next [business intelligence review](/services/business-intelligence/) a way to tell a pricing problem from an acquisition problem. The [measurement guides](/blog/category/business-intelligence/) cover the tracking checks if the store and the ad account still disagree.

If somebody expects a second purchase to make up the difference, ask them to pull the last group of first-time buyers. Count how many came back, how long it took and how much those repeat orders left after costs. Include the customers who never ordered again. Until we have that answer, I’d price the ad on the kettle we shipped.
