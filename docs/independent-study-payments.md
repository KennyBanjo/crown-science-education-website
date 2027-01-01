# Independent Study payments

Parents join at `/independent-study/join`, pay on Stripe Checkout, and later payments are charged to the saved card automatically. Families are set up in Togever by hand.

## Approaches considered
- **Stripe subscription run by the website (chosen).** Parents renew without paying by hand, and the work stays small.
- **Crown's payment links.** One-off prices, no child details, and no automatic renewals.
- **Full Togever integration.** Best long term, but needs quarterly billing and saved cards built in Togever first.

## How it works
1. `src/lib/independent-study/schedule.ts` decides the start date, price and later payments. Change prices, dates or joining deadlines here, and run `npm test`.
2. Checkout takes the first payment and saves the card.
3. `/api/stripe/webhook` starts a subscription schedule. It charges nothing until the first renewal, takes a shorter final payment if needed, then cancels itself. It also emails Crown and the parent, confirms when a parent stops payments, and cancels later payments if the first payment is refunded in full.
4. `/independent-study/manage` opens from a private link in the parent's emails. They can change their card or stop future payments there. Stripe's own customer page can't do this, because it refuses to cancel scheduled subscriptions. Opening the link moves it into a cookie, so it stays out of browser history and analytics. Stopping is held from just before a payment is due until Stripe has finished taking it.
5. `/api/cron/renewal-reminders` runs daily at 09:00 UTC and emails parents two weeks before each payment.

## Our assumptions
- After February, families join at least 15 days before the 1st of the month, matching the published 17 January deadline.
- Years 9 and 10 can join up to the August start. Year 11's last start is April.
- Paying in full is only for the February start, until 17 January.

## Settings
| Name | Value |
|---|---|
| `STRIPE_SECRET_KEY` | Sandbox key locally, live key in Vercel production only |
| `STRIPE_WEBHOOK_SECRET` | From the webhook endpoint |
| `MANAGE_LINK_SECRET` | Long random string. Changing it breaks links already emailed |
| `SITE_URL` | Local testing only. Production always uses crowneducation.co.uk |
| `CRON_SECRET` | Long random string |
| `RESEND_API_KEY`, `ORDER_EMAIL_FROM`, `ORDER_EMAIL_TO` | Already used for workbook orders |

Webhook endpoint: `https://www.crowneducation.co.uk/api/stripe/webhook`, using API version `2026-12-16.endive` and sending `checkout.session.completed`, `invoice.payment_failed`, `customer.subscription.updated`, `customer.subscription.deleted` and `charge.refunded`.

## Tested in Stripe test mode, 1 January 2027
- Checkout in the browser, both confirmation emails, and the subscription
- Every charge and the automatic stop, on a test clock: £180 then £60 (Year 10), £120 (Year 11)
- Stopping before the first renewal and after it: no later charge taken
- Changing the card, and a failed payment that recovers on a new card
- A card that keeps failing: one email each, then Crown is told the payments ended
- A full refund cancels later payments, including when it happens before the plan is set up. A part refund doesn't
- Stopping and changing card with JavaScript off, and stopping on the morning of a payment
- Replaying the renewal setup makes no second schedule, and reminders send once

Not tested: Apple Pay, a bank asking the parent to approve a renewal.

To test locally, run the site, then `stripe listen --forward-to localhost:3004/api/stripe/webhook` with Crown's test key. Emails go to the addresses in `.env.development.local`, which is Crown's real inbox.

## Launch
- [x] Taiwo approved the wording (1 January 2027)
- [ ] Add the live settings above in Vercel, and create the live webhook endpoint
- [ ] Stripe emails: turn off trial, renewal and failed payment emails, as the site sends its own. Turn on the emails that ask a parent to approve a payment with their bank, and receipts for successful payments
- [ ] Stripe Billing: cancel the subscription after all retries fail (already on, 1 January 2027)
- [ ] Deactivate the nine Independent Study payment links, which don't renew
- [ ] One small live payment, then refund it and cancel its subscription

## For Taiwo
- Refunding the first payment in full also cancels later payments, and you get an email to confirm. Refunding a later payment doesn't, so cancel the subscription in Stripe as well if the family is leaving.
- Don't turn on Togever billing for these families, or they could be charged twice.
