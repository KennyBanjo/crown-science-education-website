"use server";

import { crown } from "@/lib/constants";
import { getCourse, workbookTotal } from "@/lib/workbooks";
import { workbookOrderSchema, type WorkbookOrderInput } from "@/lib/workbooks/order-schema";
import { crownOrderEmail, parentConfirmationEmail } from "@/lib/workbooks/order-emails";

export type WorkbookOrderResult =
  | { success: true }
  | { success: false; error: string; fieldErrors?: Record<string, string> };

/**
 * Sends a workbook order request to Crown by email (Resend), then a
 * confirmation to the parent. Needs RESEND_API_KEY, ORDER_EMAIL_FROM and
 * ORDER_EMAIL_TO (comma-separated; the first address gets parents' replies).
 */
export async function submitWorkbookOrder(input: WorkbookOrderInput): Promise<WorkbookOrderResult> {
  const parsed = workbookOrderSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return { success: false, error: "Please check the highlighted fields.", fieldErrors };
  }
  const order = parsed.data;

  // Honeypot filled: pretend success, send nothing.
  if (order.company) return { success: true };

  const course = getCourse(order.courseSlug);
  if (!course) return { success: false, error: "That course could not be found. Please refresh and try again." };

  // Only accept topics that belong to this course, in catalogue order.
  const chosen = course.topics.filter((topic) => order.topicIds.includes(topic.id));
  const total = workbookTotal(chosen.length);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_EMAIL_FROM;
  const to = process.env.ORDER_EMAIL_TO?.split(",").map((s) => s.trim()).filter(Boolean);
  if (!apiKey || !from || !to?.length) {
    console.error("Workbook order email is not configured (RESEND_API_KEY / ORDER_EMAIL_FROM / ORDER_EMAIL_TO).");
    return {
      success: false,
      error: `Online ordering is not available just yet. Please email your order to ${crown.email} and we will reply with the total.`,
    };
  }

  const data = { order, course, chosen, total };
  const send = async (email: { from: string; to: string[]; reply_to: string; subject: string; text: string; html: string }) => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(email),
    });
    if (!response.ok) {
      throw new Error(`Resend ${response.status}: ${await response.text().catch(() => "")}`);
    }
  };

  // 1. The order to Crown. If this fails, the order has not been placed.
  try {
    await send({ from, to, reply_to: order.email, ...crownOrderEmail(data) });
  } catch (error) {
    console.error("Workbook order email to Crown failed:", error);
    return { success: false, error: `Sorry, your order could not be sent. Please try again or email ${crown.email}.` };
  }

  // 2. Confirmation to the parent. The order is already with Crown, so a failure here is logged, not shown.
  try {
    await send({ from, to: [order.email], reply_to: to[0], ...parentConfirmationEmail(data) });
  } catch (error) {
    console.error("Workbook order confirmation to parent failed:", error);
  }

  return { success: true };
}
