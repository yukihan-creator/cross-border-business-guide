# Comparing qualified WhatsApp inquiries across industries

[Marketing research](../index.md) · [Fictional events](../../../examples/inquiry-events.json) · [Reproduce the results](../../../tools/research-check.mjs) · [Expected JSON](../../../examples/research.expected.json)

**Looking for actual business results?** [Review six named companies](../../field-reports/industry-outcomes/index.md) or [download the source table](../../../data/industry-outcomes.csv). The exercise on this page uses fictional events to teach the formulas.

## Which campaign produced more sales opportunities?

In this seven-day teaching example, wholesale gets the most replies and travel generates the most qualified inquiries. All 18 recipients are fictional. The tiny sample illustrates denominator choices and provides no industry benchmark.

| Sector | Delivered | Replied | Qualified | Replies / delivered | Qualified / delivered | Qualified / replied |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Wholesale | 6 | 4 | 1 | 66.67% | 16.67% | 25.00% |
| Travel | 6 | 3 | 2 | 50.00% | 33.33% | 66.67% |
| Education | 6 | 2 | 1 | 33.33% | 16.67% | 50.00% |

## What makes an inquiry worth following up?

- **Wholesale.** “Can you quote 500 replacement filters for delivery to Penang in March?” captures product, volume, destination and timing. Assign a sales owner. A request for a catalog alone remains a reply.
- **Travel.** “Two adults, Langkawi, 12–15 May. Is the family room available?” supplies party size, destination and dates. Confirm availability before requesting payment.
- **Education.** “I need the weekend English course for the March intake. Can we book a placement call?” identifies the program, timing and next step. A greeting lacks those signals.

The example labels are predetermined. In a live study, document each rule before launch and have a second reviewer check ambiguous cases. Use qualified inquiries per delivery to evaluate reach and per reply to investigate qualification. Differences in offer, market and staffing can affect both.

## Audit the handoff and the source

Run `node tools/research-check.mjs` from the repository root. Each lead can count once per stage. Two duplicate events are removed. Four qualified leads remain, one linked to A, two to B and one without a known source. Keep the unknown separate. These source labels cannot prove advertising lift.

Of nine respondents, three are labeled resolved by automation, four transferred to a person and two missed. Transfer denotes handoff only. Confirm resolution separately. In a [SaleSmartly workflow](../../../providers/salesmartly.md), ask the operator to show the source, qualification decision and final owner for one returning buyer.

[Ad attribution](../../integrations/whatsapp-ad-attribution/index.md) · [AI handoff measurement](../../ai/resolution-handoff/index.md) · [Returning buyers](../returning-customer-promotions/index.md)
