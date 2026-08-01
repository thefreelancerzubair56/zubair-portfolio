"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const CODE_LINES = Array.from({ length: 30 }).map((_, i) =>
  [
    "<div className=\"nav-indicator\">",
    ".cart-menu li:hover { color: #39ff8a }",
    "const [scrolled, setScrolled] = useState(false);",
    ".sf-menu > li.current_page > a { border: 0 }",
    "export default function Hero() {",
    "  return <section>...</section>",
    "}",
  ][i % 7]
);

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 15,
  });

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-grid-glow">
      <div className="code-veil select-none" aria-hidden>
        {CODE_LINES.map((line, i) => (
          <div key={i} style={{ marginLeft: (i * 37) % 240 }}>
            {line}
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 text-xs text-accent border border-accent/40 rounded-full px-3 py-1 mb-6">
            <Sparkles size={14} />
            Available for freelance work
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.08] font-semibold">
            <span className="text-muted">&lt;</span>Hi, This is Zubair
            <span className="text-muted">&gt;</span>
            <br />
            <span className="text-accent">Web Programmer</span>
            <motion.span
              className="inline-block w-[3px] h-10 md:h-12 bg-accent ml-2 align-middle"
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
            />
          </h1>

          <p className="text-muted mt-6 max-w-md leading-relaxed">
            Full-stack developer based in Lahore, Pakistan.
            I design, build, and ship products from first sketch to production.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="/projects" className="fill-btn text-sm font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2">
              Visit My Work <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="glass-btn text-sm font-semibold px-6 py-3 rounded-full">
              Hire Me
            </Link>
          </div>

          <div className="flex gap-8 mt-14 text-sm">
            {[
              ["4+", "Years Experience"],
              ["60+", "Projects Done"],
              ["30+", "Happy Clients"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-2xl text-ink">{n}</p>
                <p className="text-muted">{l}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          ref={ref}
          onMouseMove={handleMouse}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          style={{ rotateX, rotateY, transformPerspective: 900 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-line bg-panel shadow-[0_0_80px_rgba(57,255,138,0.08)]">
            <Image
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop"
              alt="Lara, web programmer, working on a laptop"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -left-8 top-10 bg-panel2 border border-line rounded-xl px-4 py-3 text-xs font-mono shadow-xl hidden sm:block"
          >
            <span className="text-accent">const</span> role ={" "}
            <span className="text-accent">&quot;Full-Stack&quot;</span>;
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.5 }}
            className="absolute -right-6 bottom-16 bg-panel2 border border-line rounded-xl px-4 py-3 text-xs font-mono shadow-xl hidden sm:block"
          >
            build:{" "}
            <span className="text-accent">passing ✓</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}