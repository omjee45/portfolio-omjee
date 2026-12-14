import React from "react";
import { categories } from "../../data/projectIndex";
import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  return (
    <section id="projects" className="flex flex-col gap-16 bg-[#fcfaf0] py-28 sm:gap-20 sm:py-40">
      {/* Heading */}
      <div className="mx-auto w-full max-w-6xl px-6 font-inter sm:px-10 lg:px-16">
        <h2 className="text-4xl font-semibold leading-tight tracking-tight text-gray-800 sm:text-6xl">
          Selected work
        </h2>
      </div>

      {/* 2x2 category grid on desktop */}
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 sm:px-10 md:grid-cols-2 lg:gap-8 lg:px-16">
        {Object.keys(categories).map((key) => (
          <ProjectCard key={key} categoryKey={key} />
        ))}
      </div>
    </section>
  );
}
