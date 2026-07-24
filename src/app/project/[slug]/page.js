import ProjectPage from "@/components/ProjectPage";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { slug } = await params;

  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1 || !projects[index]) {
    notFound();
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <>
      <ProjectPage project={project} nextProject={nextProject} />
    </>
  );
}