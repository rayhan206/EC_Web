"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { FormEvent, useState } from "react";
import { z } from "zod";

const inquirySchema = z.object({
  inquiryType: z.enum(["pitch", "incubation", "partnership"]),
  name: z.string().trim().min(2, "Enter your name."),
  email: z.email("Enter a valid email address."),
  summary: z
    .string()
    .trim()
    .min(20, "Add at least 20 characters so the team can route this well."),
});

type FormState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success" };

export function ContactSection(): React.JSX.Element {
  const [formState, setFormState] = useState<FormState>({ status: "idle" });

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = inquirySchema.safeParse({
      inquiryType: formData.get("inquiryType"),
      name: formData.get("name"),
      email: formData.get("email"),
      summary: formData.get("summary"),
    });

    if (!result.success) {
      setFormState({
        status: "error",
        message: result.error.issues[0]?.message ?? "Check the form.",
      });
      return;
    }

    event.currentTarget.reset();
    setFormState({ status: "success" });
  }

  return (
    <section className="scroll-mt-24 py-24" id="contact">
      <div className="site-shell grid gap-16 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="section-eyebrow">Contact and founder intake</p>
          <h2 className="mt-5 text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">
            Start with the
            <br />
            right conversation.
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-[var(--text-muted)]">
            This is a demonstration intake flow. Production submission requires
            approved eligibility, confidentiality, response-time and privacy
            wording.
          </p>
        </div>

        <form
          className="border-t border-white/25 pt-8"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="field-label sm:col-span-2">
              What do you need?
              <select
                className="field-control"
                defaultValue="pitch"
                name="inquiryType"
              >
                <option value="pitch">Present your pitch</option>
                <option value="incubation">Request incubation support</option>
                <option value="partnership">Discuss a partnership</option>
              </select>
            </label>
            <label className="field-label">
              Name
              <input
                autoComplete="name"
                className="field-control"
                name="name"
                type="text"
              />
            </label>
            <label className="field-label">
              Email
              <input
                autoComplete="email"
                className="field-control"
                name="email"
                type="email"
              />
            </label>
            <label className="field-label sm:col-span-2">
              Short summary
              <textarea
                className="field-control min-h-32 resize-y"
                name="summary"
              />
            </label>
          </div>

          {formState.status === "error" ? (
            <p className="mt-5 text-sm text-[#ff9d6e]" role="alert">
              {formState.message}
            </p>
          ) : null}
          {formState.status === "success" ? (
            <p className="mt-5 text-sm text-[var(--yellow)]" role="status">
              Demonstration complete. No information was transmitted or stored.
            </p>
          ) : null}

          <button className="button-primary mt-7 inline-flex" type="submit">
            Review this route <ArrowRight aria-hidden="true" size={19} />
          </button>
        </form>
      </div>
    </section>
  );
}
