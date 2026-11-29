import { Mail, Menu } from "lucide-react";
import ThemeSwitcher from "./theme-switcher";
import { Mark } from "./mark";
import { MobileMenu } from "./mobile-menu";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#background", label: "Background" },
];

export default function Header() {
  return (
    <header className="masthead">
      <div className="shell masthead-inner">
        <a href="#top" className="wordmark" aria-label="Rahmad Amri, home">
          <Mark />
        </a>
        <nav className="desktop-nav" aria-label="Portfolio sections">
          {links.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeSwitcher />
          <a className="contact-button" href="#contact">
            <Mail size={15} /> Get in touch
          </a>
          <MobileMenu links={links}>
            <Menu size={19} />
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
