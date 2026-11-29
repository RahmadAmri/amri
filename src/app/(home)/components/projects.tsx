"use client";

import { useId, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { PROJECTS } from "@/lib/config";
import type { Project } from "@/lib/types";
import { ProjectDetails } from "@/components/project-details";
import { ProjectArt } from "./project-art";

const categories = ["All", "Full-stack", "Frontend", "Mobile"] as const;

function ProjectCard({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const href = `/projects/${project.id}`;

  return (
    <article className="project-card">
      <ProjectArt project={project} />
      <div className="project-copy">
        <p className="project-meta">
          <span>{project.category}</span>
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
            aria-label={`View ${project.title} details`}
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
              {project.category} · {project.period}
            </p>
            <button
              className="icon-button"
              aria-label="Close project details"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <h2 id={titleId}>{project.title}</h2>
          <ProjectDetails project={project} />
          <a className="inline-link project-permalink" href={href}>
            Open project page
          </a>
        </div>
      </dialog>
    </article>
  );
}

export default function Projects() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const projects =
    category === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category);

  return (
    <section
      className="shell section-block"
      id="projects"
      aria-labelledby="project-title"
    >
      <div className="section-head projects-head">
        <h2 id="project-title" className="section-title">
          Selected <em>projects.</em>
        </h2>
        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects by discipline"
        >
          {categories.map((option) => (
            <button
              key={option}
              aria-pressed={category === option}
              onClick={() => setCategory(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {projects.length} projects shown
      </p>
      <div
        className={`project-grid ${category === "All" ? "project-grid-all" : ""}`}
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
