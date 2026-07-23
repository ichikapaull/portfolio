import type { Metadata } from "next";

import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/privacy",
    title: "Privacy",
    description:
      "How the Ilyas Dal portfolio handles analytics, contact inquiries, comments, embeds, scheduling, and operational data.",
  });
}

export default function PrivacyPage() {
  return (
    <div className="page-shell policy-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Policy / Plain language</span>
          <h1>Privacy without vague promises.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            The site is designed to collect less. This page describes the
            implemented behavior and the external services involved.
          </p>
          <p>
            Privacy contact:{" "}
            <a href="mailto:ilyasdal@proton.me">ilyasdal@proton.me</a>
          </p>
        </div>
      </header>
      <article className="section policy-body prose">
        <h2>Contact inquiries</h2>
        <p>
          The contact form validates your name, email address, project type,
          message, and any optional context, then sends the inquiry to Ilyas by
          email. This website does not insert the submission into Payload,
          PostgreSQL, browser storage, analytics, or an application retry queue.
          Resend and the destination mailbox necessarily process and may retain
          the delivered message. Your email is used as the reply-to address, not
          as the sender identity.
        </p>
        <p>Public file attachments are not accepted in version one.</p>
        <h2>Anonymous comments</h2>
        <p>
          Comments ask for a display name and plain-text body. They are stored
          with pending moderation status and become public only after approval.
          A non-reversible HMAC digest of relevant abuse-prevention network data
          may be stored while a submission is awaiting moderation; the digest is
          cleared when a comment is approved. Raw IP addresses are not
          intentionally stored by the application or exposed publicly.
          Infrastructure providers may process ordinary request metadata in
          their access logs.
        </p>
        <h2>Bot protection</h2>
        <p>
          Cloudflare Turnstile loads when you begin interacting with a protected
          form. It verifies a short-lived, single-use challenge token on the
          server. If it is unavailable, the form explains the problem and direct
          email remains visible.
        </p>
        <h2>Analytics</h2>
        <p>
          Self-hosted Umami analytics are optional. When configured, the script
          loads after the page and an idle period, respects Do Not Track,
          excludes query strings and hashes, and records aggregate page or
          allowlisted interaction events. Form values, comment text, search
          terms, preview routes, and administrator activity are not sent as
          event properties. The exact deployed Umami session and cookie behavior
          must be confirmed before launch; this page does not claim the site
          uses no cookies.
        </p>
        <h2>Calendly and embeds</h2>
        <p>
          Calendly and supported publication embeds do not load until you
          explicitly request them. Opening any third-party surface means that
          provider receives ordinary connection information under its own
          policy.
        </p>
        <h2>Content and media</h2>
        <p>
          Editorial media uploaded through Payload is stored on a persistent
          server volume. Managed content and approved comments are stored in
          PostgreSQL. Backups cover the database and media volume together so
          content can be restored consistently.
        </p>
        <h2>Questions</h2>
        <p>
          For a privacy question or removal request, email{" "}
          <a href="mailto:ilyasdal@proton.me">ilyasdal@proton.me</a>.
        </p>
      </article>
    </div>
  );
}
