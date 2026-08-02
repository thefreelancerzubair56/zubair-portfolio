import Link from "next/link";
import { ArrowRight, Code2, Layers, Smartphone, Server } from "lucide-react";
import Reveal from "../Components/Reveal";
import { services } from "../Data/Data";

export const metadata = {
  title: "Services",
  description:
    "Web development services including full-stack websites, custom CRM systems, dashboards, API integrations, and AI chatbot solutions for growing businesses.",
  alternates: {
    canonical: "/services",
  },
};

const icons = [Code2, Server, Layers, Smartphone];

const process = [
  { title: "Discover", desc: "Understand the goal, users, and constraints before writing a line of code." },
  { title: "Design", desc: "Wireframe, then design in-context — real content, real states, real edge cases." },
  { title: "Build", desc: "Ship in small, reviewable increments with tests and CI from day one." },
  { title: "Launch & Support", desc: "Deploy, monitor, and iterate based on how people actually use it." },
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24">
      <section className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">
            What I Do <span className="eyebrow-line" />
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold">
            Services
          </h1>
        </Reveal>
      </section>

      <section className="max-w-5xl mx-auto px-6 mt-20 grid sm:grid-cols-2 gap-6">
        {services.map((s, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="group border border-line rounded-2xl p-8 h-full hover:border-accent/60 transition-colors bg-panel">
                <Icon className="text-accent mb-5" size={28} />
                <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                <p className="text-muted mt-3 leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </section>

      <section className="max-w-5xl mx-auto px-6 mt-28">
        <Reveal>
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-12 text-center">
            How I Work
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {process.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div>
                <p className="font-mono text-accent text-sm mb-2">0{i + 1}</p>
                <h3 className="font-display font-semibold">{p.title}</h3>
                <p className="text-muted text-sm mt-2 leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal className="text-center mt-24">
        <Link
          href="/contact"
          className="fill-btn inline-flex items-center gap-2 text-sm font-semibold px-8 py-3.5 rounded-full"
        >
          Start a Project <ArrowRight size={16} />
        </Link>
      </Reveal>
    </div>
  );
}