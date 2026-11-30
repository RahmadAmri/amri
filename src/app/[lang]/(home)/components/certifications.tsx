import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { BadgeCheck, Link2 } from "lucide-react";
import { getCertifications } from "@/lib/config";

export default function Certifications({ locale }: { locale: Locale }) {
  const t = messages[locale];

  return (
    <section aria-labelledby="cert-title">
      <h2 className="section-title small-title" id="cert-title">
        {t.certifications}
        <em>.</em>
      </h2>
      {getCertifications(locale).map((cert) => (
        <a
          key={cert.title}
          className="certificate"
          href={cert.link}
          target="_blank"
          rel="noreferrer"
        >
          <BadgeCheck size={23} />
          <div>
            <p className="job-meta">HackerRank · Jun 2025</p>
            <h3>{cert.title}</h3>
          </div>
          <Link2 size={17} />
        </a>
      ))}
    </section>
  );
}
