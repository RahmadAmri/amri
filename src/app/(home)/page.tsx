import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/lib/config";
import { pageMetadata, PROFILE_DESCRIPTION, PROFILE_TITLE } from "@/lib/site";
import { ProfileSchema } from "./components/profile-schema";
import { AnimateIn } from "@/components/animate-in";
import About from "./components/about";
import Certifications from "./components/certifications";
import Education from "./components/education";
import Experience from "./components/experience";
import Header from "./components/header";
import { Mark } from "./components/mark";
import Projects from "./components/projects";
import Skills from "./components/skills";

export const metadata = pageMetadata("/", PROFILE_TITLE, PROFILE_DESCRIPTION);

export default function HomePage() {
  return (
    <div id="top">
      <ProfileSchema />
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">
        <About />
        <AnimateIn>
          <Projects />
        </AnimateIn>
        <AnimateIn>
          <Experience />
        </AnimateIn>
        <AnimateIn>
          <Skills />
        </AnimateIn>
        <div className="background-band" id="background">
          <AnimateIn className="shell section-block background-grid">
            <Education />
            <Certifications />
          </AnimateIn>
        </div>
      </main>
      <footer id="contact" className="footer">
        <div className="shell">
          <div className="footer-main">
            <div>
              <p className="eyebrow">{PROFILE.location}</p>
              <h2>
                Get in <em>touch.</em>
              </h2>
            </div>
            <div className="footer-contact">
              <a href={`mailto:${PROFILE.email}`}>
                <Mail />
                {PROFILE.email}
              </a>
              <a href={`tel:${PROFILE.phone}`}>
                <Phone />
                {PROFILE.phone}
              </a>
              <div className="social-links">
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  <Github size={16} />
                  GitHub
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div className="footer-base">
            <p>
              <Mark />© {new Date().getFullYear()} {PROFILE.name}
            </p>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
