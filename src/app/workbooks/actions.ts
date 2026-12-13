"use server";

import { crown } from "@/lib/constants";
import { getCourse, workbookTotal } from "@/lib/workbooks";
import { workbookOrderSchema, type WorkbookOrderInput } from "@/lib/workbooks/order-schema";

export type WorkbookOrderResult =
  | { success: true }
  | { success: false; error: string; fieldErrors?: Record<string, string> };

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

/**
 * Sends a workbook order request to Crown by email (Resend).
 * Needs RESEND_API_KEY, ORDER_EMAIL_FROM and ORDER_EMAIL_TO (comma-separated).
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

  const topicLines = chosen.map((t) => `${t.subject !== "Maths" ? `${t.subject} ` : ""}${t.number} ${t.name}${t.separateOnly ? " (separate science only)" : ""}`);
  const deliveryText = order.delivery === "collection" ? "Free collection in Leeds" : `Post (postage at cost) to:\n${order.address}`;

  const text = [
    `New workbook order request: ${course.name} (${course.specCode})`,
    "",
    `Workbooks (${chosen.length}):`,
    ...(topicLines.length ? topicLines.map((l) => `- ${l}`) : ["- None chosen"]),
    "",
    `Workbook total: £${total}${chosen.length ? "" : " (to be confirmed)"} plus postage if posted`,
    "",
    order.notSure ? `Not sure / school and struggles:\n${order.notSure}\n` : "",
    `Delivery: ${deliveryText}`,
    "",
    `Name: ${order.fullName}`,
    `Email: ${order.email}`,
    `Phone: ${order.phone}`,
  ].join("\n");

  const html = `<pre style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;white-space:pre-wrap">${escapeHtml(text)}</pre>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: order.email,
        subject: `Workbook order: ${course.name} – ${order.fullName}`,
        text,
        html,
      }),
    });
    if (!response.ok) {
      console.error("Resend rejected workbook order email:", response.status, await response.text().catch(() => ""));
      return { success: false, error: `Sorry, your order could not be sent. Please try again or email ${crown.email}.` };
    }
  } catch (error) {
    console.error("Error sending workbook order email:", error);
    return { success: false, error: `Sorry, your order could not be sent. Please try again or email ${crown.email}.` };
  }

  return { success: true };
}
