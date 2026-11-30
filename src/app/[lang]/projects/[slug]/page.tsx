import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/project-details";
import { localePath, type Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { routeLocale } from "@/lib/route-locale";
import { PROFILE, getProjects } from "@/lib/config";
import { pageMetadata } from "@/lib/site";
import Header from "../../(home)/components/header";
import { ProjectArt } from "../../(home)/components/project-art";

type ProjectPageProps = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects("en").map(({ id }) => ({ slug: id }));
}

function projectBySlug(slug: string, locale: Locale) {
  const project = getProjects(locale).find(({ id }) => id === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { lang, slug } = await params;
  const locale = routeLocale(lang);
  const t = messages[locale];
  const project = projectBySlug(slug, locale);
  return pageMetadata(
    locale,
    `/projects/${project.id}`,
    `${project.title} | ${PROFILE.name}`,
    `${project.description} ${t.projectDescription(project.title)}`,
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { lang, slug } = await params;
  const locale = routeLocale(lang);
  const t = messages[locale];
  const project = projectBySlug(slug, locale);
  return (
    <>
      <a className="skip-link" href="#content">
        {t.skip}
      </a>
      <Header locale={locale} path={`/projects/${project.id}`} />
      <main className="shell section-block project-page" id="content">
        <nav aria-label={t.breadcrumb} className="project-breadcrumb">
          <Link href={localePath(locale)}>{PROFILE.name}</Link>{" "}
          <span aria-hidden="true">/</span>{" "}
          <Link href={localePath(locale) + "#projects"}>{t.nav.projects}</Link>
        </nav>
        <article>
          <p className="eyebrow">
            {t.categories[project.category]} · {project.period}
          </p>
          <h1 className="section-title">{project.title}</h1>
          <ProjectArt
            locale={locale}
            project={project}
            loading="eager"
            sizes="(max-width: 900px) 92vw, 800px"
          />
          <ProjectDetails project={project} locale={locale} />
        </article>
      </main>
    </>
  );
}
