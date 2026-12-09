import { createServerFn } from "@tanstack/react-start";
import { inquirySchema } from "./inquiry-schema";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    // This deliberately public action only accepts bounded, validated inquiry fields.
    // Privileged access is limited to inserting one request; it never reads back personal data.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("project_inquiries").insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      services: data.services,
      budget: data.budget,
      details: data.details,
    });
    if (error) {
      console.error("Project inquiry save failed", error.code, error.message);
      throw new Error("Your request could not be saved. Please try again or contact us directly.");
    }
    return { saved: true };
  });
