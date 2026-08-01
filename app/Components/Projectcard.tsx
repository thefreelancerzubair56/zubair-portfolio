"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

type Project = {
  slug: string;
  tag: string;
  title: string;
  desc: string;
  image: string;
  stack: string[];
};

export default function ProjectCard({
  project,
  reverse = false,
  index = 0,
}: {
  project: Project;
  reverse?: boolean;
  index?: number;
}) {
  return (
    <Reveal delay={index * 0.05}>
      <div
        className={`grid md:grid-cols-2 gap-8 items-center ${
          reverse ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        <motion.div
          whileHover={{ scale: 1.02, rotate: reverse ? -0.5 : 0.5 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-line group"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
        </motion.div>

        <div>
          <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-2">
            {project.tag}
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold">
            {project.title}
          </h3>
          <p className="text-muted mt-4 leading-relaxed">{project.desc}</p>

          <div className="flex flex-wrap gap-2 mt-4">
            {project.stack.map((s) => (
              <span
                key={s}
                className="text-xs font-mono text-muted border border-line rounded-full px-3 py-1"
              >
                {s}
              </span>
            ))}
          </div>

          <a
            href="#"
            className="glass-btn inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full mt-6"
          >
            Project Details <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </Reveal>
  );
}