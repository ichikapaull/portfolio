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
    .min(2, "En az 2 karakter kullan.")
    .max(60, "En fazla 60 karakter kullan."),
  body: z
    .string()
    .trim()
    .min(2, "Göndermeden önce bir yorum yaz.")
    .max(1600, "En fazla 1.600 karakter kullan."),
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
        "Bot koruması yüklenemedi. İlyas'a e-posta ile ulaşabilirsin.",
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
      .catch(() => ({ message: "Yorum gönderilemedi." }))) as {
      message?: string;
    };
    if (!response.ok) {
      setServerError(payload.message ?? "Yorum gönderilemedi.");
      return;
    }
    setMessage(
      "İnceleme için gönderildi. Yalnızca moderasyondan sonra burada görünecek.",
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
          <strong>İşaretli alanları kontrol et.</strong>
        </div>
      )}
      <label>
        <span>Görünen ad</span>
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
        <span>Yorum</span>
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
          {bodyLength} / 1.600 karakter. Yalnızca düz metin; bağlantı ve
          işaretleme kabul edilmez.
        </small>
      </label>
      <label className="honeypot" aria-hidden="true">
        Web sitesi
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
        {isSubmitting ? "Gönderiliyor…" : "İnceleme için gönder"}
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
