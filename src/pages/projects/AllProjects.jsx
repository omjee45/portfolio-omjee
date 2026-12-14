import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { categories, categoryList, projects } from "../../data/projectIndex";
import { FIRST_NAME } from "../../data/site";
import { BONE, NEON } from "../../theme/palette";
import { FOCUS, NeonTube, PageShell, StatusChip } from "../../components/project/ProjectKit";

export default function AllProjects() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTech, setSelectedTech] = useState("all");

  const allTechs = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => {
      (p.stack || []).forEach((tech) => set.add(tech));
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = selectedCategory === "all" || p.category === selectedCategory;
      const matchTech =
        selectedTech === "all" || (p.stack || []).includes(selectedTech);
      return matchCat && matchTech;
    });
  }, [selectedCategory, selectedTech]);

  const chipClass = (active) =>
    `rounded-[2px] border px-3 py-1.5 font-code text-[11px] uppercase tracking-[0.14em] transition-colors ${FOCUS} ${
      active
        ? "border-[color:var(--neon)] bg-[var(--neon)]/15 text-paper"
        : "border-paper/15 text-bone hover:border-paper/40 hover:text-paper"
    }`;

  return (
    <PageShell
      neon={NEON.cyan}
      backTo="/"
      trail={[{ label: FIRST_NAME, to: "/" }, { label: "All Projects" }]}
    >
      <section className="mx-auto w-full max-w-6xl px-4 pb-12 pt-16 sm:px-10 sm:pt-24 lg:px-16">
        <h1 className="relative font-display text-[clamp(3.6rem,12vw,9.5rem)] leading-[0.86] tracking-[-0.02em] text-paper">
          <span className="block">All Projects</span>
          <NeonTube colors={[NEON.cyan, NEON.magenta, NEON.ember]} variant="low" delay={0.2} />
        </h1>

        <p className="mt-10 max-w-[54ch] text-lg leading-8 text-bone">
          Filter every detailed project by category or technology. Service tracks and
          private client case notes live under{" "}
          <Link
            to="/projects/freelance-work"
            className={`text-paper underline decoration-paper/25 underline-offset-4 hover:decoration-[color:var(--neon)] ${FOCUS}`}
          >
            Freelance &amp; Client Work
          </Link>
          .
        </p>

        {/* Category filter chips */}
        <div className="mt-10 space-y-5">
          <div>
            <p className="mb-2.5 font-code text-[10px] uppercase tracking-[0.2em] text-dust">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={chipClass(selectedCategory === "all")}
              >
                All ({projects.length})
              </button>
              {categoryList.map((cat) => {
                const count = projects.filter((p) => p.category === cat.key).length;
                if (count === 0) return null;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    aria-pressed={selectedCategory === cat.key}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={chipClass(selectedCategory === cat.key)}
                  >
                    {cat.title} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technology filter chips */}
          <div>
            <p className="mb-2.5 font-code text-[10px] uppercase tracking-[0.2em] text-dust">
              Technology
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={selectedTech === "all"}
                onClick={() => setSelectedTech("all")}
                className={chipClass(selectedTech === "all")}
              >
                All Tech
              </button>
              {allTechs.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={selectedTech === tech}
                  onClick={() => setSelectedTech(tech)}
                  className={chipClass(selectedTech === tech)}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Filtered projects"
        className="mx-auto w-full max-w-6xl px-4 pb-28 sm:px-10 lg:px-16"
      >
        <p className="mb-4 font-code text-[11px] uppercase tracking-[0.2em] text-dust">
          Showing {filtered.length} of {projects.length}
        </p>

        {filtered.length === 0 ? (
          <div className="border-y border-paper/10 py-14 text-bone">
            <p>No projects match the selected filters.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSelectedTech("all");
              }}
              className={`mt-4 rounded-[2px] border border-paper/25 px-4 py-2 font-code text-[11px] uppercase tracking-[0.18em] text-paper hover:border-paper ${FOCUS}`}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="border-b border-paper/10">
            {filtered.map((project) => (
              <li key={project.slug}>
                <Link
                  to={`/projects/${project.slug}`}
                  style={{ "--row": project.neon || BONE }}
                  className={`group relative grid gap-4 border-t border-paper/10 py-8 lg:grid-cols-[minmax(0,1fr)_26rem_2.5rem] lg:items-center lg:gap-10 ${FOCUS}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-[var(--row)] shadow-[0_0_14px_var(--row)] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                  <div>
                    <span className="block font-display text-5xl leading-[0.92] text-paper transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-[color:var(--row)] sm:text-6xl">
                      {project.name}
                    </span>
                    <span className="mt-2 block font-code text-[10px] uppercase tracking-[0.2em] text-dust">
                      {categories[project.category]?.crumb}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {project.status && (
                      <span className="block">
                        <StatusChip status={project.status} />
                      </span>
                    )}
                    <p className="text-sm leading-6 text-bone">{project.summary}</p>
                    {project.stack?.length > 0 && (
                      <p className="font-code text-[11px] uppercase tracking-[0.16em] text-dust">
                        {project.stack.join(" · ")}
                      </p>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden font-display text-3xl text-dust transition-all duration-300 group-hover:translate-x-1 group-hover:text-[color:var(--row)] lg:block"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PageShell>
  );
}
