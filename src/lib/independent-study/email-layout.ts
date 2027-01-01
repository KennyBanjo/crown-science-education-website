import { brand } from "@/lib/brand";
import { crown } from "@/lib/constants";

/** One piece of an email. Each is written once and appears in both the branded and plain-text versions. */
export type Block =
  | { p: string }
  | { heading: string }
  | { rows: [label: string, value: string][] }
  | { button: string; href: string }
  | { note: string; link?: { label: string; href: string } };

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

const serif = "'Libre Baskerville',Georgia,'Times New Roman',serif";
const sans = "Outfit,Helvetica,Arial,sans-serif";

function blockHtml(block: Block): string {
  if ("p" in block) return `<p style="margin:0 0 16px">${escapeHtml(block.p)}</p>`;
  if ("heading" in block) {
    return `<h2 style="margin:32px 0 12px;font-family:${serif};font-size:19px;line-height:26px;font-weight:normal;color:${brand.ink}">${escapeHtml(block.heading)}</h2>`;
  }
  if ("rows" in block) {
    const cell = `padding:12px 0;border-top:1px solid ${brand.faint};vertical-align:top;font-size:16px;line-height:24px`;
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;border-bottom:1px solid ${brand.faint}">${block.rows
      .map(([label, value]) =>
        `<tr><td style="${cell};padding-right:16px;color:${brand.muted}">${escapeHtml(label)}</td>` +
        `<td align="right" style="${cell};color:${brand.ink};font-weight:bold">${escapeHtml(value)}</td></tr>`)
      .join("")}</table>`;
  }
  if ("button" in block) {
    return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px"><tr><td bgcolor="${brand.gold}" style="background:${brand.gold};border-radius:8px">` +
      `<a href="${escapeHtml(block.href)}" style="display:inline-block;padding:14px 24px;color:${brand.ink};font-size:16px;line-height:20px;font-weight:bold;text-decoration:none">${escapeHtml(block.button)}</a></td></tr></table>`;
  }
  const link = block.link
    ? ` <a href="${escapeHtml(block.link.href)}" style="color:${brand.ink};text-decoration:underline">${escapeHtml(block.link.label)}</a>`
    : "";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 20px"><tr><td bgcolor="${brand.mist}" style="background:${brand.mist};border-radius:8px;padding:16px 18px;font-size:15px;line-height:23px;color:${brand.ink}">${escapeHtml(block.note)}${link}</td></tr></table>`;
}

function blockText(block: Block): string {
  if ("p" in block) return block.p;
  if ("heading" in block) return block.heading;
  if ("rows" in block) return block.rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  if ("button" in block) return `${block.button}: ${block.href}`;
  return block.note + (block.link ? `\n${block.link.label}: ${block.link.href}` : "");
}

interface Content {
  subject: string;
  title: string;
  /** The line an inbox shows beside the subject. */
  preview: string;
  blocks: Block[];
}

/** An email to a parent. */
export function parentEmail({ parentName, blocks, ...content }: Content & { parentName: string }) {
  return layout({ ...content, blocks: [{ p: `Dear ${parentName},` }, ...blocks] }, {
    text: `Any questions? Reply to this email or call ${crown.phone}.\n\nCrown Science Education`,
    html: `Any questions? Reply to this email or call <a href="${crown.phoneHref}" style="color:${brand.ink}">${crown.phone}</a>.<br>
Crown Science Education, <a href="${crown.siteUrl}" style="color:${brand.ink}">${crown.siteUrl.replace("https://www.", "")}</a>`,
  });
}

/** An alert to Crown. Replies go to the parent. */
export function crownEmail(content: Content) {
  const footer = "Reply to this email to write to the parent.";
  return layout(content, { text: footer, html: footer });
}

function layout({ subject, title, preview, blocks }: Content, footer: { text: string; html: string }) {
  const text = [...blocks.map(blockText), footer.text].join("\n\n");

  const html = `<!doctype html>
<html lang="en-GB"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${brand.mist};font-family:${sans};color:${brand.ink}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${brand.mist}" style="background:${brand.mist}">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" style="max-width:600px;background:#FFFFFF;border-top:6px solid ${brand.gold}">
<tr><td style="padding:28px 28px 0">
<a href="${crown.siteUrl}" style="text-decoration:none;color:${brand.ink}"><img src="${crown.siteUrl}/images/crown-logo.png" width="150" height="75" alt="Crown Science Education" style="display:block;border:0;width:150px;height:auto;font-family:${serif};font-size:20px"></a>
</td></tr>
<tr><td style="padding:28px 28px 12px;font-family:${sans};font-size:17px;line-height:26px;color:${brand.ink}">
<h1 style="margin:0 0 20px;font-family:${serif};font-size:27px;line-height:36px;font-weight:normal;color:${brand.ink}">${escapeHtml(title)}</h1>
${blocks.map(blockHtml).join("\n")}
</td></tr>
<tr><td style="padding:20px 28px 28px;border-top:1px solid ${brand.faint};font-family:${sans};font-size:15px;line-height:23px;color:${brand.muted}">
${footer.html}
</td></tr>
</table>
</td></tr></table>
</body></html>`;

  return { subject, text, html };
}
