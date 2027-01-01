// What a family pays for Independent Study, and when. No I/O, so every rule is tested.

export const plans = {
  science: { name: "Science", monthly: 4000 },
  both: { name: "Science and Maths", monthly: 6000 },
  maths: { name: "Maths", monthly: 4000 },
} as const;
export type PlanKey = keyof typeof plans;
export const isPlan = (value: unknown): value is PlanKey => typeof value === "string" && Object.hasOwn(plans, value);

export const yearGroups = ["Year 9", "Year 10", "Year 11"] as const;
export type YearGroup = (typeof yearGroups)[number];
export type PaymentOption = "quarterly" | "full";

/** A calendar month as a single number, so months can be added and compared. */
const month = (year: number, m: number) => year * 12 + m - 1;

const FIRST_START = month(2027, 2);
/** Last month taught, and last month a new family can start. */
const programmes: Record<YearGroup, { lastMonth: number; lastStart: number }> = {
  "Year 9": { lastMonth: month(2027, 8), lastStart: month(2027, 8) },
  "Year 10": { lastMonth: month(2027, 8), lastStart: month(2027, 8) },
  "Year 11": { lastMonth: month(2027, 6), lastStart: month(2027, 4) },
};

/** Families join at least this many days before a start, which leaves time for the diagnostic. */
const JOIN_DAYS_BEFORE = 15;
const DAY = 86_400_000;

const isoDate = (m: number) => `${Math.floor(m / 12)}-${String((m % 12) + 1).padStart(2, "0")}-01`;
const addDays = (date: string, days: number) => new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10);
const londonDate = (now: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(now);

export const pounds = (pence: number) =>
  `£${(pence / 100).toFixed(pence % 100 ? 2 : 0)}`;
export const longDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
/** Charges are taken at 08:00 UTC, which is morning in the UK all year. */
export const chargeTime = (date: string) => Date.parse(`${date}T08:00:00Z`) / 1000;

export interface LaterPayment { date: string; months: number; amount: number }
export interface Quote {
  plan: PlanKey;
  year: YearGroup;
  option: PaymentOption;
  start: string;
  /** Last day of the programme. */
  end: string;
  dueNow: number;
  monthsNow: number;
  later: LaterPayment[];
}

/** The next start still open to this year group, or null when joining has closed. */
function nextStart(year: YearGroup, now: Date): number | null {
  const today = londonDate(now);
  for (let m = FIRST_START; m <= programmes[year].lastStart; m++) {
    if (today <= addDays(isoDate(m), -JOIN_DAYS_BEFORE)) return m;
  }
  return null;
}

export function getQuote(plan: PlanKey, year: YearGroup, option: PaymentOption, now: Date): Quote | null {
  const start = nextStart(year, now);
  if (start === null) return null;
  const { lastMonth } = programmes[year];
  const total = lastMonth - start + 1;
  const { monthly } = plans[plan];
  const base = { plan, year, option, start: isoDate(start), end: addDays(isoDate(lastMonth + 1), -1) };

  if (option === "full") {
    // Paying in full, with one month free, is only for the February start.
    return start === FIRST_START ? { ...base, dueNow: monthly * (total - 1), monthsNow: total, later: [] } : null;
  }

  const monthsNow = Math.min(3, total);
  const later: LaterPayment[] = [];
  for (let paid = monthsNow; paid < total; paid += 3) {
    const months = Math.min(3, total - paid);
    later.push({ date: isoDate(start + paid), months, amount: monthly * months });
  }
  return { ...base, dueNow: monthly * monthsNow, monthsNow, later };
}

/** "£180 on 1 May 2027 and £60 on 1 August 2027" */
export const laterPaymentsText = (later: LaterPayment[]) =>
  later.map(({ amount, date }) => `${pounds(amount)} on ${longDate(date)}`).join(" and ");

/** Payments still to come. */
export const upcomingPayments = (later: LaterPayment[], now: number) => later.filter(({ date }) => chargeTime(date) > now);

/** If nothing more is paid, the place lasts until the day before the next payment was due. */
export const paidUntil = (upcoming: LaterPayment[], end: string) => (upcoming[0] ? addDays(upcoming[0].date, -1) : end);

/**
 * True from just before a payment is due until Stripe has finished taking it. Stripe
 * can hold a renewal for about an hour, and stopping then would not prevent the charge.
 */
export function paymentInProgress(
  later: LaterPayment[], now: number, latest: { created: number; status: string | null } | null,
): boolean {
  const due = later.findLast(({ date }) => chargeTime(date) - 300 <= now);
  if (!due) return false;
  const settled = latest && latest.created >= chargeTime(due.date) - 60 && latest.status !== "draft" && latest.status !== "open";
  return !settled;
}

/** Whether a plan that ended at this time stopped before its last day was over. */
export const endedEarly = (endedAt: number, end: string) => endedAt < chargeTime(addDays(end, 1)) - 3600;

const REMINDER_DAYS = 14;
/** The payment a family should be reminded about today, if any. */
export function paymentToRemind(later: LaterPayment[], reminded: string | undefined, now: Date): LaterPayment | null {
  const today = londonDate(now);
  const due = later.find(({ date }) => date > today && addDays(date, -REMINDER_DAYS) <= today);
  return due && due.date !== reminded ? due : null;
}
