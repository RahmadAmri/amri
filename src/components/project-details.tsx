import { Link2 } from "lucide-react";
import type { Project } from "@/lib/types";

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      {project.credit && <p className="project-credit">{project.credit}</p>}
      <p className="dialog-intro">{project.description}</p>
      <ul className="bullet-list">
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <ul className="tag-list" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="project-links">
        {project.links.map(({ label, url }) => (
          <a
            className="button secondary"
            href={url}
            key={url}
            target="_blank"
            rel="noreferrer"
          >
            <Link2 size={16} />
            {label}
          </a>
        ))}
      </div>
    </>
  );
}
