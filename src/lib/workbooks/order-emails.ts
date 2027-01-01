import { brand } from "@/lib/brand";
import { crown } from "@/lib/constants";
import { orderTotal, pounds, products } from "./pricing";
import type { WorkbookCourse } from "./types";
import type { Recommendation, WorkbookOrder } from "./order-schema";

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

const nl2br = (value: string) => escapeHtml(value).replace(/\n/g, "<br>");

export function orderEmails(order: WorkbookOrder) {
  const items = products.filter(({ key }) => order[key] > 0)
    .map(({ name, key }) => `${order[key]} × ${name}`);
  const total = pounds(orderTotal(order)) + (order.printed ? " plus postage at cost" : "");
  const delivery = [
    ...(order.lessons || order.units ? ["Taiwo will email the PDFs."] : []),
    ...(order.printed ? [`Post printed booklets to:\n${order.address}`] : []),
  ].join("\n");
  const summary = [
    ...items, "", order.details, "", `Total: ${total}`, delivery,
  ].join("\n");
  const request = [
    "Booklets and lessons", "", summary, "",
    `Name: ${order.fullName}`, `Email: ${order.email}`, "",
    "Reply to confirm the order and arrange payment. Nothing has been charged.",
  ].join("\n");
  const firstName = order.fullName.split(/\s+/)[0];
  const nextStep = `We’ll confirm your order${order.printed ? ", the postage cost" : ""} and how to pay by email. Nothing has been charged yet.`;
  const text = [
    `Hi ${firstName},`, "Thank you for your order request.", summary, nextStep,
    "Any questions? Just reply to this email.", "Crown Science Education",
  ].join("\n\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:10px 0;border-top:1px solid ${brand.faint};color:${brand.muted};font-size:14px;width:96px;vertical-align:top">${label}</td>` +
    `<td style="padding:10px 0;border-top:1px solid ${brand.faint};color:${brand.ink};font-size:15px;vertical-align:top">${value}</td></tr>`;

  const html = `<!doctype html>
<html lang="en-GB"><body style="margin:0;background:${brand.cream};font-family:Helvetica,Arial,sans-serif;color:${brand.ink}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${brand.cream};padding:24px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid ${brand.line};border-radius:16px">
<tr><td style="background:${brand.ink};border-radius:16px 16px 0 0;padding:24px 28px">
<p style="margin:0;color:${brand.gold};font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase">Crown Science Education</p>
<p style="margin:6px 0 0;color:#ffffff;font-family:Georgia,serif;font-size:24px;line-height:30px">We’ve received your order request</p>
</td></tr>
<tr><td style="padding:24px 28px 8px;font-size:16px;line-height:25px">
<p style="margin:0 0 12px">Hi ${escapeHtml(firstName)},</p>
<p style="margin:0 0 16px">Thank you for your order request.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row("Order", items.map(escapeHtml).join("<br>"))}
${row("Details", nl2br(order.details))}
${row("Total", `<strong>${escapeHtml(total)}</strong>`)}
${row("Delivery", nl2br(delivery))}
</table>
<p style="margin:20px 0 0;padding:14px 16px;background:${brand.mist};border-radius:12px;color:${brand.ink};font-size:15px">${escapeHtml(nextStep)}</p>
<p style="margin:20px 0 0">Any questions? Just reply to this email, or call us on <a href="${crown.phoneHref}" style="color:${brand.ink}">${crown.phone}</a>.</p>
<p style="margin:20px 0 24px">Crown Science Education</p>
</td></tr>
</table>
<p style="margin:16px 0 0;color:${brand.muted};font-size:12px"><a href="${crown.siteUrl}" style="color:${brand.muted}">${crown.siteUrl.replace("https://", "")}</a></p>
</td></tr></table>
</body></html>`;

  return {
    request: message("Order request – booklets and lessons", request),
    confirmation: { subject: "Your Crown order request", text, html },
  };
}

function message(subject: string, text: string): EmailContent {
  return { subject, text, html: `<div style="font-family:Arial,sans-serif;color:${brand.ink};line-height:1.6">${nl2br(text)}</div>` };
}

export function recommendationEmails(enquiry: Recommendation, course?: WorkbookCourse) {
  const request = [
    `Parent or carer: ${enquiry.fullName}`,
    `Reply to: ${enquiry.email}`,
    ...(enquiry.school ? [`School: ${enquiry.school}`] : []),
    ...(course ? [`Course: ${course.name} (${course.specCode})`] : []),
    "", enquiry.difficulty,
  ].join("\n");

  // Keep the child's school and learning needs out of the acknowledgement.
  return {
    request: message("Crown enquiry – booklets and lessons", request),
    confirmation: message("We’ve received your enquiry", [
      "Thank you for getting in touch. We’ll reply by email.",
      "You haven’t placed an order. You can reply to this email to add anything.",
      "Crown Science Education",
    ].join("\n\n")),
  };
}
