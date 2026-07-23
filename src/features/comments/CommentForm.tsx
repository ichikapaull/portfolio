"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { TurnstileField } from "@/components/forms/TurnstileField";
import type { Locale } from "@/types/content";

const schema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "Use at least 2 characters.")
    .max(60, "Use 60 characters or fewer."),
  body: z
    .string()
    .trim()
    .min(2, "Write a comment before submitting.")
    .max(1600, "Use 1,600 characters or fewer."),
  website: z.string().max(0),
});
type Values = z.infer<typeof schema>;

export function CommentForm({
  postSlug,
  locale,
}: {
  postSlug: string;
  locale: Locale;
}) {
  const [active, setActive] = useState(false);
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const [bodyLength, setBodyLength] = useState(0);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { displayName: "", body: "", website: "" },
  });
  const bodyField = register("body");
  const onToken = useCallback((value: string) => setToken(value), []);
  const onChallengeError = useCallback(
    () =>
      setServerError(
        "Bot protection could not load. You can still reach Ilyas by email.",
      ),
    [],
  );

  async function submit(values: Values) {
    setMessage("");
    setServerError("");
    const response = await fetch("/api/comments", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...values,
        postSlug,
        locale,
        turnstileToken: token,
      }),
    });
    const payload = (await response
      .json()
      .catch(() => ({ message: "The comment could not be submitted." }))) as {
      message?: string;
    };
    if (!response.ok) {
      setServerError(payload.message ?? "The comment could not be submitted.");
      return;
    }
    setMessage(
      "Submitted for review. It will appear here only after moderation.",
    );
    reset();
    setToken("");
    setBodyLength(0);
  }

  const hasErrors = Object.keys(errors).length > 0;
  return (
    <form
      className="comment-form"
      onSubmit={handleSubmit(submit)}
      onFocus={() => setActive(true)}
      noValidate
    >
      {hasErrors && (
        <div className="form-summary" role="alert">
          <strong>Check the highlighted fields.</strong>
        </div>
      )}
      <label>
        <span>Display name</span>
        <input
          {...register("displayName")}
          autoComplete="name"
          aria-invalid={Boolean(errors.displayName)}
          aria-describedby={
            errors.displayName ? "comment-name-error" : undefined
          }
        />
        {errors.displayName && (
          <small id="comment-name-error">{errors.displayName.message}</small>
        )}
      </label>
      <label>
        <span>Comment</span>
        <textarea
          {...bodyField}
          onChange={(event) => {
            void bodyField.onChange(event);
            setBodyLength(event.target.value.length);
          }}
          rows={6}
          aria-invalid={Boolean(errors.body)}
          aria-describedby={
            errors.body ? "comment-body-error" : "comment-limit"
          }
        />
        {errors.body && (
          <small id="comment-body-error">{errors.body.message}</small>
        )}
        <small id="comment-limit">
          {bodyLength} / 1,600 characters. Plain text only; links and markup are
          not accepted.
        </small>
      </label>
      <label className="honeypot" aria-hidden="true">
        Website
        <input {...register("website")} tabIndex={-1} autoComplete="off" />
      </label>
      <TurnstileField
        active={active}
        action="comment_submit"
        onToken={onToken}
        onError={onChallengeError}
      />
      <button
        className="button button--signal"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Submitting…" : "Submit for review"}
      </button>
      {message && (
        <p className="form-success" role="status">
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
