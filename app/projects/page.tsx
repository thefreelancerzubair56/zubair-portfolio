import ProjectCard from "../Components/Projectcard";
import Reveal from "../Components/Reveal";
import { projects } from "../Data/Data";


export default function ProjectsPage() {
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
            A mix of client work and personal builds — web apps, dashboards,
            and mobile products, end to end.
          </p>
        </Reveal>
      </section>

      <section className="max-w-5xl mx-auto px-6 mt-24 flex flex-col gap-24">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} reverse={i % 2 === 1} index={i} />
        ))}
      </section>
    </div>
  );
}