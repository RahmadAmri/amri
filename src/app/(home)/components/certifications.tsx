import { BadgeCheck, Link2 } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/config";

export default function Certifications() {
  return (
    <section aria-labelledby="cert-title">
      <h2 className="section-title small-title" id="cert-title">
        Certifications<em>.</em>
      </h2>
      {CERTIFICATIONS.map((cert) => (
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
