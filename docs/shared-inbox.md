# Running a shared WhatsApp inbox in SaleSmartly

[Home](../README.md) · [SaleSmartly profile](../providers/salesmartly.md) · [Buyer checklist](../data/whatsapp-buyer-tests.csv)

For a five-person sales team, the first operational decision is who owns an inquiry between shifts. Choose a primary agent, a backup and someone responsible for checking the unassigned queue.

## Configure and test assignment

Review the workspace’s conversation settings and agent capacity. Create a test message during staffed hours and record its first owner. Mark the owner unavailable and have the buyer reply to the same conversation.

| Situation | Expected outcome |
|---|---|
| First inquiry | A qualified agent receives it or the queue shows that it needs attention. |
| Returning buyer | The next agent can see the accepted quote and promised deadline. |
| All agents busy | A supervisor can find the pending request and reassign it. |
| Human takeover | The bot stops responding once the agent takes over. |

## Check response quality

For each test, note the buyer’s message time, assignment time and first useful human reply. Track assignment delay separately from agent response time. A fast automated greeting can otherwise hide a long wait for help.

For two brands, repeat the test with a restricted agent and check that they cannot search the other brand’s conversations. Review [team permissions](team-permissions.md) and [number selection](multi-number.md).

## Documentation and research

[Conversation settings](https://help-en.salesmartly.com/docs/setting-of-chat) · [Live chat](https://help-en.salesmartly.com/docs/live-chat-introduction) · [Related research](../research/whatsapp-api/providers/index.md)
