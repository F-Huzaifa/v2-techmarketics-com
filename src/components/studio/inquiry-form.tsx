import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inquiryServices, inquiryBudgets, inquirySchema } from "@/lib/inquiry-schema";
import { submitInquiry } from "@/lib/inquiry.functions";

export function InquiryForm() {
  const [chosen, setChosen] = useState<(typeof inquiryServices)[number][]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "saved">("idle");
  const [error, setError] = useState("");
  const send = useServerFn(submitInquiry);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const parsed = inquirySchema.safeParse({
      name: values.get("name"),
      email: values.get("email"),
      phone: values.get("phone"),
      services: chosen,
      budget: values.get("budget"),
      details: values.get("details"),
      website: values.get("website"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your project details.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      await send({ data: parsed.data });
      setStatus("saved");
      form.reset();
      setChosen([]);
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : "Your request could not be saved. Please try again.",
      );
      setStatus("idle");
    }
  }
  return (
    <form className="inquiry-form" onSubmit={submit}>
      <div className="form-row">
        <label className="form-field">
          <span>Full name *</span>
          <input
            name="name"
            placeholder="Your name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            disabled={status === "sending"}
          />
        </label>
        <label className="form-field">
          <span>Work email *</span>
          <input
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
            maxLength={254}
            disabled={status === "sending"}
          />
        </label>
      </div>
      <label className="form-field">
        <span>Phone / WhatsApp number</span>
        <input
          name="phone"
          type="tel"
          placeholder="+91 Your phone number"
          autoComplete="tel"
          maxLength={30}
          disabled={status === "sending"}
        />
      </label>
      <fieldset>
        <legend className="services-label">What can we help you with? *</legend>
        <div className="service-options">
          {inquiryServices.map((service) => (
            <Button
              type="button"
              key={service}
              variant="filter"
              aria-pressed={chosen.includes(service)}
              disabled={status === "sending"}
              onClick={() => {
                setChosen((current) =>
                  current.includes(service)
                    ? current.filter((item) => item !== service)
                    : [...current, service],
                );
                setStatus("idle");
              }}
            >
              {chosen.includes(service) && <span className="filter-dot" />}
              {service}
            </Button>
          ))}
        </div>
      </fieldset>
      <label className="form-field">
        <span>Estimated budget *</span>
        <select name="budget" required defaultValue="" disabled={status === "sending"}>
          <option value="" disabled>
            Select your budget range
          </option>
          {inquiryBudgets.map((budget) => (
            <option key={budget}>{budget}</option>
          ))}
        </select>
      </label>
      <label className="form-field">
        <span>A little about your project *</span>
        <textarea
          name="details"
          placeholder="What are you building? Tell us about your goals, timeline, and what success looks like."
          required
          minLength={10}
          maxLength={5000}
          disabled={status === "sending"}
        />
      </label>
      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <Button
        type="submit"
        variant="studio"
        className="form-submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending your request…" : "Let’s Build Something Great"}
        {status === "sending" ? <LoaderCircle className="animate-spin" /> : <ArrowUpRight />}
      </Button>
      {error && (
        <p className="text-destructive text-xs mt-3" role="alert">
          {error}
        </p>
      )}
      {status === "saved" && (
        <div className="form-confirmation" role="status">
          <CheckCircle2 />
          <div>
            <strong>Your project request is saved.</strong>Thank you for reaching out to Tech
            Marketics. We look forward to exploring what’s next.
          </div>
        </div>
      )}
      <p className="form-footnote">
        Your details stay private and are used only to discuss your project.
      </p>
    </form>
  );
}
