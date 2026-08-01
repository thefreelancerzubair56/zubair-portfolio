import Link from "next/link";
import ProjectCard from "./Projectcard";
import { projects } from "../Data/Data";
import Reveal from "./Reveal";

export default function ProjectsSection() {
  const featured = projects.slice(0, 3);

  return (
    <section className="relative py-24 border-t border-line overflow-hidden">
     
      <div className="max-w-5xl mx-auto px-6 relative">
        <Reveal className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-6xl font-semibold">
            &lt;Projects/&gt;
          </h2>
        </Reveal>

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