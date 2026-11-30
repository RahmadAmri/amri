import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import {
  Atom,
  Database,
  Download,
  Github,
  Hexagon,
  Layers3,
  Linkedin,
} from "lucide-react";
import { getProfile } from "@/lib/config";
import { AvatarImage } from "./avatar-image";

export default function About({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const profile = getProfile(locale);

  return (
    <>
      <section className="shell hero" aria-labelledby="hero-name">
        <div className="hero-copy">
          <p className="eyebrow role-label">
            <span aria-hidden="true" />
            {profile.role}
          </p>
          <h1 id="hero-name">
            Rahmad{" "}
            <em>
              Maulidi Amri<span>.</span>
            </em>
          </h1>
          <p className="intro">{profile.summary}</p>
          <div className="hero-buttons">
            <a href="#projects" className="button primary">
              <Layers3 size={17} />
              {t.explore}
            </a>
            <a
              href="/cv.pdf"
              download="RahmadAmri-CV.pdf"
              className="button secondary"
            >
              <Download size={17} />
              {t.download}
            </a>
          </div>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} />
              GitHub
            </a>
            <span aria-hidden="true" />
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>
        </div>
        <AvatarImage locale={locale} />
      </section>
      <div className="stack-border">
        <div className="shell stack-rail">
          <p className="eyebrow">{t.stack}</p>
          <ul aria-label={t.technologies}>
            <li>
              <b className="js-glyph" aria-hidden="true">
                JS
              </b>
              JavaScript
            </li>
            <li>
              <b className="js-glyph" aria-hidden="true">
                TS
              </b>
              TypeScript
            </li>
            <li>
              <Atom aria-hidden="true" />
              React
            </li>
            <li>
              <b className="next-glyph" aria-hidden="true">
                N
              </b>
              Next.js
            </li>
            <li>
              <Hexagon aria-hidden="true" />
              Node.js
            </li>
            <li>
              <Database aria-hidden="true" />
              PostgreSQL
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
