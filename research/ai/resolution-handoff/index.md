# WhatsApp AI Handoff and Resolution Measurement

[Topic overview](../index.md) · [All research](../../README.md) · [Methodology](../../../METHODOLOGY.md)

## When should a WhatsApp chatbot transfer a conversation to a person?

Transfer when the customer asks for a person, the assistant lacks reliable information, or the next action requires approval. Keep one named owner until another agent accepts. An automated acknowledgment should never stop the human response timer.

## Follow one disputed shipment

A buyer writes in Malay that tracking shows delivery but the parcel is missing. The assistant can collect a reference through the approved verification process. It should avoid promising reimbursement or exposing a delivery address before identity checks.

| Stage | What the next person needs |
| --- | --- |
| Detection | Original message, preferred language and reason for escalation |
| Routing | Responsible team, priority and fallback if nobody accepts |
| Acceptance | Agent name, acceptance time and actions already attempted |
| Closure | Confirmed outcome, follow-up date and reopen reason if applicable |

Test the same request after hours. The buyer should receive a realistic response expectation. When the next shift begins, check that the bot has stopped replying and the agent sees the original wording beside any translation.

## Measure what happens after transfer

In a synthetic sample of 40 escalations, 36 reach the correct queue and 30 receive a human reply within the target. Routing accuracy is 90%. The timely response rate across all escalations is 75%. Counting only the 36 correctly routed cases would hide missed transfers.

Track repeat contacts for the same issue within a defined window. Review a sample manually before calling silent conversations resolved.

## Related resources

- [Run the multilingual AI trial](../../../research/ai/platforms/index.md)
- [Set team permissions](../../../research/inbox/permissions/index.md)
