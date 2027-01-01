"use server";

import { redirect } from "next/navigation";
import { managePage } from "@/lib/independent-study/manage-link";
import { cardPage, stopRenewals } from "@/lib/independent-study/stripe";
import { loadPlan } from "./plan";

const back = (result: string) => `/independent-study/manage?result=${result}`;

/** The open plan, if it is still the one this form was showing. Another tab may have opened a sibling's. */
async function planFor(form: FormData) {
  const plan = await loadPlan();
  return plan && plan.subscription.id === form.get("subscription") ? plan : null;
}

/** The emails follow from the webhook, which Stripe retries if one can't be sent. */
export async function stopPayments(form: FormData) {
  let result = "error";
  try {
    const plan = await planFor(form);
    if (plan?.stopped) {
      result = "stopped";
    } else if (plan?.processing) {
      result = "processing";
    } else if (plan?.upcoming.length && !plan.overdue) {
      await stopRenewals(plan.stripe, plan.subscription);
      result = "stopped";
    }
  } catch (error) {
    console.error("Stopping payments failed:", error);
  }
  redirect(back(result));
}

export async function changeCard(form: FormData) {
  let url = back("error");
  try {
    const plan = await planFor(form);
    if (plan && !plan.ended) url = await cardPage(plan.stripe, plan.customer.id, `${managePage()}?result=card`);
  } catch (error) {
    console.error("Opening the card page failed:", error);
  }
  redirect(url);
}
