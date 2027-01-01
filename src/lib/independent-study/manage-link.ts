import { createHmac, timingSafeEqual } from "node:crypto";
import { crown } from "@/lib/constants";

function sign(subscription: string): string {
  const secret = process.env.MANAGE_LINK_SECRET;
  if (!secret) throw new Error("Independent Study is missing MANAGE_LINK_SECRET.");
  return createHmac("sha256", secret).update(`manage:${subscription}`).digest("base64url");
}

export const manageToken = (subscription: string) => `${subscription}.${sign(subscription)}`;

const siteUrl = () => (process.env.VERCEL_ENV === "production" ? crown.siteUrl : process.env.SITE_URL ?? crown.siteUrl);
export const MANAGE_COOKIE = "crown_manage_plan";
export const managePage = () => `${siteUrl()}/independent-study/manage`;
/** The private link in a parent's emails. Whoever holds it can manage that plan. */
export const manageLink = (subscription: string) => `${managePage()}/open?plan=${manageToken(subscription)}`;

/** The subscription a link is for, or null if the link isn't one of ours. */
export function readToken(token: unknown): string | null {
  if (typeof token !== "string") return null;
  const match = /^(sub_\w{5,100})\.([\w-]{43})$/.exec(token);
  if (!match) return null;
  return timingSafeEqual(Buffer.from(match[2]), Buffer.from(sign(match[1]))) ? match[1] : null;
}
