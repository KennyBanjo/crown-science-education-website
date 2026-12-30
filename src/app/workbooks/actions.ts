"use server";

import { getCourse } from "@/lib/workbooks";
import { products, topicQuantities } from "@/lib/workbooks/pricing";
import type { ZodError } from "zod";
import {
  recommendationSchema, workbookOrderSchema, type RecommendationInput, type WorkbookOrderInput,
} from "@/lib/workbooks/order-schema";
import { orderEmails, recommendationEmails } from "@/lib/workbooks/order-emails";
import { sendCrownRequest } from "@/lib/send-crown-request";

type RequestResult =
  | { success: true }
  | { success: false; error: string; fieldErrors?: Record<string, string> };

function invalidFields(error: ZodError): RequestResult {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    fieldErrors[key] ??= issue.message;
  }
  return { success: false, error: "Please check the highlighted fields.", fieldErrors };
}

export async function submitWorkbookRecommendation(input: RecommendationInput): Promise<RequestResult> {
  const parsed = recommendationSchema.safeParse(input);
  if (!parsed.success) return invalidFields(parsed.error);
  const enquiry = parsed.data;
  if (enquiry.company) return { success: true };

  const course = enquiry.courseSlug ? getCourse(enquiry.courseSlug) : undefined;
  if (enquiry.courseSlug && !course) return { success: false, error: "Please refresh and check the course." };
  return sendCrownRequest(enquiry.email, recommendationEmails(enquiry, course));
}

export async function submitWorkbookOrder(input: WorkbookOrderInput): Promise<RequestResult> {
  const parsed = workbookOrderSchema.safeParse(input);
  if (!parsed.success) return invalidFields(parsed.error);
  const order = parsed.data;
  if (order.company) return { success: true };

  // Resolve the catalogue on the server so quantities, prices and email details agree.
  if (order.selection) {
    const { slug, choices } = order.selection;
    const course = getCourse(slug);
    const counts = topicQuantities(choices);
    if (!course || !choices.length || new Set(choices.map((item) => item.topicId)).size !== choices.length
      || products.some(({ key }) => order[key] !== counts[key])) {
      return { success: false, error: "Please check the selected topics and formats." };
    }
    const details = [`${course.name} (${course.specCode}) · ${course.tier}`];
    for (const { topicId, format } of choices) {
      const topic = course.topics.find((item) => item.id === topicId);
      if (!topic) return { success: false, error: "Please choose topics from this course." };
      const product = products.find((item) => item.key === format)!;
      details.push(`${topic.subject} · ${topic.number} ${topic.name}${topic.separateOnly ? " (separate science only)" : ""} — ${product.name}`);
    }
    if (order.details) details.push("", order.details);
    order.details = details.join("\n");
  }

  return sendCrownRequest(order.email, orderEmails(order));
}
