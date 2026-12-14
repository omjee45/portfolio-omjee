import React, { useState } from "react";

function toEmbedUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com") && parsed.searchParams.get("v")) {
      return `https://www.youtube-nocookie.com/embed/${parsed.searchParams.get("v")}?autoplay=1`;
    }
    if (parsed.hostname === "youtu.be") {
      return `https://www.youtube-nocookie.com/embed${parsed.pathname}?autoplay=1`;
    }
    if (parsed.hostname.includes("loom.com")) {
      return url.replace("/share/", "/embed/");
    }
    return url;
  } catch {
    return null;
  }
}

export default function VideoFacade({ url, title = "Project walkthrough video" }) {
  const [loaded, setLoaded] = useState(false);
  const embedUrl = toEmbedUrl(url);
  if (!embedUrl) return null;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[2px] border border-paper/15 bg-carbon">
      {loaded ? (
        <iframe
          src={embedUrl}
          title={title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          aria-label={`Play ${title}`}
          className="group flex h-full w-full flex-col items-center justify-center gap-4 bg-carbon text-paper transition-colors hover:bg-carbon-hi focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--neon)]"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[color:var(--neon)] bg-void text-[color:var(--neon)] shadow-[0_0_24px_-6px_var(--neon)] transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-6 w-6" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="font-code text-[11px] uppercase tracking-[0.2em] text-bone">
            Load video walkthrough
          </span>
        </button>
      )}
    </div>
  );
}
