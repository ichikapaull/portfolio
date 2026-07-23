"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { TurnstileField } from "@/components/forms/TurnstileField";
import { trackEvent } from "@/lib/analytics/client";

const schema = z.object({
  name: z.string().trim().min(2, "Please add your name.").max(100),
  email: z.email("Enter a valid email address.").max(200),
  projectType: z.string().min(1, "Choose the closest project type."),
  description: z
    .string()
    .trim()
    .min(20, "A little more context will help—use at least 20 characters.")
    .max(3000),
  company: z.string().trim().max(160),
  budget: z.string().max(80),
  timeline: z.string().trim().max(160),
  website: z.string().trim().max(300),
  addressLine: z.string().max(0),
});
type Values = z.infer<typeof schema>;

export function ContactForm({
  initialIntent = "",
}: {
  initialIntent?: string;
}) {
  const [active, setActive] = useState(false);
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const started = useRef(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      projectType: initialIntent,
      description: "",
      company: "",
      budget: "",
      timeline: "",
      website: "",
      addressLine: "",
    },
  });
  const onToken = useCallback((value: string) => setToken(value), []);
  const onChallengeError = useCallback(
    () =>
      setServerError(
        "Bot protection could not load. Email remains available beside this form.",
      ),
    [],
  );

  async function submit(values: Values) {
    setMessage("");
    setServerError("");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...values, turnstileToken: token }),
    });
    const payload = (await response
      .json()
      .catch(() => ({ message: "The inquiry could not be sent." }))) as {
      message?: string;
    };
    if (!response.ok) {
      setServerError(payload.message ?? "The inquiry could not be sent.");
      return;
    }
    setMessage("Your note is on its way. I aim to reply within 24 hours.");
    trackEvent("Contact form submitted", { projectType: values.projectType });
    reset();
    setToken("");
  }

  function activateForm() {
    setActive(true);
    if (!started.current) {
      started.current = true;
      trackEvent("Contact form started");
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit(submit)}
      onFocus={activateForm}
      noValidate
    >
      {Object.keys(errors).length > 0 && (
        <div className="form-summary" role="alert">
          <strong>Please check the highlighted fields.</strong>
          <p>Your message has not been sent yet.</p>
        </div>
      )}
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input
            {...register("name")}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <small>{errors.name.message}</small>}
        </label>
        <label>
          <span>Email</span>
          <input
            {...register("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <small>{errors.email.message}</small>}
        </label>
      </div>
      <label>
        <span>Project type</span>
        <select
          {...register("projectType")}
          aria-invalid={Boolean(errors.projectType)}
        >
          <option value="">Choose one</option>
          <option value="automation">Automation Sprint</option>
          <option value="mvp">SaaS MVP Build</option>
          <option value="product">Custom Product Partnership</option>
          <option value="web-application">Custom web application</option>
          <option value="consulting">Technical consulting</option>
          <option value="hiring">Role or team opportunity</option>
          <option value="other">Something else</option>
        </select>
        {errors.projectType && <small>{errors.projectType.message}</small>}
      </label>
      <label>
        <span>What is not working yet?</span>
        <textarea
          {...register("description")}
          rows={7}
          placeholder="A short description of the problem, who it affects, and what a useful result would look like."
          aria-invalid={Boolean(errors.description)}
        />
        {errors.description && <small>{errors.description.message}</small>}
      </label>
      <details className="optional-fields">
        <summary>Add optional project context</summary>
        <div className="form-grid">
          <label>
            <span>Company</span>
            <input {...register("company")} autoComplete="organization" />
          </label>
          <label>
            <span>Budget range</span>
            <select {...register("budget")}>
              <option value="">Not specified</option>
              <option value="exploring">Still exploring</option>
              <option value="defined-small">Defined focused budget</option>
              <option value="defined-product">Defined product budget</option>
              <option value="discuss">Prefer to discuss</option>
            </select>
          </label>
          <label>
            <span>Desired timeline</span>
            <input
              {...register("timeline")}
              placeholder="For example: this quarter"
            />
          </label>
          <label>
            <span>Existing website</span>
            <input
              {...register("website")}
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="https://"
            />
          </label>
        </div>
        <p className="attachment-note">
          File attachments are intentionally not accepted in v1. This keeps the
          public form safer; relevant files can be shared after the first reply.
        </p>
      </details>
      <label className="honeypot" aria-hidden="true">
        Address line
        <input {...register("addressLine")} tabIndex={-1} autoComplete="off" />
      </label>
      <TurnstileField
        active={active}
        action="contact_submit"
        onToken={onToken}
        onError={onChallengeError}
      />
      <div className="contact-submit">
        <button
          className="button button--signal"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending…" : "Send the inquiry"}
        </button>
        <p>
          Private by design: this website sends your inquiry by email and does
          not store it in its database.
        </p>
      </div>
      {message && (
        <p className="form-success" role="status" tabIndex={-1}>
          {message}
        </p>
      )}
      {serverError && (
        <p className="form-error" role="alert">
          {serverError}
        </p>
      )}
    </form>
  );
}
