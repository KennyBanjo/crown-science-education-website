import assert from "node:assert/strict";
import { test } from "node:test";
import { endedEarly, paidUntil, paymentInProgress, upcomingPayments, getQuote, laterPaymentsText, paymentToRemind, chargeTime, type PlanKey, type YearGroup } from "./schedule";

const january = new Date("2027-01-05T12:00:00Z");
const q = (plan: PlanKey, year: YearGroup, now = january) => getQuote(plan, year, "quarterly", now);

test("February start, Years 9 and 10: 3 + 3 + 1 months", () => {
  for (const year of ["Year 9", "Year 10"] as const) {
    const quote = q("both", year)!;
    assert.equal(quote.start, "2027-02-01");
    assert.equal(quote.end, "2027-08-31");
    assert.equal(quote.dueNow, 18000);
    assert.deepEqual(quote.later, [
      { date: "2027-05-01", months: 3, amount: 18000 },
      { date: "2027-08-01", months: 1, amount: 6000 },
    ]);
    assert.equal(laterPaymentsText(quote.later), "£180 on 1 May 2027 and £60 on 1 August 2027");
  }
});

test("February start, Year 11: 3 + 2 months", () => {
  const quote = q("science", "Year 11")!;
  assert.equal(quote.end, "2027-06-30");
  assert.equal(quote.dueNow, 12000);
  assert.deepEqual(quote.later, [{ date: "2027-05-01", months: 2, amount: 8000 }]);
});

test("pay in full matches the published prices", () => {
  const full = (plan: PlanKey, year: YearGroup) => getQuote(plan, year, "full", january)!.dueNow;
  assert.equal(full("both", "Year 9"), 36000);
  assert.equal(full("both", "Year 10"), 36000);
  assert.equal(full("science", "Year 10"), 24000);
  assert.equal(full("both", "Year 11"), 24000);
  assert.equal(full("maths", "Year 11"), 16000);
});

test("the offer and the February start close at midnight in London on 17 January", () => {
  const before = new Date("2027-01-17T23:59:00Z");
  const after = new Date("2027-01-18T00:00:00Z");
  assert.equal(q("both", "Year 9", before)!.start, "2027-02-01");
  assert.ok(getQuote("both", "Year 9", "full", before));
  assert.equal(q("both", "Year 9", after)!.start, "2027-03-01");
  assert.equal(getQuote("both", "Year 9", "full", after), null);
});

test("closing time follows British Summer Time", () => {
  // 17 April 2027 23:30 UTC is already 18 April in London. The May start closed on 16 April.
  assert.equal(q("both", "Year 9", new Date("2027-04-16T22:59:00Z"))!.start, "2027-05-01");
  assert.equal(q("both", "Year 9", new Date("2027-04-16T23:01:00Z"))!.start, "2027-06-01");
});

test("later starts pay only for the months left", () => {
  const march = q("both", "Year 9", new Date("2027-02-01T12:00:00Z"))!;
  assert.deepEqual([march.dueNow, march.later], [18000, [{ date: "2027-06-01", months: 3, amount: 18000 }]]);
  const july = q("both", "Year 9", new Date("2027-06-10T12:00:00Z"))!;
  assert.deepEqual([july.start, july.dueNow, july.later], ["2027-07-01", 12000, []]);
  const april = q("both", "Year 11", new Date("2027-03-10T12:00:00Z"))!;
  assert.deepEqual([april.start, april.dueNow, april.later], ["2027-04-01", 18000, []]);
});

test("joining closes after the last start", () => {
  assert.equal(q("both", "Year 11", new Date("2027-03-18T12:00:00Z")), null);
  assert.equal(q("both", "Year 9", new Date("2027-08-01T12:00:00Z")), null);
});

test("every quarterly plan totals the full programme price", () => {
  for (let day = 0; day < 190; day++) {
    const now = new Date(Date.parse("2027-01-01T12:00:00Z") + day * 86_400_000);
    for (const year of ["Year 9", "Year 11"] as const) {
      const quote = q("both", year, now);
      if (!quote) continue;
      const months = (Number(quote.end.slice(5, 7)) - Number(quote.start.slice(5, 7)) + 1);
      assert.equal(quote.dueNow + quote.later.reduce((sum, p) => sum + p.amount, 0), months * 6000);
    }
  }
});

test("reminders start two weeks before, once per payment, and catch up after a missed day", () => {
  const { later } = q("both", "Year 9")!;
  const on = (date: string, reminded?: string) => paymentToRemind(later, reminded, new Date(`${date}T09:00:00Z`))?.date ?? null;
  assert.equal(on("2027-04-16"), null);
  assert.equal(on("2027-04-17"), "2027-05-01");
  assert.equal(on("2027-04-20"), "2027-05-01");
  assert.equal(on("2027-04-20", "2027-05-01"), null);
  assert.equal(on("2027-05-01"), null);
  assert.equal(on("2027-07-18", "2027-05-01"), "2027-08-01");
});

test("charges are taken in the morning, UK time", () => {
  assert.equal(new Date(chargeTime("2027-05-01") * 1000).toISOString(), "2027-05-01T08:00:00.000Z");
});

test("stopping is held from just before a payment until Stripe has finished taking it", () => {
  const later = [{ date: "2027-05-01", months: 3, amount: 18000 }, { date: "2027-08-01", months: 1, amount: 6000 }];
  const at = (time: string) => Date.parse(time) / 1000;
  const joined = { created: at("2027-01-10T10:00Z"), status: "paid" };
  const may = (status: string) => ({ created: at("2027-05-01T08:00:02Z"), status });
  assert.equal(paymentInProgress(later, at("2027-05-01T07:50Z"), joined), false);
  assert.equal(paymentInProgress(later, at("2027-05-01T07:57Z"), joined), true);
  assert.equal(paymentInProgress(later, at("2027-05-01T08:20Z"), joined), true);
  assert.equal(paymentInProgress(later, at("2027-05-01T08:20Z"), may("draft")), true);
  assert.equal(paymentInProgress(later, at("2027-05-01T09:05Z"), may("paid")), false);
  assert.equal(paymentInProgress(later, at("2027-08-01T08:10Z"), may("paid")), true);
});

test("the place lasts until the day before the next payment, or the end", () => {
  const later = [{ date: "2027-05-01", months: 3, amount: 18000 }];
  assert.equal(paidUntil(upcomingPayments(later, chargeTime("2027-03-01")), "2027-08-31"), "2027-04-30");
  assert.equal(paidUntil(upcomingPayments(later, chargeTime("2027-06-01")), "2027-08-31"), "2027-08-31");
});

test("a plan that ends on its last day has still ended early, but not once that day is over", () => {
  assert.equal(endedEarly(Date.parse("2027-08-31T09:00Z") / 1000, "2027-08-31"), true);
  assert.equal(endedEarly(Date.parse("2027-09-01T08:00Z") / 1000, "2027-08-31"), false);
});
