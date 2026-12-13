import { workbookCourses } from "./catalogue";
import type { WorkbookCourse } from "./types";

export type { WorkbookCourse, WorkbookTopic } from "./types";
export { workbookCourses };

/** Bundle prices in pounds, from the "Prices and details" tab. */
export const BUNDLE_PRICES: Record<number, number> = { 1: 18, 2: 34, 3: 48, 4: 60 };
export const SINGLE_PRICE = BUNDLE_PRICES[1];
export const MAX_BUNDLE = 4;

/**
 * Total for any mix of topics. Up to 4 uses the bundle table; above 4,
 * every full set of 4 is charged at the 4-for price and the remainder at
 * its bundle price (e.g. 6 = £60 + £34).
 */
export function workbookTotal(count: number): number {
  if (count <= 0) return 0;
  const fullSets = Math.floor(count / MAX_BUNDLE);
  const remainder = count % MAX_BUNDLE;
  return fullSets * BUNDLE_PRICES[MAX_BUNDLE] + (remainder ? BUNDLE_PRICES[remainder] : 0);
}

export const WORKBOOK_DETAILS = [
  "Teacher-written",
  "40 pages",
  "Full-colour A4",
  "Exam-style questions with full answers",
];

/** Product covers supplied so far (1600 × 820 PNG: the dark top band of the workbook cover). Others fall back to a drawn cover. */
const COURSE_IMAGES: Record<string, string> = {
  "aqa-gcse-biology": "/images/workbooks/aqa-gcse-biology-cover.png",
  "edexcel-gcse-chemistry": "/images/workbooks/edexcel-gcse-chemistry-cover.png",
};

export function courseImage(slug: string): string | null {
  return COURSE_IMAGES[slug] ?? null;
}

export function getCourse(slug: string): WorkbookCourse | undefined {
  return workbookCourses.find((course) => course.slug === slug);
}

/** Topic range label for covers, e.g. "4.1–4.7" or "Topics 1–9". */
export function topicRange(course: WorkbookCourse): string {
  const first = course.topics[0]?.number ?? "";
  const last = course.topics[course.topics.length - 1]?.number ?? "";
  const word = first.match(/^([A-Za-z]+)\s+/)?.[1];
  const strip = (n: string) => n.replace(/^[A-Za-z]+\s+/, "");
  return `${word ? `${word}s ` : ""}${strip(first)}–${strip(last)}`;
}

/** Topics grouped by subject (Combined Science spans three). */
export function topicsBySubject(course: WorkbookCourse) {
  const groups = new Map<string, WorkbookCourse["topics"]>();
  for (const topic of course.topics) {
    const list = groups.get(topic.subject) ?? [];
    list.push(topic);
    groups.set(topic.subject, list);
  }
  return Array.from(groups, ([subject, topics]) => ({ subject, topics }));
}

/** Short board name for cards, e.g. "Edexcel" rather than "Pearson Edexcel". */
function shortBoard(board: string): string {
  return board.replace(/^Pearson\s+/, "");
}

/** Text for a course's small coloured cover panel. */
export function coursePanel(course: WorkbookCourse) {
  const multiSubject = new Set(course.topics.map((t) => t.subject)).size > 1;
  const tier = course.tier === "Foundation & Higher" ? "" : ` · ${course.tier}`;
  return {
    eyebrow: `${course.group === "Maths" ? shortBoard(course.examBoard) : course.examBoard} · ${course.specCode}${tier}`,
    title: course.qualification.replace(/^International GCSE/, "IGCSE").replace(/:\s*/, " "),
    count: `${course.topics.length} topic workbooks${multiSubject ? "" : ` · ${topicRange(course)}`}`,
  };
}

/** Everything a course card needs, without the topic list. */
export function catalogueCourse(course: WorkbookCourse) {
  return {
    slug: course.slug,
    name: course.name,
    board: course.examBoard,
    boardLine: `${course.examBoard} · ${course.specCode}`,
    group: course.group,
    summary: `${course.topics.length} topic workbooks · ${course.tier}`,
    panel: coursePanel(course),
  };
}
