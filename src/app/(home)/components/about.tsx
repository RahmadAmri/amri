import {
  Atom,
  Database,
  Download,
  Github,
  Hexagon,
  Layers3,
  Linkedin,
} from "lucide-react";
import { PROFILE } from "@/lib/config";
import { AvatarImage } from "./avatar-image";

export default function About() {
  return (
    <>
      <section className="shell hero" aria-labelledby="hero-name">
        <div className="hero-copy">
          <p className="eyebrow role-label">
            <span aria-hidden="true" />
            {PROFILE.role}
          </p>
          <h1 id="hero-name">
            Rahmad{" "}
            <em>
              Maulidi Amri<span>.</span>
            </em>
          </h1>
          <p className="intro">{PROFILE.summary}</p>
          <div className="hero-buttons">
            <a href="#projects" className="button primary">
              <Layers3 size={17} />
              Explore projects
            </a>
            <a
              href="/cv.pdf"
              download="RahmadAmri-CV.pdf"
              className="button secondary"
            >
              <Download size={17} />
              Download CV
            </a>
          </div>
          <div className="social-links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              <Github size={16} />
              GitHub
            </a>
            <span aria-hidden="true" />
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>
        </div>
        <AvatarImage />
      </section>
      <div className="stack-border">
        <div className="shell stack-rail">
          <p className="eyebrow">Core stack</p>
          <ul aria-label="Core technologies">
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
