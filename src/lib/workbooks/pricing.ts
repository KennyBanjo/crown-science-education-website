// All amounts are in pence, including the discounted totals for printed copies.
export const maxQuantity = 60;
const lessonPrice = 199;
const unitPrice = 599;
export const printPrices = [0, 1800, 3400, 4800, 6000] as const;
export const products = [
  {
    key: "lessons",
    name: "Single lesson PDF",
    detail: "One 45-minute lesson on part of a topic, with answers. Sent by email.",
    option: "Lesson PDF · 45 min",
    price: lessonPrice,
  },
  {
    key: "units",
    name: "Unit booklet PDF",
    detail: "40 pages of exam-style questions and full answers on the whole topic. Sent by email.",
    option: "Unit PDF · 40 pages",
    price: unitPrice,
  },
  {
    key: "printed",
    name: "Printed booklet",
    detail: "The same 40-page unit printed in full colour on A4. We charge postage at cost.",
    option: "A4 print · 40 pages",
    price: printPrices[1],
  },
] as const;

export type Format = (typeof products)[number]["key"];
export type Quantities = Record<Format, number>;
export type TopicChoice = { topicId: string; format: Format };

export function topicQuantities(choices: TopicChoice[]): Quantities {
  const counts = { lessons: 0, units: 0, printed: 0 };
  for (const choice of choices) counts[choice.format]++;
  return counts;
}

export function pounds(pence: number) {
  return "£" + (pence / 100).toFixed(pence % 100 ? 2 : 0);
}

export function orderTotal({ lessons, units, printed }: Quantities) {
  const bundle = printPrices.length - 1;
  return lessons * lessonPrice + units * unitPrice
    + Math.floor(printed / bundle) * printPrices[bundle] + printPrices[printed % bundle];
}
