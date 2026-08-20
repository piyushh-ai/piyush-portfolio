import { projects } from "@/data/projects";

export default function sitemap() {
  const baseUrl = "https://piyushsirolia.vercel.app";

  const staticPages = [
    "",
    "/about",
    "/projects",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const dynamicProjects = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticPages, ...dynamicProjects];
}
