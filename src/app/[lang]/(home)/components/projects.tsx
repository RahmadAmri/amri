"use client";

import { useId, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { messages } from "@/lib/messages";
import { localePath, type Locale } from "@/lib/locale";
import type { Project } from "@/lib/types";
import { ProjectDetails } from "@/components/project-details";
import { ProjectArt } from "./project-art";

const categories = ["All", "Full-stack", "Frontend", "Mobile"] as const;

function ProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const t = messages[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const href = localePath(locale, `/projects/${project.id}`);

  return (
    <article className="project-card">
      <ProjectArt project={project} locale={locale} />
      <div className="project-copy">
        <p className="project-meta">
          <span>{t.categories[project.category]}</span>
          <i />
          {project.period}
        </p>
        <h3>
          <a
            className="project-trigger"
            href={href}
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                !dialog.current?.showModal
              )
                return;
              event.preventDefault();
              dialog.current.showModal();
            }}
            aria-haspopup="dialog"
            aria-label={t.viewDetails(project.title)}
          >
            {project.title}
            <span className="project-plus">
              <Plus size={18} />
            </span>
          </a>
        </h3>
        <p className="project-description">{project.description}</p>
      </div>
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-content">
          <div className="dialog-heading">
            <p className="eyebrow">
              {t.categories[project.category]} · {project.period}
            </p>
            <button
              className="icon-button"
              aria-label={t.closeDetails}
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <h2 id={titleId}>{project.title}</h2>
          <ProjectDetails project={project} locale={locale} />
          <a className="inline-link project-permalink" href={href}>
            {t.openProject}
          </a>
        </div>
      </dialog>
    </article>
  );
}

export default function Projects({
  locale,
  projects,
}: {
  locale: Locale;
  projects: Project[];
}) {
  const t = messages[locale];
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const visibleProjects =
    category === "All"
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <section
      className="shell section-block"
      id="projects"
      aria-labelledby="project-title"
    >
      <div className="section-head projects-head">
        <h2 id="project-title" className="section-title">
          {t.projectsHeading[0]} <em>{t.projectsHeading[1]}</em>
        </h2>
        <div className="project-filters" role="group" aria-label={t.filters}>
          {categories.map((option) => (
            <button
              key={t.categories[option]}
              aria-pressed={category === option}
              onClick={() => setCategory(option)}
            >
              {t.categories[option]}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {t.count(visibleProjects.length)}
      </p>
      <div className="project-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} locale={locale} />
        ))}
      </div>
    </section>
  );
}
