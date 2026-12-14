import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { categories, projectsIn } from "../../data/projectIndex";
import { BONE } from "../../theme/palette";
import { FOCUS, NeonTube } from "../project/ProjectKit";

// A piece of the project pages' dark room, set into the home page's cream
// sheet. The category's colour is the gradient of its projects' neons.
export default function ProjectCard({ categoryKey }) {
  const category = categories[categoryKey];
  const neons = projectsIn(categoryKey).map((p) => p.neon);
  const tubeColors = neons.length > 1 ? neons : [neons[0] ?? BONE, BONE];
  const trim = `linear-gradient(90deg, ${tubeColors.join(", ")})`;

  const ref = useRef(null);
  const [seen, setSeen] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    if (seen) return undefined;
    const node = ref.current;
    if (!node) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [seen]);

  return (
    <Link
      ref={ref}
      to={category.path}
      style={{ "--neon": tubeColors[0] }}
      className={`group relative flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-[18px] bg-void p-8 font-inter text-paper shadow-[0_40px_80px_-48px_rgba(11,10,9,0.6)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_40px_90px_-40px_var(--neon)] sm:min-h-[24rem] sm:p-10 ${FOCUS}`}
    >
      <span
        aria-hidden="true"
        style={{ backgroundImage: trim }}
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 shadow-[0_0_14px_var(--neon)] transition-transform duration-700 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />

      <span
        aria-hidden="true"
        className="absolute right-8 top-7 font-display text-3xl leading-none text-dust transition-all duration-500 group-hover:translate-x-1 group-hover:text-[color:var(--neon)] sm:right-10 sm:top-9"
      >
        →
      </span>

      <h3 className="relative mt-6 font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3">
        {category.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        {seen && <NeonTube colors={tubeColors} variant="low" delay={0.15} />}
      </h3>

      <p className="mt-12 max-w-[46ch] text-base leading-7 text-bone">{category.intro}</p>
    </Link>
  );
}
