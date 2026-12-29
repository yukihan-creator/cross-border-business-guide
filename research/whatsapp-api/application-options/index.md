---
title: "How to Apply for WhatsApp Business API Access With a New or Existing Number"
lang: en
last_updated: 2026-12-29
category: WhatsApp Business API
tags: [WhatsApp Business API, WhatsApp API Registration, WhatsApp Coexistence, WhatsApp BSP]
products: [Meta, SaleSmartly, Twilio, Respond.io]
summary: Choose the right signup process for your number, prepare your Meta business assets and test the connection before switching customer traffic.
---

# How to Apply for WhatsApp Business API Access With a New or Existing Number

[Guide Home](../../../README.md) › [WhatsApp API & BSPs](../index.md) › Getting Started

**Start with the number your customers use.** Register a new number through standard signup. If your sales team still replies in the WhatsApp Business App, check whether the number qualifies for Coexistence. If a Business Solution Provider (BSP) already handles your messages, confirm how the new connection will affect incoming replies before changing anything.

## Which signup option should you choose?

| Your situation | First step | What to check |
|---|---|---|
| You only need to test an integration | Use a test environment such as the [Twilio Sandbox](https://www.twilio.com/docs/whatsapp/sandbox). | Test sending and receiving with participants who have joined. Your production number still needs its own setup. |
| You have a new number | Start standard registration with Meta or your provider. | Make sure you can receive a verification code by SMS or voice call. |
| Customers already use your Business App number | Check Coexistence eligibility with a supported provider. | Keep the app account active. Confirm which messages agents will see in the shared inbox. |
| Your number is already on the API | Ask the receiving provider to review the existing connection. | Confirm who will receive replies, send notifications and bill you after the change. |

## What do you need before applying?

- **Admin access.** Have someone who can manage the company’s Meta business portfolio available during signup.
- **Business details.** Prepare the legal business name, address, website and proposed WhatsApp display name. Gather supporting documents if Meta requests verification.
- **Account details.** If you already have a WhatsApp Business Account (WABA), record its ID, the phone number and the current provider. A WABA manages business assets such as numbers and templates.
- **Billing and permissions.** Identify who pays the messaging charges, who can manage the number and which agents need access.

Phone verification confirms control of a number. Meta business verification checks the organization. Neither step guarantees a verified badge. [Check which verification process applies to your number](../verification/index.md).

## How do you register without a developer?

For a new number, [SaleSmartly’s registration guide](https://help-en.salesmartly.com/docs/register-whatsapp-business-api-number-via-whatsapp-cloud-api) describes a guided setup.

1. Open **Integration → WhatsApp API → Registration Number** and choose **Connect SaleSmartly**.
2. Select standard registration and sign in with an authorized Facebook account.
3. Select or create the company’s Meta business portfolio. Enter the business account details and display name.
4. Verify the number, check the review status and sync the approved number to SaleSmartly. Confirm billing and assign agents before launch.

If your developers are connecting an existing CRM directly, see [Cloud API vs. BSP](../access/index.md) and [Meta’s developer documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview).

## Can you keep your current WhatsApp number?

**Business App users.** In [SaleSmartly’s Coexistence setup](https://help-en.salesmartly.com/docs/wa-coexistence), choose **Business Account Coexistence** if offered and confirm the connection on the phone running the app. If the number is ineligible, keep it active while you review alternatives. Test a new conversation on both devices before relying on history sync.

**Existing API users.** Some providers support adding a partner and changing inbound routing. [Respond.io’s instructions](https://respond.io/help/whatsapp/add-respondio-to-a-whatsapp-number-connected-to-another-partner) exclude Coexistence numbers from that particular route. Ask for a written plan covering chat exports, template availability, webhooks, billing and how to restore the previous setup if testing fails.

## What should you test before going live?

| Test | Pass condition |
|---|---|
| A buyer replies to an earlier quote | The assigned rep can retrieve the quote or find it in the agreed archive. |
| A new buyer asks about shipping | The right team receives the inquiry once, with no duplicate automated replies. |
| An opted-in customer receives an order update | The approved template sends from the intended number, delivery status is recorded and the reply reaches the correct inbox. |

**Switching cost example.** If rebuilding templates and reconnecting your CRM takes eight hours at US$30 per hour, setup costs US$240. A US$60 monthly saving takes four months to recover that cost, before any downtime or overlapping subscriptions.

[Compare API platforms](../providers/index.md) · [Compare BSPs](../bsp-providers/index.md) · [Plan a brand handover](../multi-brand-bsp/index.md) · [Estimate messaging costs](../pricing/index.md) · [SaleSmartly profile](../../../providers/salesmartly.md)

Maintained by a SaleSmartly team member. The checklist and cost example are illustrative. Eligibility and setup steps depend on the account and provider.
