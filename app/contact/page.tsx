import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "../Components/Reveal";
import ContactForm from "../Components/Contactform";

export const metadata = {
  title: "Contact",
  description:
    "Contact Zubair for custom website development, CRM development, AI chatbot integration, and full-stack product work.",
  alternates: {
    canonical: "/contact",
  },
};

const info = [
  { icon: Mail, label: "Email", value: "devzubair56@gmail.com" },
  { icon: Phone, label: "Phone", value: "+92 325 4855257" },
  { icon: MapPin, label: "Location", value: "Lahore, Pakistan" },
];

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <section className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">
            Get In Touch <span className="eyebrow-line" />
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold">
            Let&apos;s discuss the project
          </h1>
        </Reveal>
      </section>

      <section className="max-w-5xl mx-auto px-6 mt-20 grid md:grid-cols-[280px_1fr] gap-12">
        <Reveal className="flex flex-col gap-6">
          {info.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-panel border border-line flex items-center justify-center text-accent shrink-0">
                <Icon size={18} />
              </div>
              <div>
                <p className="text-muted text-xs uppercase tracking-wide">{label}</p>
                <p className="text-ink mt-1">{value}</p>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
    </div>
  );
}