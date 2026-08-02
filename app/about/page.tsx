import Image from "next/image";
import Reveal from "../Components/Reveal";

export const metadata = {
  title: "About",
  description:
    "Learn more about Zubair, a full-stack web developer specializing in modern web apps, backend systems, CRM tools, and business-focused digital products.",
  alternates: {
    canonical: "/about",
  },
};

const skills = [
  { name: "React / Next.js", level: 95 },
  { name: "Node.js / Express", level: 90 },
  { name: "TypeScript", level: 88 },
  { name: "UI / UX Design", level: 80 },
];


const timeline = [
  {
    year: "2025 — Now",
    title: "Full-Stack Web Developer, Freelance",
    desc: "Building modern, scalable web applications with React, Next.js, Node.js, and databases for clients and businesses."
  },
  {
    year: "2024 — 2025",
    title: "Full-Stack Developer",
    desc: "Developed responsive front-end interfaces, REST APIs, dashboards, and database-driven web applications from end to end."
  },
  {
    year: "2023 — 2024",
    title: "Junior Web Developer",
    desc: "Built and maintained web applications while gaining hands-on experience with React, JavaScript, Node.js, APIs, and SQL databases."
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">
            About Me <span className="eyebrow-line" />
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
            I build things for the web —{" "}
            <span className="text-accent">start to finish.</span>
          </h1>
          <p className="text-muted text-sm mt-6 leading-relaxed">
           I'm Zubair, a full-stack web developer based in Lahore, Pakistan. I work across the full web development lifecycle — from building clean, responsive interfaces to developing robust back-end systems, APIs, databases, and handling deployment. I care about creating web experiences that feel polished, fast, intuitive, and reliable, with attention to both the user experience and the technical details behind it.

          </p>
          <div className="grid grid-cols-3 gap-6 mt-10">
            {[["2+", "Years"], ["60+", "Projects"], ["30+", "Clients"]].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl text-ink">{n}</p>
                <p className="text-muted text-sm">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative aspect-4/5 rounded-3xl overflow-hidden border border-line">
            <Image
              src="/ChatGPT Image Aug 1, 2026, 05_57_52 PM.png"
              alt="Lara at her desk"
              fill
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section className="max-w-4xl mx-auto px-6 mt-28">
        <Reveal>
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-10">
            Skills
          </h2>
        </Reveal>
        <div className="flex flex-col gap-6">
          {skills.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.05}>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>{s.name}</span>
                  <span className="text-muted">{s.level}%</span>
                </div>
                <div className="h-1.5 bg-line rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all duration-1000"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 mt-28">
        <Reveal>
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-10">
            Experience
          </h2>
        </Reveal>
        <div className="flex flex-col">
          {timeline.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.08}>
              <div className="grid md:grid-cols-[160px_1fr] gap-4 py-6 border-t border-line">
                <p className="text-accent font-mono text-sm">{t.year}</p>
                <div>
                  <h3 className="font-display text-lg font-semibold">{t.title}</h3>
                  <p className="text-muted mt-2 leading-relaxed">{t.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}