import React from "react";
import CategoryIndex from "../../components/project/CategoryIndex";
import { EMAIL } from "../../data/site";
import { FOCUS } from "../../components/project/ProjectKit";

export default function FreelanceWork() {
  const walkthroughLink = (
    <div className="flex flex-col items-start gap-4 border-t border-paper/10 pt-10">
      <p className="max-w-[56ch] text-sm leading-6 text-bone">
        Want to see sanitized examples of private client websites, Excel automations,
        or document templates?
      </p>
      <a
        href={`mailto:${EMAIL}?subject=${encodeURIComponent("Private walkthrough request — Freelance Work")}`}
        className={`inline-flex items-center gap-2 rounded-[2px] border border-[color:var(--neon)] px-5 py-3 font-code text-[11px] uppercase tracking-[0.22em] text-[color:var(--neon)] shadow-[0_0_18px_-6px_var(--neon)] transition-colors hover:bg-[var(--neon)] hover:text-void ${FOCUS}`}
      >
        <span>Request a private walkthrough</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  );

  return <CategoryIndex categoryKey="freelance-work" footerAction={walkthroughLink} />;
}
