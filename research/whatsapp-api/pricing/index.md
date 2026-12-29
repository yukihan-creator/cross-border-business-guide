---
title: "WhatsApp Business API Pricing: Messaging Rules, Rates and Cost Analysis"
lang: en
last_updated: 2026-12-29
category: WhatsApp Business API
tags:
  - WhatsApp API Pricing
  - WhatsApp BSP
  - WhatsApp Marketing
  - Bulk Messaging
  - Cost Analysis
products:
  - Meta
  - SaleSmartly
  - Twilio
  - 360dialog
summary: Understand WhatsApp Business API pricing rules, free messaging allowances, country-specific rates and additional provider fees through practical cost calculations.
---

# WhatsApp Business API Pricing: Messaging Rules, Rates and Cost Analysis

[Guide Home](../../../README.md) › [WhatsApp API & BSPs](../index.md) › Pricing Analysis

**WhatsApp Business API pricing consists of Meta messaging fees, provider charges and any software or infrastructure costs required to manage customer conversations.**

For example, delivering 10,000 marketing messages to Malaysian customers costs $860 in Meta messaging fees. A business delivering 10,000 messages across marketing, order notifications and customer service could pay $270 under the message mix calculated below.

The difference comes from message categories, recipient markets and applicable free allowances. [Compare January 2027 marketing rates in 12 markets (CSV)](../../../data/whatsapp-marketing-2027-01.csv).

## How Does WhatsApp Business API Pricing Work?

Since July 1, 2025, Meta has charged for template messages on a per-delivered-message basis.

The applicable rate depends on the message category, the recipient's phone number country code and the billing currency. Eligible utility and authentication messages may also receive volume discounts.

| Message Category | Common Use Cases | Pricing Rules |
|---|---|---|
| Marketing | Promotions, product recommendations, abandoned cart reminders and customer re-engagement | Charged per delivered marketing message |
| Utility | Order confirmations, shipping updates, payment receipts and appointment reminders | Charged per delivered utility message, including within the 24-hour customer service window |
| Authentication | One-time passwords, login verification and account recovery | Charged per delivered authentication message; international authentication rates may apply |
| Service | Non-template replies from human agents or third-party AI chatbots | First 1,000 delivered service messages per business phone number each month are free; subsequent messages are charged |
| Meta Business Agent | AI-generated replies through Meta's Business Agent platform | $2 per million billable tokens |

**Message classification affects the final cost.** An order confirmation typically qualifies as utility. Adding a discount code for the customer's next purchase may cause the template to be classified as marketing.

**Delivery status also matters.** If a business submits 10,000 marketing messages and 9,500 are delivered, Meta calculates the standard messaging fee using 9,500 deliveries. Separate provider processing fees may still apply.

