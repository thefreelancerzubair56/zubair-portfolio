import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function ServicesCTA() {
  return (
    <section className="border-t border-line">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2">
        <Reveal className="p-12 md:p-16 border-b md:border-b-0 md:border-r border-line">
          <Link href="/services" className="group flex items-center justify-between">
            <span className="font-display text-2xl md:text-3xl font-semibold">
              My Services
            </span>
            <ArrowRight className="text-accent group-hover:translate-x-2 transition-transform" />
          </Link>
        </Reveal>
        <Reveal delay={0.1} className="p-12 md:p-16">
          <Link href="/projects" className="group flex items-center justify-between">
            <span className="font-display text-2xl md:text-3xl font-semibold text-accent">
              Visit My Works
            </span>
            <ArrowRight className="text-accent group-hover:translate-x-2 transition-transform" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}