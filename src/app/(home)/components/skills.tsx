import { SKILLS } from "@/lib/config";

export default function Skills() {
  return (
    <section
      className="shell section-block"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-head">
        <h2 className="section-title" id="skills-title">
          Skills <em>& tools.</em>
        </h2>
      </div>
      <div className="skill-grid">
        {SKILLS.map(({ label, skill }) => (
          <div key={label} className="skill-group">
            <h3>{label}</h3>
            <p>{skill.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
