import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/project-details";
import { PROFILE, PROJECTS } from "@/lib/config";
import { pageMetadata } from "@/lib/site";
import Header from "../../(home)/components/header";
import { ProjectArt } from "../../(home)/components/project-art";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ id }) => ({ slug: id }));
}

function projectBySlug(slug: string) {
  const project = PROJECTS.find(({ id }) => id === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = projectBySlug((await params).slug);
  return pageMetadata(
    `/projects/${project.id}`,
    `${project.title} | ${PROFILE.name}`,
    `${project.description} Explore ${PROFILE.name}’s work on ${project.title}.`,
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = projectBySlug((await params).slug);
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main className="shell section-block project-page" id="content">
        <nav aria-label="Breadcrumb" className="project-breadcrumb">
          <Link href="/">{PROFILE.name}</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/#projects">Projects</Link>
        </nav>
        <article>
          <p className="eyebrow">
            {project.category} · {project.period}
          </p>
          <h1 className="section-title">{project.title}</h1>
          <ProjectArt project={project} />
          <ProjectDetails project={project} />
        </article>
      </main>
    </>
  );
}
