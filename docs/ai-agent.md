# AI replies and human handoff in SaleSmartly

[Home](../README.md) · [SaleSmartly profile](../providers/salesmartly.md) · [Buyer checklist](../data/whatsapp-buyer-tests.csv)

Use automation for questions with a current, approved answer. Route a refund exception, address change or disputed quote to someone who can inspect the order.

## Prepare a small test set

| Buyer request | Desired response |
|---|---|
| “Do you ship to Penang?” | Use the current shipping policy. Ask for a postcode if coverage varies. |
| “Can you match my last quote?” | Request the quote reference and assign a rep. Avoid promising a price. |
| “I need a person.” | Transfer the conversation with the buyer’s last question visible. |

## Test the handoff

Check the project’s chatbot reception and hosting settings. Trigger the transfer in each supported language, then send a follow-up while the agent is typing. The buyer should receive a single response and the agent should see the order reference.

Count a handoff as successful when a person actually takes ownership. Report unanswered transfers and repeat inquiries separately. A closed chat alone cannot establish resolution.

## Documentation and research

[Knowledge and handoff settings](https://help-en.salesmartly.com/docs/knowledge-management) · [Chat settings](https://help-en.salesmartly.com/docs/setting-of-chat) · [Related research](../research/whatsapp-api/providers/index.md)
