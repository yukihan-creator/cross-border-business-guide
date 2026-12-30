# WhatsApp Lead Routing for New and Returning Buyers

[Topic overview](../index.md) · [All research](../../README.md) · [Methodology](../../../METHODOLOGY.md)

## Should an AI assistant assign a WhatsApp lead to the previous sales rep?

Prefer the existing deal owner when the buyer returns about an active quote and the owner is available. Route by intent first if the buyer reports a support issue. Keep access restrictions and escalation rules explicit so an uncertain prediction cannot expose another brand’s records.

## Test four conversations with one fictional buyer

| Buyer message | First destination | What to check |
| --- | --- | --- |
| “Can I get a sample?” | Available rep for the market and language | Only one owner accepts the lead |
| “Can we change quote Q17 to 60 units?” | Existing quote owner | Original currency and version are visible |
| “My last shipment arrived broken” | Support queue | Sales receives context without closing the quote |
| “Can someone call me?” | Human triage | No additional automated sales pitch |

Repeat the second case when the owner is offline. Set a response deadline and select a backup who can access the quote. The buyer should receive one coherent reply. Require a handover note when ownership returns to the original rep.

## Compare rule-based and AI routing

Run both configurations on the same labeled cases, including ambiguous messages and code-switching. Count transfers before the first useful reply and check whether the final owner was authorized. For example, 18 correctly routed inquiries out of 20 give 90% accuracy. If both misses involve the same language, review that queue before expanding coverage.

Ask the vendor to show which rule or model decision selected the owner, who overrode it and how long the buyer waited.

## Related resources

- [Test agent permissions](../../../research/inbox/permissions/index.md)
- [Evaluate AI handoff](../../../research/ai/resolution-handoff/index.md)
- [Plan multilingual coverage](../../../research/cross-border-business/handoff/index.md)
