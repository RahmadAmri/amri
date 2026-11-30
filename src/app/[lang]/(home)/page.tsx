import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { messages } from "@/lib/messages";
import { routeLocale } from "@/lib/route-locale";
import { PROFILE, getProjects } from "@/lib/config";
import { pageMetadata } from "@/lib/site";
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

type HomeProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: HomeProps) {
  const locale = routeLocale((await params).lang);
  const t = messages[locale];
  return pageMetadata(locale, "/", t.profileTitle, t.profileDescription);
}

export default async function HomePage({ params }: HomeProps) {
  const locale = routeLocale((await params).lang);
  const t = messages[locale];
  return (
    <div id="top">
      <ProfileSchema locale={locale} />
      <a className="skip-link" href="#content">
        {t.skip}
      </a>
      <Header locale={locale} />
      <main id="content">
        <About locale={locale} />
        <AnimateIn>
          <Projects locale={locale} projects={getProjects(locale)} />
        </AnimateIn>
        <AnimateIn>
          <Experience locale={locale} />
        </AnimateIn>
        <AnimateIn>
          <Skills locale={locale} />
        </AnimateIn>
        <div className="background-band" id="background">
          <AnimateIn className="shell section-block background-grid">
            <Education locale={locale} />
            <Certifications locale={locale} />
          </AnimateIn>
        </div>
      </main>
      <footer id="contact" className="footer">
        <div className="shell">
          <div className="footer-main">
            <div>
              <p className="eyebrow">{PROFILE.location}</p>
              <h2>
                {t.contactHeading[0]} <em>{t.contactHeading[1]}</em>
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
            <a href="#top">{t.backTop}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
