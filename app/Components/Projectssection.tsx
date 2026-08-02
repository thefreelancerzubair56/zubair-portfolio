"use client";

import Link from "next/link";
import { useState } from "react";
import ProjectCard from "./Projectcard";
import { projectCategories, projects, type ProjectCategory } from "../Data/Data";
import Reveal from "./Reveal";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const featured = filteredProjects.slice(0, 3);

  return (
    <section className="relative py-24 border-t border-line overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative">
        <Reveal className="text-center mb-10">
          <h2 className="font-display text-4xl md:text-6xl font-semibold">
            &lt;Projects/&gt;
          </h2>
        </Reveal>

        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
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

        <div className="flex flex-col gap-20">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} reverse={i === 1} index={i} />
          ))}
        </div>

        <Reveal className="text-center mt-16">
          <Link
            href="/projects"
            className="glass-btn inline-block text-sm font-semibold px-8 py-3 rounded-full"
          >
            More Projects
          </Link>
        </Reveal>
      </div>
    </section>
  );
}