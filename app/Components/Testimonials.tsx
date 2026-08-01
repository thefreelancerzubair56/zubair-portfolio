"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Reveal from "./Reveal";
import { testimonials } from "../Data/Data";

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  const next = () => setI((v) => (v + 1) % testimonials.length);
  const prev = () => setI((v) => (v - 1 + testimonials.length) % testimonials.length);

  const item = testimonials[i];

  return (
    <section className="py-24 border-t border-line bg-panel relative overflow-hidden">
      <div className="max-w-2xl mx-auto px-6 text-center relative">
        <Reveal>
          <Quote className="text-accent mx-auto mb-6" size={32} />
        </Reveal>

        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-accent hover:text-accent transition-colors shrink-0"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="min-h-[160px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-lg text-ink/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="text-accent font-semibold mt-6">{item.name}</p>
                <p className="text-muted text-sm">{item.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={next}
            className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-accent hover:text-accent transition-colors shrink-0"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === i ? "w-6 bg-accent" : "w-1.5 bg-line"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}