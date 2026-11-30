import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { getSkills } from "@/lib/config";

export default function Skills({ locale }: { locale: Locale }) {
  const t = messages[locale];

  return (
    <section
      className="shell section-block"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-head">
        <h2 className="section-title" id="skills-title">
          {t.skillsHeading[0]} <em>{t.skillsHeading[1]}</em>
        </h2>
      </div>
      <div className="skill-grid">
        {getSkills(locale).map(({ label, skill }) => (
          <div key={label} className="skill-group">
            <h3>{label}</h3>
            <p>{skill.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
