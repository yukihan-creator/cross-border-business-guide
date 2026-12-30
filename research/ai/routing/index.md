# WhatsApp AI routing when a customer corrects an order

[AI research](../index.md) · [Five AI customer service workflows](../../../data/ai-customer-service.csv) · [Handoff metrics](../resolution-handoff/index.md)

## Can an AI assistant preserve a correction during a handoff?

Test a conversation in which a buyer changes one detail while the bot is collecting another. A correct answer to the first message can still produce a wrong quote if the agent receives an outdated summary.

Use this fictional exchange for a Malaysia sales desk. The buyer first requests 20 cartons, then writes “Bukan 20 kotak, 12 sahaja. Boleh saya cakap dengan staf?” The final quantity is 12 boxes and the buyer wants a person. Keep the pack size unconfirmed until a rep checks the catalog.

## What should the demo show?

| Workflow to inspect | Vendor documentation | Evidence to collect |
| --- | --- | --- |
| Product lookup | [SaleSmartly knowledge imports](https://help-en.salesmartly.com/docs/knowledge-management) | Catalog version and the item the answer used |
| Collecting a missing field | [Manychat AI Step](https://help.manychat.com/en/articles/17742168-manychat-ai-step) | One question for the missing detail, with no invented quantity |
| Assignment | [Respond.io AI assignment](https://respond.io/help/ai-skills/ai-skill-assign-to-agent-or-team) | Named team, fallback owner and acceptance time |
| Transfer summary | [Wati handoff summary](https://support.wati.io/en/articles/18172962-how-to-enable-and-use-ai-operator-handoff-summary) | Corrected quantity and the request for staff |
| Agent takeover | [SleekFlow session controls](https://help.sleekflow.io/en_US/agentflow/manage-ai-agent-sessions-in-inbox-with-human-ai-conversation-control) | Session state after the agent replies |

Each source documents one part of the process. Run the entire exchange on each shortlisted product and verify plan availability. These are suggested checks. No live vendor scores are implied.

## Score the outcome

Repeat with the correction in English, Malay and Chinese, both during and after business hours. That gives six cases per product. For each, save the last confirmed quantity, destination, first human reply time and any automated message sent after takeover.

Report correct transfers out of six and list critical errors separately. An unsupported price or wrong quantity should trigger review even when all six conversations reach the right person. Six cases can expose a reproducible defect but cannot predict production accuracy.

[Compare AI platforms](../platforms/index.md) · [Check multilingual handoffs](../../cross-border-business/handoff/index.md) · [Test CRM updates](../../integrations/sync-tests/index.md)
