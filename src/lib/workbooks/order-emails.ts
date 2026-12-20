import { brand } from "@/lib/brand";
import { crown } from "@/lib/constants";
import type { WorkbookCourse, WorkbookTopic } from "./types";
import type { Recommendation, WorkbookOrder } from "./order-schema";

export interface OrderEmailData {
  order: WorkbookOrder;
  course: WorkbookCourse;
  chosen: WorkbookTopic[];
  total: number;
}

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

const nl2br = (value: string) => escapeHtml(value).replace(/\n/g, "<br>");

function topicLine(course: WorkbookCourse, topic: WorkbookTopic): string {
  const multiSubject = new Set(course.topics.map((t) => t.subject)).size > 1;
  return `${multiSubject ? `${topic.subject} ` : ""}${topic.number} ${topic.name}${topic.separateOnly ? " (separate science only)" : ""}`;
}

function totalLine({ order, chosen, total }: OrderEmailData): string {
  const count = `${chosen.length} ${chosen.length === 1 ? "workbook" : "workbooks"}`;
  return `£${total} for ${count}${order.delivery === "post" ? ", plus postage at cost" : ""}`;
}

function deliveryLine(order: WorkbookOrder): string {
  return order.delivery === "collection" ? "Free collection in Leeds" : `Post (postage at cost) to:\n${order.address}`;
}

/** The order request sent to Crown. Replies go straight to the parent. */
export function crownOrderEmail(data: OrderEmailData): EmailContent {
  const { order, course, chosen } = data;
  const text = [
    `New workbook order request: ${course.name} (${course.specCode})`,
    "",
    `Workbooks (${chosen.length}):`,
    ...chosen.map((t) => `- ${topicLine(course, t)}`),
    "",
    `Total: ${totalLine(data)}`,
    "",
    ...(order.note ? [`Order note:\n${order.note}`, ""] : []),
    `Delivery: ${deliveryLine(order)}`,
    "",
    `Name: ${order.fullName}`,
    `Email: ${order.email}`,
    `Phone: ${order.phone}`,
    "",
    "Reply to this email to answer the parent directly. They have been sent a confirmation saying nothing has been charged yet.",
  ].join("\n");

  return {
    subject: `Workbook order: ${course.name} – ${order.fullName}`,
    text,
    html: `<pre style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
  };
}

/** The confirmation sent to the parent. Replies go to Crown. */
export function parentConfirmationEmail(data: OrderEmailData): EmailContent {
  const { order, course, chosen } = data;
  const firstName = order.fullName.split(/\s+/)[0] || order.fullName;
  const nextStep = `We'll be in touch to confirm your order${order.delivery === "post" ? ", the postage cost" : ""} and how to pay. Nothing has been charged yet.`;

  const text = [
    `Hi ${firstName},`,
    "",
    `Thank you for your workbook order request for ${course.name}. Here's what you asked for:`,
    "",
    ...chosen.map((t) => `- ${topicLine(course, t)}`),
    "",
    `Total: ${totalLine(data)}`,
    `Delivery: ${deliveryLine(order)}`,
    ...(order.note ? ["", `Your note: ${order.note}`] : []),
    "",
    nextStep,
    "",
    `Any questions? Just reply to this email, or call us on ${crown.phone}.`,
    "",
    "Crown Science Education",
    crown.siteUrl,
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:10px 0;border-top:1px solid ${brand.faint};color:${brand.muted};font-size:14px;width:96px;vertical-align:top">${label}</td>` +
    `<td style="padding:10px 0;border-top:1px solid ${brand.faint};color:${brand.ink};font-size:15px;vertical-align:top">${value}</td></tr>`;

  const topicsHtml = `<ul style="margin:0;padding-left:18px">${chosen.map((t) => `<li style="margin:2px 0">${escapeHtml(topicLine(course, t))}</li>`).join("")}</ul>`;

  const html = `<!doctype html>
<html lang="en-GB"><body style="margin:0;background:${brand.cream};font-family:Helvetica,Arial,sans-serif;color:${brand.ink}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${brand.cream};padding:24px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid ${brand.line};border-radius:16px">
<tr><td style="background:${brand.ink};border-radius:16px 16px 0 0;padding:24px 28px">
<p style="margin:0;color:${brand.gold};font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase">Crown Science Education</p>
<p style="margin:6px 0 0;color:#ffffff;font-family:Georgia,serif;font-size:24px;line-height:30px">We've got your workbook order</p>
</td></tr>
<tr><td style="padding:24px 28px 8px;font-size:16px;line-height:25px">
<p style="margin:0 0 12px">Hi ${escapeHtml(firstName)},</p>
<p style="margin:0 0 16px">Thank you for your workbook order request for <strong>${escapeHtml(course.name)}</strong>. Here's what you asked for:</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row("Workbooks", topicsHtml)}
${row("Total", `<strong>${escapeHtml(totalLine(data))}</strong>`)}
${row("Delivery", nl2br(deliveryLine(order)))}
${order.note ? row("Your note", nl2br(order.note)) : ""}
</table>
<p style="margin:20px 0 0;padding:14px 16px;background:${brand.mist};border-radius:12px;color:${brand.ink};font-size:15px">${escapeHtml(nextStep)}</p>
<p style="margin:20px 0 0">Any questions? Just reply to this email, or call us on <a href="${crown.phoneHref}" style="color:${brand.ink}">${crown.phone}</a>.</p>
<p style="margin:20px 0 24px">Crown Science Education</p>
</td></tr>
</table>
<p style="margin:16px 0 0;color:${brand.muted};font-size:12px"><a href="${crown.siteUrl}" style="color:${brand.muted}">${crown.siteUrl.replace("https://", "")}</a></p>
</td></tr></table>
</body></html>`;

  return { subject: `We've got your workbook order – ${course.name}`, text, html };
}

export function recommendationEmails(enquiry: Recommendation, course?: WorkbookCourse) {
  const request = [
    "Workbook recommendation request",
    "",
    `Parent or carer: ${enquiry.fullName}`,
    `Reply to: ${enquiry.email}`,
    ...(enquiry.school ? [`School: ${enquiry.school}`] : []),
    ...(course ? [`Course viewed: ${course.name} (${course.specCode})`] : []),
    "",
    "What the pupil finds difficult",
    enquiry.difficulty,
    "",
    "Reply to the parent with your recommendation. No order has been placed.",
  ].join("\n");

  // Keep the child's school and learning needs out of the acknowledgement.
  const confirmation = [
    "Thank you for asking us to help choose a workbook.",
    "We’ll review your request and email you our recommendation. You haven’t placed an order.",
    "You can reply to this email if you’d like to add anything.",
    "Crown Science Education",
  ].join("\n\n");

  const message = (subject: string, text: string): EmailContent => ({
    subject,
    text,
    html: `<div style="font-family:Arial,sans-serif;color:${brand.ink};line-height:1.6">${nl2br(text)}</div>`,
  });

  return {
    request: message("Workbook recommendation request", request),
    confirmation: message("We’ve received your workbook enquiry", confirmation),
  };
}
