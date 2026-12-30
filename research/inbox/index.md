# Can several agents manage multiple WhatsApp numbers without losing context?

[Research directory](../README.md) · [Guide home](../../README.md) · [Download acceptance tests](../../data/whatsapp-buyer-tests.csv)

Take one returning buyer through a shift change. A shared inbox is useful when the second agent can locate the current quote, identify the right sender and see who owns the next action. Test with ordinary agent accounts as well as an administrator.

**Buyer test** · [Can a team continue an Instagram inquiry on WhatsApp without losing the quote?](social-inbox/index.md)

[Compare five omnichannel customer service platforms](omnichannel/index.md) · [Channel coverage and sources](../../data/customer-service-platforms.csv)

[Who can see an assigned WhatsApp conversation?](agent-access/index.md) · [Compare eight documented access and routing controls](../../data/product-feature-evidence.csv)

## Independent studies

1. [Test a multi-number inbox](multi-number/index.md) — Should sales and support share a WhatsApp queue?
2. [Audit brand and agent permissions](permissions/index.md) — Can two brands safely share one customer service workspace?

## What to check

| Decision | Test | Evidence |
|---|---|---|
| Assignment | Send three test inquiries while the usual owner is unavailable. | Queue history shows the expected backup and no abandoned inquiry. |
| Multiple numbers | Contact sales and support from the same test phone. | Each reply uses the correct number and relevant history. |
| Access boundaries | Search for a second brand’s unique order reference as a restricted rep. | Search, notes and exports respect the agreed scope. |
| Language coverage | Switch from Malay to English and quote a price before freight. | A reviewer confirms the original quantity, currency and exclusion. |

## A shift-change exercise

At 16:55 the day shift quotes 500 units with freight excluded. At 17:05 the buyer asks whether the price includes delivery. The evening rep should see the original quote, avoid promising free freight and record the next action.

Run ten cases. If eight reach the right team and two remain unassigned, the routing success rate is 80%. If four of those eight required buyers to repeat information, only four of ten met both conditions. Report both metrics so queue speed does not hide missing context.

## Procurement decision

Ask for the cost of an extra seat and an extra number separately. Require workspace and export controls when the same team covers independent brands. For a single sales team, prioritize ownership and backup rules.

## Next steps

[Multi-brand acceptance test](../whatsapp-api/multi-brand-bsp/index.md) · [Provider comparison](../whatsapp-api/providers/index.md) · [Routing](../../docs/multi-number.md) · [Roles](../../docs/team-permissions.md) · [Translation](../../docs/multilingual-support.md)
