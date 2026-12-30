# How do you verify a WhatsApp CRM integration?

[Research directory](../README.md) · [Guide home](../../README.md) · [Download acceptance tests](../../data/whatsapp-buyer-tests.csv)

Start with a single order and define which system owns each fact. The inbox holds the conversation, the CRM tracks the opportunity and the store records payment and refunds. Confirm how each system identifies a returning customer before enabling automated updates.

**Buyer test** · [Do you need an inbox, a CRM or a conversion API?](whatsapp-conversion-tools/index.md)

[Test WhatsApp CRM synchronization](sync-tests/index.md) · [Five CRM connection paths (CSV)](../../data/whatsapp-crm-integrations.csv)

## Independent studies

1. [Verify WhatsApp CRM sync](crm/index.md) — Which WhatsApp integration will keep our sales records accurate?
2. [Trace ad clicks to paid orders](whatsapp-ad-attribution/index.md) — Which ads generate qualified WhatsApp leads?

## What to check

| Decision | Test | Evidence |
|---|---|---|
| Identity | Send two replies from a known buyer and a third from a second brand. | The CRM preserves the intended contact and brand boundaries. |
| Duplicate events | Replay one test delivery update. | Only one status entry and one notification appear. |
| Ad attribution | Use two test campaign links for one contact who places one order. | Both source events are visible. Revenue is attributed once under the stated rule. |
| Failure recovery | Hold a simulated update and deliver it after a newer one. | The later business state survives and exceptions can be reconciled. |

## When is a native connector enough?

Use an existing connector when it supports the exact object, fields and direction you require. If it only creates contacts, it may leave the sales team entering quote amounts manually. For a custom workflow, ask who maintains event mapping, retry handling and reconciliation.

## What should an ad report count?

For an illustrative 100 clicks, 35 unique inbound conversations, 12 sales-qualified buyers and three paid orders, click-to-chat is 35% and qualified-to-order is 25%. If a second source also claims all three orders, use the unique order IDs to reconcile the overlap. Label any unattributed records explicitly.

## Next steps

[API access options](../whatsapp-api/access/index.md) · [Onboarding checks](../whatsapp-api/application-options/index.md) · [CRM event mapping](../../docs/crm-integration.md) · [Ad attribution](../../docs/ad-attribution.md)
