"use server";

import { getCourse } from "@/lib/workbooks";
import { products, topicQuantities } from "@/lib/workbooks/pricing";
import type { ZodError } from "zod";
import {
  recommendationSchema, workbookOrderSchema, type RecommendationInput, type WorkbookOrderInput,
} from "@/lib/workbooks/order-schema";
import {
  orderEmails, recommendationEmails, type EmailContent,
} from "@/lib/workbooks/order-emails";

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
  return sendWorkbookEmails(enquiry.email, recommendationEmails(enquiry, course));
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

  return sendWorkbookEmails(order.email, orderEmails(order));
}

// Crown must receive the request before we acknowledge it to the parent.
async function sendWorkbookEmails(
  parentEmail: string,
  { request, confirmation }: { request: EmailContent; confirmation: EmailContent },
): Promise<RequestResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_EMAIL_FROM;
  const to = process.env.ORDER_EMAIL_TO?.split(",").map((s) => s.trim()).filter(Boolean);
  if (!apiKey || !from || !to?.length) {
    console.error("Workbook delivery is missing RESEND_API_KEY, ORDER_EMAIL_FROM or ORDER_EMAIL_TO.");
    return { success: false, error: "We can’t accept requests right now. Please try again later." };
  }

  const send = async (recipients: string[], replyTo: string, content: EmailContent) => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: recipients, reply_to: replyTo, ...content }),
    });
    if (!response.ok) throw new Error(`Resend returned ${response.status}`);
  };

  try {
    await send(to, parentEmail, request);
  } catch (error) {
    console.error("Workbook request to Crown failed:", error);
    return { success: false, error: "We couldn’t send your request. Please try again." };
  }

  // A failed confirmation must not prompt the parent to submit a duplicate.
  try {
    await send([parentEmail], to[0], confirmation);
  } catch (error) {
    console.error("Workbook confirmation to parent failed:", error);
  }
  return { success: true };
}
