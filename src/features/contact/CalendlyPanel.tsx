"use client";

import { useState } from "react";

import { trackEvent } from "@/lib/analytics/client";

export function CalendlyPanel({ url }: { url?: string }) {
  const [active, setActive] = useState(false);
  if (!url)
    return (
      <div className="calendar-unavailable">
        <strong>Takvim bağlantısı henüz yapılandırılmadı.</strong>
        <p>Bir konuşma başlatmanın aktif yolu e-posta.</p>
      </div>
    );
  return (
    <div className="calendar-panel">
      <p>
        Calendly üçüncü taraf bir servistir. Sayfası yalnızca açmayı seçtiğinde
        yüklenir.
      </p>
      {!active ? (
        <div className="button-row">
          <button
            className="button"
            type="button"
            onClick={() => {
              setActive(true);
              trackEvent("Calendly opened", { mode: "embed" });
            }}
          >
            Takvimi yükle
          </button>
          <a
            className="button"
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("Calendly opened", { mode: "external" })}
          >
            Calendly’yi yeni sekmede aç
          </a>
        </div>
      ) : (
        <iframe
          title="İlyas Dal ile görüşme planla"
          src={url}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      )}
    </div>
  );
}
