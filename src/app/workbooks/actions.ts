"use server";

import type { ZodError } from "zod";
import { crown } from "@/lib/constants";
import { getCourse, workbookTotal } from "@/lib/workbooks";
import {
  recommendationSchema, workbookOrderSchema, type RecommendationInput, type WorkbookOrderInput,
} from "@/lib/workbooks/order-schema";
import {
  crownOrderEmail, parentConfirmationEmail, recommendationEmails, type EmailContent,
} from "@/lib/workbooks/order-emails";

type RequestResult =
  | { success: true }
  | { success: false; error: string; fieldErrors?: Record<string, string>; emailUnavailable?: boolean };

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
  if (enquiry.courseSlug && !course) {
    return { success: false, error: "That course could not be found. Please refresh and try again." };
  }

  return sendWorkbookEmails(enquiry.email, recommendationEmails(enquiry, course));
}

export async function submitWorkbookOrder(input: WorkbookOrderInput): Promise<RequestResult> {
  const parsed = workbookOrderSchema.safeParse(input);
  if (!parsed.success) return invalidFields(parsed.error);
  const order = parsed.data;
  if (order.company) return { success: true };

  const course = getCourse(order.courseSlug);
  if (!course) return { success: false, error: "That course could not be found. Please refresh and try again." };

  const chosen = course.topics.filter((topic) => order.topicIds.includes(topic.id));
  if (chosen.length !== new Set(order.topicIds).size) {
    return { success: false, error: "Please choose topics from this course and try again." };
  }
  const data = { order, course, chosen, total: workbookTotal(chosen.length) };
  return sendWorkbookEmails(order.email, {
    request: crownOrderEmail(data),
    confirmation: parentConfirmationEmail(data),
  });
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
    return { success: false, emailUnavailable: true, error: `Online requests are unavailable. Please email ${crown.email}.` };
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
    return { success: false, error: `Your request could not be sent. Please try again or email ${crown.email}.` };
  }

  // A failed confirmation must not prompt the parent to submit a duplicate.
  try {
    await send([parentEmail], to[0], confirmation);
  } catch (error) {
    console.error("Workbook confirmation to parent failed:", error);
  }
  return { success: true };
}
