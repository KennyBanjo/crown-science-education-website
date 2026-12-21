import { z } from "zod";

const contact = z.object({
  fullName: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().min(1, "Please enter your email").email("Please enter a valid email address").max(254),
  /** Honeypot: real visitors never see or fill this. */
  company: z.string().max(200).optional().default(""),
});

export const recommendationSchema = contact.extend({
  courseSlug: z.string().min(1).optional(),
  school: z.string().trim().max(160).optional().default(""),
  difficulty: z.string().trim().min(1, "Tell us which subject or topic your child finds difficult.").max(1000, "Please keep this under 1000 characters."),
});

export const workbookOrderSchema = contact
  .extend({
    courseSlug: z.string().min(1),
    topicIds: z.array(z.string()).min(1, "Choose at least one topic to order a workbook.").max(60),
    note: z.string().trim().max(1000, "Please keep this under 1000 characters").optional().default(""),
    phone: z
      .string()
      .trim()
      .min(1, "Please enter your phone number")
      .regex(/^[\d\s\-+()]{7,20}$/, "Please enter a valid phone number"),
    delivery: z.enum(["collection", "post"], { message: "Please choose collection or post" }),
    address: z.string().trim().max(500).optional().default(""),
  })
  .refine((data) => data.delivery !== "post" || data.address.length >= 10, {
    message: "Please enter a full postal address",
    path: ["address"],
  });

export type WorkbookOrderInput = z.input<typeof workbookOrderSchema>;
export type WorkbookOrder = z.output<typeof workbookOrderSchema>;
export type RecommendationInput = z.input<typeof recommendationSchema>;
export type Recommendation = z.output<typeof recommendationSchema>;
