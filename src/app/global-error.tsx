"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="tr">
      <body
        style={{
          fontFamily: "system-ui",
          padding: "2rem",
          background: "#f2eee5",
          color: "#27241f",
        }}
      >
        <main>
          <p>Sistem hatası</p>
          <h1>Bir şey sayfayı yarıda kesti.</h1>
          <p>
            Hata, dahili ayrıntılarını göstermedi. Bir kez daha deneyebilirsin.
          </p>
          <button type="button" onClick={reset}>
            Yeniden dene
          </button>
        </main>
      </body>
    </html>
  );
}
