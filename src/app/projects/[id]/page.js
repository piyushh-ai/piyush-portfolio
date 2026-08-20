import ProjectDetail from "@/components/Projects/ProjectDetail";
import Footer from "@/components/Home/Footer";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export default async function Page({ params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id.toString() === id);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <ProjectDetail project={project} />
      <Footer />
    </main>
  );
}
