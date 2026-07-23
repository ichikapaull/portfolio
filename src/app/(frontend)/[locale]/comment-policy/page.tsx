import type { Metadata } from "next";

import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/comment-policy",
    title: "Comment policy",
    description:
      "The moderation and community guidelines for anonymous comments on Ilyas Dal’s writing.",
  });
}

export default function CommentPolicyPage() {
  return (
    <div className="page-shell policy-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Community / Comment policy</span>
          <h1>Make the discussion more useful.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Comments are anonymous in the account sense: no login and no email
            address. They are not unmoderated.
          </p>
        </div>
      </header>
      <article className="section policy-body prose">
        <h2>What to contribute</h2>
        <p>
          Add context, a question, a correction, a different approach, or a
          thoughtful disagreement. You do not need to agree, but the comment
          should help another reader understand the subject more clearly.
        </p>
        <h2>What the form accepts</h2>
        <p>
          Each submission asks for one display name and a plain-text comment.
          The display name belongs only to that submission. Links, HTML, script
          content, markup, control characters, and excessively long comments are
          rejected.
        </p>
        <h2>Moderation</h2>
        <p>
          Every comment begins as pending. Ilyas can approve, reject, or mark it
          as spam in Payload. Only approved comments are public. Submission
          creates no promise of publication, and moderation status is not
          exposed through the public API.
        </p>
        <h2>What will not be approved</h2>
        <ul>
          <li>
            Harassment, discrimination, threats, or demeaning personal attacks
          </li>
          <li>Spam, promotion, repeated submissions, or irrelevant links</li>
          <li>Private information about another person</li>
          <li>Attempts to inject code, HTML, or unsafe content</li>
          <li>Comments that impersonate another person or organization</li>
        </ul>
        <h2>Removal and questions</h2>
        <p>
          Approved comments can be removed when requested or when later context
          shows they break the policy. Email{" "}
          <a href="mailto:ilyasdal@proton.me">ilyasdal@proton.me</a> with the
          display name and article title.
        </p>
      </article>
    </div>
  );
}
