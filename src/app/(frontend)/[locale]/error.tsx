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
        <span className="eyebrow">Server error</span>
        <h1>The system hit a boundary it could not recover from.</h1>
        <p>
          No private diagnostic detail is shown here. Try the request once more
          or return later.
        </p>
        <button className="button button--signal" type="button" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}