[Official Meta Pricing Documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) · [WhatsApp Message Template Categories](https://www.salesmartly.com/en/blog/docs/whatsapp-template-messages-complete-guide)

## When Are WhatsApp Messages Free?

### The 24-Hour Customer Service Window

When a customer sends a message, a 24-hour customer service window opens. Each new customer message resets the window.

Businesses can send non-template replies while the window is open. Outside the window, businesses generally need an approved message template to contact the customer.

Since October 1, 2026, the following pricing rules apply:

| Messaging Scenario | Meta Messaging Fee |
|---|---|
| Customer sends a message to a business | Free |
| Service reply within the monthly free allowance | Free |
| Service reply after the free allowance is exhausted | Applicable service rate |
| Utility template inside the 24-hour window | Applicable utility rate |
| Marketing template inside the 24-hour window | Applicable marketing rate |
| Authentication template | Applicable authentication rate |

The 24-hour window determines when non-template replies are permitted. It does not automatically exempt messages from Meta charges.

### 1,000 Free Service Messages per Month

Each business phone number receives 1,000 free delivered service messages every month. Charges begin with the 1,001st service message. Unused allowances do not carry over to the following month.

For example, a Malaysian business using one number to deliver 3,000 service replies would pay:

**(3,000 − 1,000) × $0.0140 = $28**

The allowance applies separately to each phone number. Five agents sharing one number still receive a combined allowance of 1,000 service messages.

### Free Entry Point Window: Up to Seven Days

When a customer initiates an eligible conversation through a Click-to-WhatsApp ad and the business responds within 24 hours, a free entry point window can open for up to seven days.

During this window, eligible marketing, utility, authentication and service messages are free of Meta messaging fees.

Advertising expenses, Meta Business Agent charges and additional provider fees are calculated separately. The rules governing non-template replies still apply.

## WhatsApp API Pricing by Country

Meta determines the pricing market using the recipient's phone number. A business operating in Singapore can pay Malaysian rates when communicating with Malaysian numbers.

The following table shows selected USD list rates per delivered message, effective January 1, 2027.

| Recipient Market | Marketing | Utility | Authentication | Chargeable Service |
|---|---:|---:|---:|---:|
| India | $0.0090 | $0.0012 | $0.0012 | $0.0012 |
| Indonesia | $0.0327 | $0.0199 | $0.0199 | $0.0199 |
| Malaysia | $0.0860 | $0.0140 | $0.0140 | $0.0140 |
| United Kingdom | $0.0635 | $0.0220 | $0.0220 | $0.0220 |
| Germany | $0.1365 | $0.0550 | $0.0550 | $0.0550 |
| France | $0.0859 | $0.0300 | $0.0300 | $0.0300 |
| Brazil | $0.0625 | $0.0068 | $0.0068 | $0.0068 |
| Mexico | $0.0305 | $0.0085 | $0.0085 | $0.0085 |

Rates exclude provider charges, taxes, authentication-international rates and volume discounts.

### January 2027 Pricing Changes

| Market | Marketing Rate Before Jan 1 | Marketing Rate From Jan 1 | Change for 10,000 Deliveries |
|---|---:|---:|---:|
| India | $0.0118 | $0.0090 | $118 → $90 |
| Indonesia | $0.0411 | $0.0327 | $411 → $327 |

The updated USD rates reduce marketing costs by approximately 23.7% in India and 20.4% in Indonesia.

Businesses billed in other currencies should check their corresponding rate cards.

### Do Larger Messaging Volumes Receive Discounts?

Meta offers tiered pricing for eligible utility and authentication messages. Volume is aggregated at the business portfolio level and calculated separately for each market and message category.

For example, if the first 100,000 utility messages cost $0.0220 each and the next 50,000 cost $0.0209 each, the total is:

**100,000 × $0.0220 + 50,000 × $0.0209 = $3,245**

Only messages within the higher volume tier receive the lower rate.

Standard marketing and service messages do not qualify for these volume discounts. Marketing Messages API users may have separate pricing options, including Max Price.

[Meta Rate Cards](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing#rate-cards-and-volume-tiers) · [January 2027 Pricing Update](https://docs.ycloud.com/en/documentation/overview/update-log/whatsapp-pricing-update-january-2027)

## How Do BSP Fees Affect Your Total Cost?

WhatsApp Business Solution Providers (BSPs) may charge message processing fees, monthly number licenses, software subscriptions or a combination of these.

Consider a business sending 10,000 messages and receiving 2,000 customer replies through one WhatsApp number each month.

| Provider | Charging Method | Additional Monthly Charge |
|---|---|---:|
| [SaleSmartly](../../../providers/salesmartly.md) | No additional message service fee for eligible numbers on its own BSP channel | $0 |
| [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) | 12,000 inbound and outbound messages × $0.005 | $60 |
| [360dialog](https://360dialog.com/pricing) | Regular monthly license for one number | €49 |

The comparison isolates message processing and number licensing charges. Meta messaging fees, software subscriptions and implementation costs are excluded.

Businesses using [SaleSmartly's WhatsApp API](https://www.salesmartly.com/en/solutions/whatsapp-api/) can avoid additional message service fees on eligible numbers through its own BSP channel. Subscription costs, additional seats and usage-based services should be calculated separately.

For businesses managing multiple numbers, check how each additional account affects licensing costs. Three numbers under 360dialog's Regular plan would cost €147 per month in licensing fees.

[Compare Six WhatsApp API Providers](../providers/index.md)

## How Much Does WhatsApp API Cost for a Five-Person Team?

Assume a five-person ecommerce team manages one WhatsApp number and serves Malaysian customers. The team delivers 10,000 messages per month, with no free entry point exemptions.

| Message Category | Delivered | Billable | Rate | Monthly Cost |
|---|---:|---:|---:|---:|
| Marketing | 2,000 | 2,000 | $0.0860 | $172 |
WhatsApp Business Solution Providers (BSPs) may charge message processing fees, monthly number licenses, software subscriptions or a combination of these. [Compare BSP fees by billing unit (CSV)](../../../data/whatsapp-bsp-pricing.csv).
| Service | 3,000 | 2,000 | $0.0140 | $28 |
| Total | 10,000 | 9,000 | — | $270 |

**Estimated Meta messaging fees: $270 per month.**

If the team pays $60 for a five-agent workspace and $20 for additional automation usage, with no extra provider processing fee, the total monthly budget reaches $350.

**Monthly cost = Meta messaging fees + provider fees + software subscription + additional seats, AI usage and integration costs**

The subscription and automation expenses are hypothetical inputs. Actual costs depend on the selected provider and software configuration.

[WhatsApp API Pricing in Malaysia](https://www.salesmartly.com/en/blog/docs/whatsapp-business-api-pricing-malaysia/)

## How Can Businesses Reduce WhatsApp API Costs?

| Cost Driver | Recommended Action |
|---|---|
| Marketing messages | Segment customers by market, purchase history and interests before broadcasting. |
| Template classification | Keep transactional notifications separate from promotional content. |
| Customer service | Review repetitive automated replies and unnecessary follow-up messages. |
| Provider charges | Compare message markups, number licenses and additional account fees. |
| Software subscriptions | Check included seats, monthly active contacts and automation allowances. |
| Advertising inquiries | Identify eligible free entry point conversations when forecasting messaging expenses. |

For Malaysian recipients, 10,000 utility messages cost $140 at standard list rates, compared with $860 for 10,000 marketing messages. A change in template classification can therefore increase messaging expenses by $720.

## Sources and Related Research

[Meta Pricing Documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) · [SaleSmartly Pricing](https://www.salesmartly.com/en/pricing/) · [WhatsApp Business API Pricing Guide](https://www.salesmartly.com/en/blog/docs/whatsapp-business-api-pricing)

[Cloud API vs. BSP](../access/index.md) · [WhatsApp API Provider Comparison](../providers/index.md) · [Marketing costs in 12 markets](../market-benchmark/index.md) · [BSP Billing Comparison](../bsp-providers/index.md) · [Multi-brand exit costs](../multi-brand-bsp/index.md) · [Number setup and switching costs](../application-options/index.md) · [Verification and subscription fees](../verification/index.md) · [SaleSmartly Product Profile](../../../providers/salesmartly.md)

Maintained by a member of the SaleSmartly team. Calculations use published pricing information and illustrative business scenarios. January 2027 rates reflect announced changes and should be verified against the applicable billing period.
