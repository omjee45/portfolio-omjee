import React from "react";

// Lightweight CSS/SVG schematics with sanitized dummy data for freelance service notes.
export default function FreelanceSchematic({ kind }) {
  if (kind === "service-excel") {
    return (
      <div
        role="img"
        aria-label="Sample Excel automation spreadsheet schematic"
        className="overflow-hidden rounded-[2px] border border-paper/15 bg-void font-code text-[10px]"
      >
        <div className="flex items-center justify-between border-b border-paper/10 bg-carbon px-3 py-1.5 text-dust">
          <span>fx =SUM(C2:C4)</span>
          <span>SHEET1</span>
        </div>
        <div className="grid grid-cols-4 divide-x divide-y divide-paper/10">
          <span className="bg-carbon px-2 py-1 text-dust">Item</span>
          <span className="bg-carbon px-2 py-1 text-dust">Qty</span>
          <span className="bg-carbon px-2 py-1 text-dust">Total</span>
          <span className="bg-carbon px-2 py-1 text-dust">Status</span>

          <span className="px-2 py-1 text-bone">Row A</span>
          <span className="px-2 py-1 text-bone">12</span>
          <span className="px-2 py-1 text-paper">$240</span>
          <span className="px-2 py-1 text-[#8fc79f]">OK</span>

          <span className="px-2 py-1 text-bone">Row B</span>
          <span className="px-2 py-1 text-bone">8</span>
          <span className="px-2 py-1 text-paper">$160</span>
          <span className="px-2 py-1 text-[#8fc79f]">OK</span>

          <span className="px-2 py-1 text-bone">Row C</span>
          <span className="px-2 py-1 text-bone">5</span>
          <span className="px-2 py-1 text-paper">$100</span>
          <span className="px-2 py-1 text-[#d9a74a]">Review</span>

          <span className="bg-carbon px-2 py-1 text-dust">SUM</span>
          <span className="bg-carbon px-2 py-1 text-paper">25</span>
          <span className="bg-carbon px-2 py-1 text-[#83f36e]">$500</span>
          <span className="bg-carbon px-2 py-1 text-dust">Auto</span>
        </div>
      </div>
    );
  }

  if (kind === "service-word") {
    return (
      <div
        role="img"
        aria-label="Sample Word report outline schematic"
        className="rounded-[2px] border border-paper/15 bg-void p-4"
      >
        <div className="mb-3 h-2.5 w-2/5 rounded-[1px] bg-paper/75" />
        <div className="space-y-2 border-l border-paper/20 pl-3">
          <div className="flex items-center gap-2">
            <span className="font-code text-[10px] text-dust">1.0</span>
            <span className="h-2 w-1/3 rounded-[1px] bg-bone/50" />
          </div>
          <div className="h-1.5 w-4/5 rounded-[1px] bg-paper/15" />
          <div className="h-1.5 w-3/4 rounded-[1px] bg-paper/15" />
          <div className="flex items-center gap-2 pt-2">
            <span className="font-code text-[10px] text-dust">2.0</span>
            <span className="h-2 w-2/5 rounded-[1px] bg-bone/50" />
          </div>
          <div className="h-1.5 w-5/6 rounded-[1px] bg-paper/15" />
          <div className="h-1.5 w-2/3 rounded-[1px] bg-paper/15" />
        </div>
      </div>
    );
  }

  if (kind === "service-ppt") {
    return (
      <div
        role="img"
        aria-label="Sample 16:9 PowerPoint pitch deck slide schematic"
        className="aspect-video w-full rounded-[2px] border border-paper/15 bg-void p-4"
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="h-2.5 w-2/5 rounded-[1px] bg-paper/80" />
            <div className="mt-2 h-1.5 w-1/4 rounded-[1px] bg-dust/60" />
          </div>
          <div className="grid grid-cols-4 items-end gap-2 pt-3">
            <div className="h-8 rounded-[1px] bg-paper/15" />
            <div className="h-12 rounded-[1px] bg-paper/25" />
            <div className="h-10 rounded-[1px] bg-paper/20" />
            <div className="h-16 rounded-[1px] bg-[#fe8a2e]/70" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === "service-wix" || kind === "service-web") {
    return (
      <div
        role="img"
        aria-label="Sample website wireframe schematic"
        className="overflow-hidden rounded-[2px] border border-paper/15 bg-void"
      >
        <div className="flex items-center justify-between border-b border-paper/10 bg-carbon px-3 py-1.5">
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-paper/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-paper/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-paper/25" />
          </span>
          <span className="font-code text-[9px] text-dust">
            {kind === "service-wix" ? "wix-site.example" : "app.example"}
          </span>
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="h-2 w-12 rounded-[1px] bg-paper/60" />
            <span className="flex gap-2">
              <span className="h-1.5 w-6 rounded-[1px] bg-paper/20" />
              <span className="h-1.5 w-6 rounded-[1px] bg-paper/20" />
            </span>
          </div>
          <div className="rounded-[2px] border border-paper/10 bg-paper/[0.03] p-3">
            <div className="h-2.5 w-1/2 rounded-[1px] bg-paper/65" />
            <div className="mt-2 h-1.5 w-3/4 rounded-[1px] bg-paper/20" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-8 rounded-[1px] border border-paper/10 bg-carbon" />
            <div className="h-8 rounded-[1px] border border-paper/10 bg-carbon" />
            <div className="h-8 rounded-[1px] border border-paper/10 bg-carbon" />
          </div>
        </div>
      </div>
    );
  }

  return null;
}
