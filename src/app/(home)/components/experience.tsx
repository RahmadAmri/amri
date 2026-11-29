import Image from "next/image";
import { Link2, Plus } from "lucide-react";
import { EXPERIENCES } from "@/lib/config";

export default function Experience() {
  return (
    <section
      className="experience-band"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="shell section-block section-split">
        <div className="section-aside">
          <h2 className="section-title" id="experience-title">
            Work <em>experience.</em>
          </h2>
          <p>
            My work spans offline-first point-of-sale systems, member
            registration, and tournament platforms, with REST APIs and payment
            gateway integrations.
          </p>
        </div>
        <div className="experience-list">
          {EXPERIENCES.map((job, index) => (
            <details className="job" key={job.company} open={index === 0}>
              <summary>
                <span className="job-meta">
                  {job.start} – {job.end} · {job.type}
                </span>
                <span className="job-title">{job.company}</span>
                <span className="job-role">
                  {job.role} · {job.location}
                </span>
                <span className="disclosure-icon">
                  <Plus size={18} />
                </span>
              </summary>
              <div className="job-body">
                <a
                  className="logo-tile"
                  href={job.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${job.company} website`}
                >
                  <Image
                    src={`/assets/${job.logo}`}
                    width={100}
                    height={40}
                    alt={job.company}
                  />
                </a>
                {job.project && (
                  <a
                    className="inline-link"
                    href={job.project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Link2 size={15} />
                    {job.project.title}
                  </a>
                )}
                <ul className="bullet-list">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
