import ProjectsList from "@/components/Projects/ProjectsList";
import Footer from "@/components/Home/Footer";

export const metadata = {
  title: "Projects",
  description: "Explore the selected works and case studies of Piyush Sirolia, an AI-powered fullstack developer.",
  openGraph: {
    title: "Projects | Piyush Sirolia",
    description: "Explore the selected works and case studies of Piyush Sirolia, an AI-powered fullstack developer.",
    url: "https://piyushsirolia.vercel.app/projects",
  },
};

export default function Page() {
    return (
        <main>
            <ProjectsList />
            <Footer />
        </main>
    );
}