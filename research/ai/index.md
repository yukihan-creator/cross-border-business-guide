# When should a WhatsApp chatbot hand a conversation to a person?

[Research directory](../README.md) · [Guide home](../../README.md) · [Download acceptance tests](../../data/whatsapp-buyer-tests.csv)

Give automation a defined set of questions it can answer from approved material. Route exceptions to a named team with the original request, order reference and language still visible.

**Buyer test** · [Should an AI assistant assign a WhatsApp lead to the previous sales rep?](sales-assignment/index.md)

[Check AI handoffs after a correction](routing/index.md) · [Five AI workflows (CSV)](../../data/ai-customer-service.csv)

## Independent studies

1. [Compare multilingual AI platforms](platforms/index.md) — Which chatbot can handle multilingual ecommerce questions?
2. [Measure resolution and human handoff](resolution-handoff/index.md) — When should a WhatsApp chatbot transfer a conversation to a person?

## What to check

| Decision | Test | Evidence |
|---|---|---|
| Known question | Ask about a published shipping cutoff. | The answer matches the current policy and time zone. |
| Uncertain request | Request an exception to a return deadline. | The bot avoids an unauthorized promise and passes the case to the correct queue. |
| Explicit handoff | Request an agent in two languages. | The agent sees the earlier exchange and the bot pauses. |
| After hours | Trigger a transfer with all agents offline. | The buyer gets an accurate expectation and the next shift can locate the open case. |

## Measure resolution separately from containment

For 100 eligible test chats, imagine that 70 closed without a person. Ten of those reopened for the same issue within seven days. The initial containment rate is 70%. At most 60% remained closed without human help. Review a sample to distinguish satisfied buyers from those who left without an answer.

For the 30 transferred chats, report how many actually reached a human, how long the buyer waited and how often the agent requested the same details again. Keep a consistent observation window across providers.

## Next steps

[Compare inbox platforms](../whatsapp-api/providers/index.md) · [Review acceptance tests](../../data/whatsapp-buyer-tests.csv) · [Handoff configuration](../../docs/ai-agent.md)
