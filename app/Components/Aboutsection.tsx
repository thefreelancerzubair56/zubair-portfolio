import Link from "next/link";
import Reveal from "./Reveal";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-24 border-t border-line">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-accent text-sm font-semibold tracking-widest uppercase">
            About Me <span className="eyebrow-line" />
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-lg md:text-xl text-muted leading-relaxed mt-6">
            Hi, this is Zubair. A full-stack  developer based in
            Lahore, Pakistan. My skills are broad — from UX to design,
            front-end to back-end development. I enjoy each part of the
            process and love building web apps from start
            to finish, for clients all over the world.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <Link
            href="/about"
            className="glass-btn inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full mt-8"
          >
            More About Me <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}