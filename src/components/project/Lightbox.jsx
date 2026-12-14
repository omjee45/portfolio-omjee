import React, { useEffect, useRef } from "react";

export default function Lightbox({ shots, index, onClose, onChangeIndex }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const total = shots.length;
  const current = shots[index];

  useEffect(() => {
    lastFocusedRef.current = document.activeElement;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowRight" && total > 1) {
        e.preventDefault();
        onChangeIndex((index + 1) % total);
        return;
      }
      if (e.key === "ArrowLeft" && total > 1) {
        e.preventDefault();
        onChangeIndex((index - 1 + total) % total);
        return;
      }
      // Simple focus trap inside the lightbox dialog
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lastFocusedRef.current?.focus?.();
    };
  }, [index, total, onClose, onChangeIndex]);

  if (!current) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || "Screenshot viewer"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void/95 p-4 backdrop-blur-sm sm:p-8"
    >
      {/* Top controls */}
      <div className="mb-4 flex w-full max-w-6xl items-center justify-between gap-4">
        <span className="font-code text-[11px] uppercase tracking-[0.2em] text-dust">
          {index + 1} / {total}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="rounded-[2px] border border-paper/25 px-3 py-1.5 font-code text-[11px] uppercase tracking-[0.18em] text-paper transition-colors hover:border-paper hover:bg-paper hover:text-void focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--neon)]"
        >
          Close · Esc
        </button>
      </div>

      {/* Image */}
      <div className="relative flex max-h-[75vh] w-full max-w-6xl items-center justify-center">
        <img
          src={current.src}
          width={current.width}
          height={current.height}
          alt={current.alt}
          decoding="async"
          className="max-h-[75vh] w-auto rounded-[2px] border border-paper/15 object-contain"
        />
      </div>

      {/* Caption & Navigation */}
      <div className="mt-4 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-bone">{current.caption || current.alt}</p>
        {total > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeIndex((index - 1 + total) % total)}
              aria-label="Previous screenshot"
              className="rounded-[2px] border border-paper/20 px-3 py-1.5 font-code text-[11px] uppercase tracking-[0.16em] text-bone transition-colors hover:border-paper hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--neon)]"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((index + 1) % total)}
              aria-label="Next screenshot"
              className="rounded-[2px] border border-paper/20 px-3 py-1.5 font-code text-[11px] uppercase tracking-[0.16em] text-bone transition-colors hover:border-paper hover:text-paper focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--neon)]"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
