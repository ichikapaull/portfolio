"use client";

import { lazy, Suspense, useState } from "react";

import type { Locale } from "@/types/content";

const CommentForm = lazy(async () => {
  const loaded = await import("./CommentForm");
  return { default: loaded.CommentForm };
});

export function LazyCommentForm({
  postSlug,
  locale,
}: {
  postSlug: string;
  locale: Locale;
}) {
  const [active, setActive] = useState(false);

  return (
    <div className="lazy-comment-boundary">
      {active ? (
        <Suspense
          fallback={
            <p className="form-pending" role="status">
              Preparing the comment form…
            </p>
          }
        >
          <CommentForm postSlug={postSlug} locale={locale} />
        </Suspense>
      ) : (
        <div>
          <p>
            Add a display name and a plain-text note. Every submission is
            moderated before it appears.
          </p>
          <button
            className="button button--signal"
            type="button"
            onClick={() => setActive(true)}
          >
            Write a comment
          </button>
        </div>
      )}
    </div>
  );
}
