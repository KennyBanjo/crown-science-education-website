import { crown } from "@/lib/constants";
import { crownEmail, parentEmail, type Block } from "./email-layout";
import { longDate, plans, pounds, type LaterPayment, type PlanKey } from "./schedule";

export interface Enrolment {
  parentName: string; email: string; childName: string;
  plan: PlanKey; year: string; option: string; start: string; end: string;
  paid: number; later: LaterPayment[];
}

const manage = (link: string): Block => ({ button: "Change card or stop payments", href: link });

const paymentRows = (e: Enrolment): Block => ({
  rows: [["Paid", pounds(e.paid)], ...e.later.map((l): [string, string] => [longDate(l.date), pounds(l.amount)])],
});

export function enrolmentEmails(e: Enrolment, renewalsReady: boolean, link: string | null) {
  const check = e.later.length > 0 && !renewalsReady;
  return {
    crown: crownEmail({
      subject: `${check ? "Check Stripe: new" : "New"} Independent Study family: ${e.childName}, ${e.year}`,
      title: check ? "New family: check Stripe" : "A new family has joined",
      preview: `${e.parentName} has joined and paid ${pounds(e.paid)}.`,
      blocks: [
        { p: `${e.parentName} has joined and paid ${pounds(e.paid)}.` },
        ...(check ? [{ note: "The later payments below are not set up yet. Stripe will keep trying for up to 3 days. You’ll get another email when they’re ready. If you don’t, check this family in Stripe." }] : []),
        { rows: [
          ["Child", e.childName], ["Year group", e.year], ["Programme", plans[e.plan].name],
          ["Starts", longDate(e.start)], ["Ends", longDate(e.end)],
          ["Parent", e.parentName], ["Email", e.email],
        ] },
        { heading: "What to do next" },
        { p: "1. Arrange the Quick Diagnostic." },
        { p: "2. Add the family to Togever." },
        { note: "Don’t turn on Togever billing for this family, or they could be charged twice." },
        { heading: "Payments" },
        paymentRows(e),
        { p: e.later.length
          ? check ? "These payments will be automatic once they’re set up." : "Stripe takes the later payments automatically."
          : "Paid in full. There are no later payments." },
      ],
    }),
    parent: parentEmail({
      subject: `${e.childName} has a place on the Independent Study Programme`,
      title: `${e.childName} has a place`,
      preview: `We’ve received your payment of ${pounds(e.paid)}. Here’s what happens next.`,
      parentName: e.parentName,
      blocks: [
        { p: `Thank you for joining the Independent Study Programme. We’ve received your payment of ${pounds(e.paid)}.` },
        { rows: [
          ["Child", e.childName], ["Year group", e.year], ["Programme", plans[e.plan].name],
          ["Starts", longDate(e.start)], ["Ends", longDate(e.end)],
        ] },
        { heading: "What happens next" },
        { p: `We’ll email you to arrange the Quick Diagnostic. ${e.childName} completes it before the start date.` },
        { heading: "Your payments" },
        ...(e.later.length
          ? [
              paymentRows(e),
              { p: "We’ll charge your card automatically on these dates, then payments stop. We’ll email you two weeks before each one." },
              ...(link ? [manage(link)] : []),
            ]
          : [{ p: "You’ve paid in full, so you have nothing else to pay." }]),
        {
          note: "You can cancel within 14 days of joining for a full refund. Just reply to this email.",
          link: { label: "Read the terms", href: `${crown.siteUrl}/terms#independent-study` },
        },
      ],
    }),
  };
}

export function reminderEmail(parentName: string, childName: string, payment: LaterPayment, last: boolean, link: string) {
  return parentEmail({
    subject: `Your next Independent Study payment: ${pounds(payment.amount)} on ${longDate(payment.date)}`,
    title: "Your next payment",
    preview: `${pounds(payment.amount)} on ${longDate(payment.date)}. You don’t need to do anything.`,
    parentName,
    blocks: [
      { p: `We’ll charge your saved card for ${childName}’s Independent Study Programme.` },
      { rows: [
        ["Date", longDate(payment.date)], ["Amount", pounds(payment.amount)],
        ["Covers", payment.months === 1 ? "1 month" : `${payment.months} months`],
      ] },
      ...(last ? [{ p: "This is the last payment." }] : []),
      { p: "If you’re happy to continue, you don’t need to do anything." },
      manage(link),
    ],
  });
}

export function stoppedEmails(parentName: string, childName: string, paidUntil: string) {
  return {
    crown: crownEmail({
      subject: `Payments stopped: ${childName}, Independent Study`,
      title: "A parent has stopped payments",
      preview: `${parentName} has paid up to ${longDate(paidUntil)}.`,
      blocks: [
        { p: `${parentName} has stopped future payments for ${childName}.` },
        { rows: [["Child", childName], ["Parent", parentName], ["Paid up to", longDate(paidUntil)]] },
      ],
    }),
    parent: parentEmail({
      subject: "Your Independent Study payments have stopped",
      title: "Your payments have stopped",
      preview: `We won’t charge your card again. ${childName}’s place continues until ${longDate(paidUntil)}.`,
      parentName,
      blocks: [
        { p: `We won’t charge your card again. ${childName}’s place continues until ${longDate(paidUntil)}.` },
        { note: "If you didn’t ask for this, or you change your mind, reply to this email." },
      ],
    }),
  };
}

export function failedPaymentEmails(parentName: string, childName: string, email: string, amount: number, link: string) {
  return {
    crown: crownEmail({
      subject: `Payment failed: ${childName}, Independent Study`,
      title: "A payment didn’t go through",
      preview: `${parentName}’s payment of ${pounds(amount)} failed. Stripe will try again.`,
      blocks: [
        { p: `${parentName}’s payment for ${childName} didn’t go through.` },
        { rows: [["Amount", pounds(amount)], ["Child", childName], ["Parent", parentName], ["Email", email]] },
        { p: "We’ve asked them to check their card, and Stripe will try again." },
        { note: "You don’t need to do anything yet. You’ll only get another email if the payments end." },
      ],
    }),
    parent: parentEmail({
      subject: `Your Independent Study payment of ${pounds(amount)} didn’t go through`,
      title: "Your payment didn’t go through",
      preview: `We couldn’t take ${pounds(amount)}. Please check your card.`,
      parentName,
      blocks: [
        { p: `We couldn’t take ${pounds(amount)} for ${childName}’s Independent Study Programme. We’ll try again over the next few days.` },
        { p: "If your card has expired or changed, you can add a new one." },
        { button: "Change card", href: link },
      ],
    }),
  };
}

/** Tells Crown that a plan ended before its last payment. */
export function endedEmail(parentName: string, childName: string, email: string, unpaid: boolean) {
  return crownEmail({
    subject: `Payments ended early: ${childName}, Independent Study`,
    title: "Payments have ended early",
    preview: `Nothing more will be charged for ${childName}.`,
    blocks: [
      { p: `${unpaid ? "Stripe couldn’t take the payment after several tries" : "The plan was cancelled in Stripe"}, so nothing more will be charged for ${childName}.` },
      { rows: [["Child", childName], ["Parent", parentName], ["Email", email]] },
    ],
  });
}
