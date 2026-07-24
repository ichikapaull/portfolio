"use client";

import { useState } from "react";

import { trackEvent } from "@/lib/analytics/client";
import type { PostBlock } from "@/types/content";

type Embed = Extract<PostBlock, { type: "embed" }>;

export function SafeEmbed({ provider, resourceId, title, description }: Embed) {
  const [active, setActive] = useState(false);
  const normalizedLinkedInId = resourceId.replace(
    /^urn:li:(?:share|activity):/,
    "",
  );
  const source =
    provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(resourceId)}`
      : provider === "x"
        ? `https://platform.twitter.com/embed/Tweet.html?id=${encodeURIComponent(resourceId)}&dnt=true`
        : `https://www.linkedin.com/embed/feed/update/urn:li:share:${encodeURIComponent(normalizedLinkedInId)}`;

  return (
    <figure className="safe-embed">
      {active ? (
        <iframe
          title={title}
          src={source}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-presentation"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="fullscreen; picture-in-picture"
        />
      ) : (
        <div className="embed-facade">
          <p>
            Bu{" "}
            {provider === "youtube"
              ? "YouTube"
              : provider === "x"
                ? "X"
                : "LinkedIn"}{" "}
            içeriği üçüncü tarafça barındırılır ve yalnızca açmayı seçtiğinde
            yüklenir.
          </p>
          <button
            className="button"
            type="button"
            onClick={() => {
              setActive(true);
              trackEvent("External embed opened", { provider });
            }}
          >
            {provider === "youtube" ? "Videoyu" : "Gönderiyi"} yükle
          </button>
        </div>
      )}
      <figcaption>
        <strong>{title}</strong>
        {description && <span>{description}</span>}
      </figcaption>
    </figure>
  );
}
