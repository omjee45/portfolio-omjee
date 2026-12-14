import React, { useState } from "react";
import { NEON } from "../../theme/palette";
import {
  EMAIL,
  GITHUB,
  githubHandle,
  LINKEDIN,
  linkedinHandle,
  NAME,
  OPEN_TO,
  RESUME_URL,
  YEAR,
} from "../../data/site";

// Hover draws a neon underline under each link, one tube colour per link.
const LINK =
  "relative w-fit transition-colors hover:text-black after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-[var(--neon)] after:shadow-[0_0_12px_var(--neon)] after:transition-transform after:duration-500 hover:after:scale-x-100 focus-visible:after:scale-x-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-black outline-none";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard is unavailable
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="w-full bg-[#fcfaf0] text-black">
      <div className="mx-auto max-w-6xl space-y-16 px-6 py-28 sm:px-10 sm:py-36 lg:px-16">
        {/* Heading */}
        <div className="space-y-4">
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl">
            Let&apos;s talk
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
            Open to {OPEN_TO}. Reach out if you want to discuss a build,
            collaboration, or walkthrough of private work.
          </p>
        </div>

        {/* Contact info */}
        <div className="grid gap-8 text-lg sm:text-xl">
          <div className="flex flex-col gap-2">
            <span className="font-code text-xs uppercase tracking-[0.18em] text-gray-500">
              Email
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className={LINK}
                style={{ "--neon": NEON.magenta }}
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-[2px] border border-black/20 px-3 py-1 font-code text-[11px] uppercase tracking-[0.16em] text-black/80 transition-colors hover:border-black hover:bg-black hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-black"
                aria-live="polite"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-code text-xs uppercase tracking-[0.18em] text-gray-500">
              LinkedIn
            </span>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
              style={{ "--neon": NEON.ember }}
            >
              {linkedinHandle}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-code text-xs uppercase tracking-[0.18em] text-gray-500">
              GitHub
            </span>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
              style={{ "--neon": NEON.cyan }}
            >
              {githubHandle}
            </a>
          </div>

          {RESUME_URL && (
            <div className="flex flex-col gap-2">
              <span className="font-code text-xs uppercase tracking-[0.18em] text-gray-500">
                Resume
              </span>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
                style={{ "--neon": NEON.aqua }}
              >
                Download PDF
              </a>
            </div>
          )}
        </div>

        {/* Footer note + single back-to-top link */}
        <footer className="flex flex-col gap-4 border-t border-black/10 pt-10 text-sm text-gray-500 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p>© {YEAR} {NAME}</p>
          </div>
          <a
            href="#hero"
            className="w-fit font-code text-[11px] uppercase tracking-[0.18em] text-gray-600 transition-colors hover:text-black focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
