"use client";

import { useState } from "react";
import ProjectCard from "../Components/Projectcard";
import Reveal from "../Components/Reveal";
import { projectCategories, projects, type ProjectCategory } from "../Data/Data";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="pt-32 pb-24">
      <section className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">
            Selected Work <span className="eyebrow-line" />
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold">
            Projects
          </h1>
          <p className="text-muted mt-6 max-w-xl mx-auto leading-relaxed">
            A mix of client work and personal builds — websites, CRMs, and AI chatbots built to solve real business goals.
          </p>
        </Reveal>
      </section>

      <section className="max-w-5xl mx-auto px-6 mt-16">
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "border-accent bg-accent text-bg"
                    : "border-line text-muted hover:border-accent hover:text-accent"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 mt-10 flex flex-col gap-24">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} reverse={i % 2 === 1} index={i} />
          ))
        ) : (
          <div className="text-center py-20">
            <p className="text-muted text-lg">No projects found in this category yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}