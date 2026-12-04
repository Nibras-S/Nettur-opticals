import { z } from "zod";
export const enquiryTypes = [
  "Eyeglasses",
  "Sunglasses",
  "Contact Lenses",
  "Optical Lenses",
  "Eye Examination",
  "Lens Consultation",
  "General Enquiry",
] as const;
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Please use fewer than 100 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,25}$/, "Please enter a valid phone number.")
    .refine((v) => {
      const d = v.replace(/\D/g, "");
      return d.length >= 7 && d.length <= 15;
    }, "Please enter a valid phone number."),
  email: z.union([
    z.literal(""),
    z.email("Please enter a valid email address.").max(254),
  ]),
  type: z.enum(enquiryTypes, { error: "Please select an enquiry type." }),
  message: z
    .string()
    .trim()
    .min(10, "Please include at least 10 characters.")
    .max(2000, "Please keep your message under 2,000 characters."),
  consent: z.literal(true, {
    error: "Please agree so we can respond to your enquiry.",
  }),
  website: z.string().max(0, "Unable to send this enquiry.").optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;
