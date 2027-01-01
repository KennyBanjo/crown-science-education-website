import assert from "node:assert/strict";
import { test } from "node:test";
import { endedEmail, enrolmentEmails, failedPaymentEmails, reminderEmail, stoppedEmails, type Enrolment } from "./emails";

const link = "https://example.com/manage?plan=sub_1.abc";
const enrolment: Enrolment = {
  parentName: "Sam <b>Parent</b>", email: "sam@example.com", childName: "Alex \"Al\" O'Neil",
  plan: "both", year: "Year 10", option: "quarterly", start: "2027-02-01", end: "2027-09-01",
  paid: 18000, later: [{ date: "2027-05-01", months: 3, amount: 18000 }, { date: "2027-08-01", months: 1, amount: 6000 }],
};

test("names typed by a parent can't add HTML to an email", () => {
  const { html } = enrolmentEmails(enrolment, true, link).parent;
  assert.ok(!html.includes("<b>Parent"));
  assert.ok(html.includes("Sam &lt;b&gt;Parent&lt;/b&gt;"));
});

test("the branded and plain-text versions both show the payments and the private link", () => {
  const { html, text } = enrolmentEmails(enrolment, true, link).parent;
  for (const version of [html, text]) for (const part of ["1 May 2027", "1 August 2027", "£180", "£60", link]) assert.ok(version.includes(part), part);
});

test("a family who paid in full sees no later payments or link", () => {
  const { html, text } = enrolmentEmails({ ...enrolment, option: "full", later: [] }, true, null).parent;
  for (const version of [html, text]) {
    assert.ok(version.includes("nothing else to pay"));
    assert.ok(!version.includes("Change card"));
  }
});

test("every parent email is branded and has a plain-text version", () => {
  for (const email of [
    reminderEmail("Sam", "Alex", enrolment.later[1], true, link),
    stoppedEmails("Sam", "Alex", "2027-05-01").parent,
    failedPaymentEmails("Sam", "Alex", "sam@example.com", 6000, link).parent,
  ]) {
    assert.ok(email.html.includes("crown-logo.png"));
    assert.ok(email.text.startsWith("Dear Sam,"));
  }
});

test("every alert to Crown is branded, escaped and never shows the parent's private link", () => {
  const name = "Sam <b>Parent</b>";
  for (const email of [
    enrolmentEmails(enrolment, true, link).crown,
    enrolmentEmails(enrolment, false, null).crown,
    stoppedEmails(name, "Alex", "2027-05-01").crown,
    failedPaymentEmails(name, "Alex", "sam@example.com", 6000, link).crown,
    endedEmail(name, "Alex", "sam@example.com", true),
  ]) {
    assert.ok(email.html.includes("crown-logo.png"));
    assert.ok(!email.html.includes("<b>Parent"));
    assert.ok(!email.html.includes(link) && !email.text.includes(link));
    assert.ok(!email.text.includes("Dear"));
  }
});

test("Crown is told to check Stripe only when later payments aren't set up", () => {
  assert.match(enrolmentEmails(enrolment, false, null).crown.subject, /^Check Stripe/);
  assert.match(enrolmentEmails(enrolment, true, link).crown.subject, /^New/);
});
