import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import Image from "next/image";
import { Link2, Plus } from "lucide-react";
import { getExperiences } from "@/lib/config";

export default function Experience({ locale }: { locale: Locale }) {
  const t = messages[locale];

  return (
    <section
      className="experience-band"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="shell section-block section-split">
        <div className="section-aside">
          <h2 className="section-title" id="experience-title">
            {t.experienceHeading[0]} <em>{t.experienceHeading[1]}</em>
          </h2>
          <p>{t.experienceIntro}</p>
        </div>
        <div>
          {getExperiences(locale).map((job, index) => (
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
                  aria-label={t.website(job.company)}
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
