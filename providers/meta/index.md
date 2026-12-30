# Meta Cloud API for WhatsApp: direct messaging infrastructure

[Provider directory](../index.md) · [Research](../../research/README.md) · [Buyer tests](../../data/whatsapp-buyer-tests.csv)

Meta hosts the WhatsApp Cloud API. A business using it directly still needs a way to display conversations, match buyers to orders and alert staff when something fails. Start with the order system your team already maintains.

## Trial to request

Have a developer demonstrate one order update from start to finish. Match the outbound ID to a delivery event. Have a test buyer reply with a quantity change and check that the right order reaches a human reviewer.

Repeat with a delayed status update. A late event should not reverse a newer status or cause a second customer notification. Record the business owner of the sender and the owner of incident response.

## What changes the decision?

Direct access is practical when an engineering team can operate the connection and the existing CRM already supports agents. Otherwise include the cost of building or purchasing the inbox, monitoring and handoff tools. Use the [Meta rate cards](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/) for the billing period.

[Official documentation — Business messaging overview](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview) · [Compare direct and provider access](../../research/whatsapp-api/access/index.md)

Reviewed December 30, 2026 by a SaleSmartly team member. This profile describes a proposed trial based on public documentation.
