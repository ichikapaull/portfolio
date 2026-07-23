"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui",
          padding: "2rem",
          background: "#f2eee5",
          color: "#27241f",
        }}
      >
        <main>
          <p>System error</p>
          <h1>Something interrupted the page.</h1>
          <p>
            The error has not exposed its internal detail. You can try once
            more.
          </p>
          <button type="button" onClick={reset}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
