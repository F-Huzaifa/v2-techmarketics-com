import { z } from "zod";
export const inquiryServices = [
  "Digital Marketing",
  "Web / App Development",
  "Graphic Design",
  "Video Editing",
  "Full Brand & Growth Package",
] as const;
export const inquiryBudgets = [
  "Under ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000 – ₹5,00,000",
  "₹5,00,000+",
  "Let’s discuss",
] as const;
export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.email("Please enter a valid work email.").max(254),
  phone: z.string().trim().max(30),
  services: z.array(z.enum(inquiryServices)).min(1, "Choose at least one service.").max(5),
  budget: z.enum(inquiryBudgets),
  details: z.string().trim().min(10, "Tell us a little more about your project.").max(5000),
  website: z.string().max(0, "Submission could not be accepted."),
});
export type InquiryInput = z.infer<typeof inquirySchema>;
