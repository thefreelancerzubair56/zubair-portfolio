"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

type Project = {
  slug: string;
  category: string;
  tag: string;
  title: string;
  desc: string;
  image: string;
  gallery?: string[];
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
  const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project.slug]);

  const hasSlider = images.length > 1;
  const currentImage = images[activeSlide] || project.image;

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + images.length) % images.length);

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
          className="relative aspect-[4/2] rounded-2xl overflow-hidden border border-line group"
        >
          <Image
            src={currentImage}
            alt={project.title}
            fill
            className="object-contain transition-transform duration-700"
          />

          {hasSlider && (
            <>
              <div className="absolute inset-0 bg-linear-to-t from-bg/70 via-transparent to-transparent" />

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous image"
                className="absolute left-3 cursor-pointer top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition hover:bg-bg/80"
              >
                <ArrowLeft size={16} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next image"
                className="absolute right-3 cursor-pointer top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition hover:bg-bg/80"
              >
                <ArrowRight size={16} />
              </button>

              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      idx === activeSlide ? "bg-accent" : "bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {!hasSlider && (
            <div className="absolute inset-0 bg-linear-to-t from-bg/70 via-transparent to-transparent" />
          )}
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

          {/* <a
            href="#"
            className="glass-btn inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full mt-6"
          >
            Project Details <ArrowUpRight size={16} />
          </a> */}
        </div>
      </div>
    </Reveal>
  );
}