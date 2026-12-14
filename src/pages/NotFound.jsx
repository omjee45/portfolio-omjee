import React from "react";
import { Link } from "react-router-dom";
import { FIRST_NAME } from "../data/site";
import { NEON } from "../theme/palette";
import { FOCUS, NeonTube, PageShell } from "../components/project/ProjectKit";

export default function NotFound() {
  return (
    <PageShell
      neon={NEON.rose}
      backTo="/"
      trail={[{ label: FIRST_NAME, to: "/" }, { label: "404" }]}
    >
      <section className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col justify-center px-4 py-20 sm:px-10 lg:px-16">
        <p className="font-code text-[11px] uppercase tracking-[0.22em] text-dust">
          Error 404
        </p>
        <h1 className="relative mt-4 font-display text-[clamp(4.5rem,18vw,13rem)] font-bold leading-[0.88] tracking-[-0.03em] text-paper">
          <span>Not found</span>
          <NeonTube colors={[NEON.rose, NEON.magenta]} variant="low" delay={0.15} />
        </h1>
        <p className="mt-8 max-w-[46ch] text-lg leading-8 text-bone">
          That page doesn&apos;t exist or may have moved. Head back home or browse the
          full project index.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/"
            className={`inline-flex items-center gap-2 rounded-[2px] border border-[color:var(--neon)] px-5 py-3 font-code text-[11px] uppercase tracking-[0.2em] text-[color:var(--neon)] transition-colors hover:bg-[var(--neon)] hover:text-void ${FOCUS}`}
          >
            Back home
          </Link>
          <Link
            to="/projects"
            className={`inline-flex items-center gap-2 rounded-[2px] border border-paper/20 px-5 py-3 font-code text-[11px] uppercase tracking-[0.2em] text-bone transition-colors hover:border-paper/50 hover:text-paper ${FOCUS}`}
          >
            All projects
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
