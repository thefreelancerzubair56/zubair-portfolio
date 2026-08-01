import Image from "next/image";
import Hero from "./Components/Hero";
import AboutSection from "./Components/Aboutsection";
import ProjectsSection from "./Components/Projectssection";
import Testimonials from "./Components/Testimonials";
import ServicesCTA from "./Components/Servicescta";

export default function Home() {
  return (
    <div className="pt-32 pb-24">
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <Testimonials />
      <ServicesCTA />
    </div>
  );
}
