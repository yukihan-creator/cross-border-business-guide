# How to compare WhatsApp costs and campaign results

[Downloads](README.md) · [Market study](../research/whatsapp-api/market-benchmark/index.md) · [Home](../README.md)

## Additional datasets

[Provider roles](providers.csv) are editorial categories. Profile paths start at the repository root. [Channel samples](customer-service-platforms.csv) record documented examples, with one proposed trial per platform. [October list prices](whatsapp-marketing-2026-10.csv) use USD per billable marketing delivery. Join to [January](whatsapp-marketing-2027-01.csv) by market and category before comparing prices.

## Reading the decision tables

- [Support plans and incident scope](support-evidence.csv) — Compare the clock, severity and requester role before using response targets. [Compare WhatsApp BSP support times](../research/whatsapp-api/support/index.md).
- [Five CRM connection paths](whatsapp-crm-integrations.csv) — Record types and direction matter. The last question is a test for the buyer. [Test WhatsApp CRM synchronization](../research/integrations/sync-tests/index.md).
- [Five AI workflows](ai-customer-service.csv) — Each row documents a specific stage. No measured performance is claimed. [Check AI handoffs after a correction](../research/ai/routing/index.md).
- [36 campaign cost scenarios](cost-scenarios.csv) — Round total spend divided by positive contribution per incremental buyer up to a whole buyer. [Calculate break-even buyers](../research/marketing/campaign-audit/index.md).

Run `node tools/check-scenarios.mjs` from the repository root to [check the January 2027 snapshot](../tools/check-scenarios.mjs). The check covers the 12 input markets, all three delivery volumes and the break-even calculation. It cannot confirm whether the rate card is still current.

## Which file answers your question?

| Question | Unit of analysis | File |
|---|---|---|
| What does the provider charge? | One fee for one product and billing unit | [BSP pricing](whatsapp-bsp-pricing.csv) |
| How many buyers must qualify? | One recipient market and 1,000 billable marketing deliveries | [January 2027 USD rates](whatsapp-marketing-2027-01.csv) |
| Can the product handle our workflow? | One acceptance test per provider and plan | [Buyer tests](whatsapp-buyer-tests.csv) |

## Reproduce a quote

Filter the pricing file by provider and route. Pick one billing period. Multiply each applicable price by its own unit count. Divide an annual total by 12 only to compare monthly equivalents. Record the actual payment due separately.

For two numbers on a €49 monthly license, the license subtotal is €98. For a fee of US$0.005 on 12,000 billable messages, the processing subtotal is US$60. These are alternative quotes in different currencies. Add the required inbox, seats and Meta fees to each before converting both totals at the same dated exchange rate.

A blank amount requires a quote. A zero covers only the named fee. Avoid double counting bundled seats, message fees or licenses.

## Reproduce the inquiry thresholds

For each market, multiply the USD rate by the billable delivery count. Divide the result by the target cost per qualified buyer and round up. Keep full precision until the last step.

For Malaysia, 1,000 × $0.0860 = $86. At $5 per buyer, 17 buyers cover only $85 and 18 cover $90. The minimum is 18. With $24 of campaign overhead the minimum becomes 22.

For actual results, count a buyer once per campaign within the agreed follow-up window. Keep opt-outs and automated responses out of the qualified count. When no buyer qualifies, report spend and zero buyers. Leave cost per buyer undefined.

## Check the date and scope

Use the recipient market and billing currency on the relevant rate card. The January file takes effect on January 1, 2027 in the WhatsApp Business Account time zone. It covers marketing list prices only. Check [Meta’s schedule](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/) and the provider invoice for exceptions.

The tables contain public prices, calculated thresholds and suggested trials. They contain no customer records or measured conversion benchmarks.
