"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { crown } from "@/lib/constants";
import { getQuote, isPlan, yearGroups } from "@/lib/independent-study/schedule";
import { createCheckout, getStripe } from "@/lib/independent-study/stripe";

const schema = z.object({
  plan: z.string().refine(isPlan, "Choose a programme."),
  year: z.enum(yearGroups, "Choose a year group."),
  option: z.enum(["quarterly", "full"], "Choose how to pay."),
  parentName: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.email("Enter a valid email address.").max(254),
  childName: z.string().trim().min(2, "Enter your child’s name.").max(120),
  agree: z.literal(true, "Please agree to the terms to continue."),
  shownStart: z.string(),
  shownAmount: z.number(),
  company: z.string(),
});
export type JoinInput = z.input<typeof schema>;
export type JoinResult = { url: string } | { error: string; fieldErrors?: Record<string, string> };

const unavailable = { error: `We can’t take payments right now. Please email ${crown.email} and we’ll help you join.` };

export async function startCheckout(input: JoinInput): Promise<JoinResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { error: "Please check the highlighted fields.", fieldErrors };
  }
  const { plan, year, option, shownStart, shownAmount, company, ...joiner } = parsed.data;
  if (company || !isPlan(plan)) return unavailable;

  // Prices always come from our own rules. The page may have been open since an offer closed.
  const quote = getQuote(plan, year, option, new Date());
  if (!quote || quote.start !== shownStart || quote.dueNow !== shownAmount) {
    return { error: "The start date or price has changed. Please refresh the page to see the latest." };
  }

  const stripe = getStripe();
  if (!stripe) {
    console.error("Independent Study checkout is missing STRIPE_SECRET_KEY.");
    return unavailable;
  }
  const requestHeaders = await headers();
  const host = requestHeaders.get("host");
  const origin = process.env.VERCEL_ENV === "production" || !host
    ? crown.siteUrl
    : `${requestHeaders.get("x-forwarded-proto")?.split(",")[0] ?? "http"}://${host}`;
  try {
    return { url: await createCheckout(stripe, quote, joiner, origin) };
  } catch (error) {
    console.error("Independent Study checkout failed:", error);
    return unavailable;
  }
}
