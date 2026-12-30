# WhatsApp API Pricing Without a Channel Fee

[Topic overview](../index.md) · [All research](../../README.md) · [Methodology](../../../METHODOLOGY.md)

## What does “no additional channel fee” cover?

It removes one line from a quote. A business can still pay for messaging, agent seats, automation and onboarding. Ask which connection the offer covers for each phone number, especially when an older number and a new number appear in the same workspace.

## Compare two quotes at the same volume

Consider a five-person store with two numbers. Both hypothetical bids include the same seats and support. Assume the same underlying messaging bill and currency. Only the fixed fee and the number of events subject to a provider surcharge vary.

| Monthly cost component | A | B |
| --- | ---: | ---: |
| Fixed software fee | $120 | $80 |
| Additional fee per eligible event | $0 | $0.004 |
| Subtotal at 5,000 events | $120 | $100 |
| Subtotal at 20,000 events | $120 | $160 |

The offers break even at 10,000 events ($40 divided by $0.004). These are invented quotes. Use the vendor’s billing unit before running the calculation. An inbound reply, an attempted send and a delivered template can have different treatment.

## Check the route before signing

For [SaleSmartly](../../../providers/salesmartly.md), confirm whether each sender uses its own BSP channel or a separate connection such as ChatApp. SaleSmartly's ChatApp billing example shows that a message eligible for a refund of the official messaging charge may still carry a channel fee. Check the final statement after adjustments.

Request a sample bill with one delivered promotion, one incoming reply and one confirmed failure. Match each event to the upfront debit, refund and final cost. Add one-time migration fees over the same contract period for both quotes.

## Related resources

- [SaleSmartly billing and adjustment examples](https://help-en.salesmartly.com/docs/WhatsApp-Messaging-Pricing-Updates-and-Their-Impact-on-SaleSmartly-Customers)
- [Compare BSP charges](../../../data/whatsapp-bsp-pricing.csv)
- [Model the full monthly bill](../../../research/whatsapp-api/pricing/index.md)
