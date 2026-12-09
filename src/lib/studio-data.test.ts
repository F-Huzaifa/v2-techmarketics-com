import { describe, expect, it } from "vitest";
import { contact, filterProjects } from "./studio-data";
import { inquirySchema } from "./inquiry-schema";

describe("Project and contact rules", () => {
  it("provides the supplied business email", () => {
    expect(contact.email).toBe("huzaifa@techmarketics.studio");
  });
  it("directs WhatsApp to the supplied phone", () => {
    expect(contact.whatsapp).toBe("https://wa.me/919043571021");
  });
  it("shows all six curated projects", () => {
    expect(filterProjects("All")).toHaveLength(6);
  });
  it("includes FinEdge in both web and graphic design", () => {
    expect(filterProjects("Web & App Dev").map((item) => item.id)).toContain("finedge");
    expect(filterProjects("Graphic Design").map((item) => item.id)).toContain("finedge");
  });
  it("includes Aura in both marketing and video editing", () => {
    expect(filterProjects("Digital Marketing").map((item) => item.id)).toContain("aura");
    expect(filterProjects("Video Editing").map((item) => item.id)).toContain("aura");
  });
  it("accepts multiple inquiry services", () => {
    const result = inquirySchema.parse({
      name: "Test Contact",
      email: "test@example.com",
      phone: "",
      services: ["Digital Marketing", "Video Editing"],
      budget: "Let’s discuss",
      details: "A website and launch campaign.",
      website: "",
    });
    expect(result.services).toEqual(["Digital Marketing", "Video Editing"]);
  });
});
