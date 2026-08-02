import Hero from "./Components/Hero";
import AboutSection from "./Components/Aboutsection";
import ProjectsSection from "./Components/Projectssection";
import Testimonials from "./Components/Testimonials";
import ServicesCTA from "./Components/Servicescta";

export const metadata = {
  title: "Full-Stack Web Developer in Lahore, Pakistan",
  description:
    "Zubair builds modern websites, CRM systems, dashboards, and AI chatbot solutions for businesses and startups in Pakistan and beyond.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Zubair",
            jobTitle: "Full-Stack Web Developer",
            description:
              "Full-stack web developer building websites, dashboards, CRM systems, and AI chatbot solutions for businesses and startups.",
            url: "https://zubair-portfolio.vercel.app",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Lahore",
              addressCountry: "PK",
            },
            sameAs: [
              "https://www.linkedin.com",
              "https://github.com",
            ],
            knowsAbout: [
              "Next.js",
              "React",
              "Node.js",
              "TypeScript",
              "CRM systems",
              "Chatbot development",
            ],
          }),
        }}
      />

      <div className="pt-32 pb-24">
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <Testimonials />
        <ServicesCTA />
      </div>
    </>
  );
}
