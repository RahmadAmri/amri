import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { FileText } from "lucide-react";
import Image from "next/image";
import { getEducations } from "@/lib/config";

export default function Education({ locale }: { locale: Locale }) {
  const t = messages[locale];

  return (
    <section aria-labelledby="education-title">
      <h2 className="section-title small-title" id="education-title">
        {t.education}
        <em>.</em>
      </h2>
      {getEducations(locale).map((school) => (
        <div key={school.school} className="school-row">
          <div className="school-logo">
            <Image
              src={`/assets/${school.logo}`}
              width={64}
              height={40}
              alt=""
            />
          </div>
          <div>
            <p className="job-meta">
              {school.start} – {school.end}
            </p>
            <h3>
              {school.link ? (
                <a href={school.link} target="_blank" rel="noreferrer">
                  {school.school}
                </a>
              ) : (
                school.school
              )}
            </h3>
            <p>{school.program}</p>
            <p className="school-location">{school.location}</p>
            {school.transcript && (
              <a
                className="inline-link"
                href={school.transcript}
                target="_blank"
                rel="noreferrer"
              >
                <FileText size={14} />
                {t.transcript}
              </a>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
