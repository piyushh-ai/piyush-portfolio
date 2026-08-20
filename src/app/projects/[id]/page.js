import ProjectDetail from "@/components/Projects/ProjectDetail";
import Footer from "@/components/Home/Footer";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id.toString() === id);

  if (!project) return { title: "Project Not Found" };

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} | Piyush Sirolia`,
      description: project.description,
      url: `https://piyushsirolia.vercel.app/projects/${id}`,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.name,
      description: project.description,
      images: [project.image],
    },
  };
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
