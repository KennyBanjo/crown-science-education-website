import { z } from "zod";

export const workbookOrderSchema = z
  .object({
    courseSlug: z.string().min(1),
    topicIds: z.array(z.string()).max(60),
    notSure: z.string().trim().max(1000, "Please keep this under 1000 characters").optional().default(""),
    fullName: z.string().trim().min(1, "Please enter your full name").max(120),
    email: z.string().trim().min(1, "Please enter your email").email("Please enter a valid email address"),
    phone: z
      .string()
      .trim()
      .min(1, "Please enter your phone number")
      .regex(/^[\d\s\-+()]{7,20}$/, "Please enter a valid phone number"),
    delivery: z.enum(["collection", "post"], { message: "Please choose collection or post" }),
    address: z.string().trim().max(500).optional().default(""),
    /** Honeypot: real visitors never see or fill this. */
    company: z.string().max(200).optional().default(""),
  })
  .refine((data) => data.topicIds.length > 0 || data.notSure.length > 0, {
    message: "Choose at least one topic, or tell us what your child is struggling with",
    path: ["topicIds"],
  })
  .refine((data) => data.delivery !== "post" || data.address.length >= 10, {
    message: "Please enter a full postal address",
    path: ["address"],
  });

export type WorkbookOrderInput = z.input<typeof workbookOrderSchema>;
export type WorkbookOrder = z.output<typeof workbookOrderSchema>;
