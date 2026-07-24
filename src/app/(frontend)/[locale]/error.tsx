"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="page-shell error-page">
      <span className="error-code">500</span>
      <div>
        <span className="eyebrow">Sunucu hatası</span>
        <h1>Sistem kurtulamadığı bir sınıra çarptı.</h1>
        <p>
          Burada özel tanılama bilgisi gösterilmiyor. Bir kez daha dene ya da
          daha sonra geri dön.
        </p>
        <button className="button button--signal" type="button" onClick={reset}>
          Yeniden dene
        </button>
      </div>
    </div>
  );
}
