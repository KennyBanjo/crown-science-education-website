import { z } from "zod";
import { maxQuantity } from "./pricing";

const contact = z.object({
  fullName: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().min(1, "Please enter your email").email("Please enter a valid email address").max(254),
  /** Honeypot: real visitors never see or fill this. */
  company: z.string().max(200).optional().default(""),
});

const courseSlug = z.string().trim().min(1).max(120);

export const recommendationSchema = contact.extend({
  courseSlug: courseSlug.optional(),
  school: z.string().trim().max(160).optional().default(""),
  difficulty: z.string().trim().min(1, "Please enter your question.").max(1000, "Please keep this under 1000 characters."),
});

const quantity = z.number().int().min(0).max(maxQuantity);

export const workbookOrderSchema = contact.extend({
  lessons: quantity,
  units: quantity,
  printed: quantity,
  selection: z.object({
    slug: courseSlug,
    choices: z.array(z.object({
      topicId: z.string().min(1).max(200),
      format: z.enum(["lessons", "units", "printed"]),
    })).max(maxQuantity),
  }).optional(),
  details: z.string().trim().max(1000),
  address: z.string().trim().max(500).optional().default(""),
}).refine((data) => data.details || (data.selection && !data.lessons), {
  message: "Please tell us which lesson or topic you need.", path: ["details"],
}).refine((data) => data.lessons + data.units + data.printed > 0, {
  message: "Choose at least one lesson or booklet.", path: ["quantities"],
}).refine((data) => !data.printed || data.address.length >= 10, {
  message: "Please enter a full postal address with postcode.", path: ["address"],
});

export type WorkbookOrderInput = z.input<typeof workbookOrderSchema>;
export type WorkbookOrder = z.output<typeof workbookOrderSchema>;
export type RecommendationInput = z.input<typeof recommendationSchema>;
export type Recommendation = z.output<typeof recommendationSchema>;
