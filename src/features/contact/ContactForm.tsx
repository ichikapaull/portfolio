"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { TurnstileField } from "@/components/forms/TurnstileField";
import { trackEvent } from "@/lib/analytics/client";

const schema = z.object({
  name: z.string().trim().min(2, "Lütfen adını yaz.").max(100),
  email: z.email("Geçerli bir e-posta adresi yaz.").max(200),
  projectType: z.string().min(1, "En yakın proje türünü seç."),
  description: z
    .string()
    .trim()
    .min(20, "Biraz daha bağlam yardımcı olur; en az 20 karakter kullan.")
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
        "Bot koruması yüklenemedi. Formun yanındaki e-posta adresini kullanabilirsin.",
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
      .catch(() => ({ message: "Talep gönderilemedi." }))) as {
      message?: string;
    };
    if (!response.ok) {
      setServerError(payload.message ?? "Talep gönderilemedi.");
      return;
    }
    setMessage(
      "Mesajın yola çıktı. 24 saat içinde yanıt vermeyi hedefliyorum.",
    );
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
          <strong>Lütfen işaretli alanları kontrol et.</strong>
          <p>Mesajın henüz gönderilmedi.</p>
        </div>
      )}
      <div className="form-grid">
        <label>
          <span>Ad</span>
          <input
            {...register("name")}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <small>{errors.name.message}</small>}
        </label>
        <label>
          <span>E-posta</span>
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
        <span>Proje türü</span>
        <select
          {...register("projectType")}
          aria-invalid={Boolean(errors.projectType)}
        >
          <option value="">Birini seç</option>
          <option value="automation">Otomasyon Sprint’i</option>
          <option value="mvp">SaaS MVP geliştirme</option>
          <option value="product">Özel ürün ortaklığı</option>
          <option value="web-application">Özel web uygulaması</option>
          <option value="consulting">Teknik danışmanlık</option>
          <option value="hiring">Rol veya ekip fırsatı</option>
          <option value="other">Başka bir şey</option>
        </select>
        {errors.projectType && <small>{errors.projectType.message}</small>}
      </label>
      <label>
        <span>Henüz ne çalışmıyor?</span>
        <textarea
          {...register("description")}
          rows={7}
          placeholder="Problemi, kimi etkilediğini ve faydalı bir sonucun nasıl görüneceğini kısaca anlat."
          aria-invalid={Boolean(errors.description)}
        />
        {errors.description && <small>{errors.description.message}</small>}
      </label>
      <details className="optional-fields">
        <summary>İsteğe bağlı proje bağlamı ekle</summary>
        <div className="form-grid">
          <label>
            <span>Şirket</span>
            <input {...register("company")} autoComplete="organization" />
          </label>
          <label>
            <span>Bütçe aralığı</span>
            <select {...register("budget")}>
              <option value="">Belirtilmedi</option>
              <option value="exploring">Henüz araştırıyorum</option>
              <option value="defined-small">Odaklı bir bütçe var</option>
              <option value="defined-product">Ürün bütçesi belirli</option>
              <option value="discuss">Konuşmayı tercih ederim</option>
            </select>
          </label>
          <label>
            <span>Hedeflenen zaman</span>
            <input {...register("timeline")} placeholder="Örneğin: bu çeyrek" />
          </label>
          <label>
            <span>Mevcut web sitesi</span>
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
          v1’de dosya ekleri bilinçli olarak kabul edilmiyor. İlgili dosyaları
          ilk yanıttan sonra paylaşabiliriz.
        </p>
      </details>
      <label className="honeypot" aria-hidden="true">
        Adres satırı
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
          {isSubmitting ? "Gönderiliyor…" : "Talebi gönder"}
        </button>
        <p>
          Tasarım gereği gizli: bu site talebini e-posta ile iletir ve
          veritabanında saklamaz.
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
