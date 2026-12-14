import React from "react";

// Solid redaction bars for undisclosed or private project details.
const WIDTHS = ["w-full", "w-11/12", "w-4/5", "w-5/6"];

export default function Redacted({ items = [] }) {
  if (!items.length) return null;

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-[2px] border border-paper/10 bg-carbon p-5"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="font-code text-[11px] uppercase tracking-[0.2em] text-dust">
              {item.label}
            </span>
            <span className="font-code text-[10px] uppercase tracking-[0.18em] text-paper/40">
              Redacted · Private
            </span>
          </div>
          <div className="mt-4 space-y-2.5" aria-hidden="true">
            {Array.from({ length: item.lines || 2 }).map((_, i) => (
              <div
                key={i}
                className={`h-3 rounded-[1px] bg-paper/15 ${WIDTHS[(i + item.label.length) % WIDTHS.length]}`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
