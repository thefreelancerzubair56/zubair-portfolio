import ProjectsClient from "./ProjectsClient";

export const metadata = {
  title: "Projects",
  description:
    "Explore Zubair's portfolio of business websites, CRM systems, dashboards, and chatbot projects built for real business growth.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="pt-32 pb-24">
      <ProjectsClient />
    </div>
  );
}