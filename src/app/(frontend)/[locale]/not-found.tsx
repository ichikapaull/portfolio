import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-shell error-page">
      <span className="error-code">404</span>
      <div>
        <span className="eyebrow">Route not found</span>
        <h1>This path does not lead to a useful system.</h1>
        <p>
          The page may have moved, the locale may not be enabled, or the address
          may be incomplete.
        </p>
        <div className="button-row">
          <Link className="button button--signal" href="/en">
            Return home
          </Link>
          <Link className="button" href="/en/projects">
            Explore the work
          </Link>
        </div>
      </div>
    </div>
  );
}
