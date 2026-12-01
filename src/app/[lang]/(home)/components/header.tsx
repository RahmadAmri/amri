"use client";

import Link from "next/link";
import { Mail, Menu } from "lucide-react";
import { useRef } from "react";
import { localePath, locales, type Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import ThemeSwitcher from "./theme-switcher";
import { Mark } from "./mark";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const sections = ["projects", "experience", "skills", "background"] as const;
const languageNames = { en: "English", id: "Bahasa Indonesia" };

export default function Header({
  locale,
  path = "/",
}: {
  locale: Locale;
  path?: string;
}) {
  const t = messages[locale];
  const home = localePath(locale);
  const sectionSelected = useRef(false);
  const links = sections.map((section) => ({
    href: `${home}#${section}`,
    hash: `#${section}`,
    label: t.nav[section],
  }));
  return (
    <header className="masthead">
      <div className="shell masthead-inner">
        <Link
          href={`${home}#top`}
          className="wordmark"
          aria-label={`Rahmad Maulidi Amri, ${t.home}`}
        >
          <Mark />
        </Link>
        <nav className="desktop-nav" aria-label={t.navLabel}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <nav aria-label={t.language} className="language-switcher">
            {locales.map((language) => (
              <a
                key={language}
                href={localePath(language, path)}
                hrefLang={language}
                lang={language}
                aria-current={locale === language ? "page" : undefined}
                aria-label={languageNames[language]}
                title={languageNames[language]}
                onClick={(event) => {
                  event.currentTarget.search = window.location.search;
                  event.currentTarget.hash = window.location.hash;
                }}
              >
                {language.toUpperCase()}
              </a>
            ))}
          </nav>
          <ThemeSwitcher locale={locale} />
          <Link
            className="contact-button"
            href={`${home}#contact`}
            aria-label={t.contact}
          >
            <Mail size={15} />
            <span>{t.contact}</span>
          </Link>
          <DropdownMenu
            modal={false}
            onCloseAutoFocus={(event) => {
              if (sectionSelected.current) {
                event.preventDefault();
                sectionSelected.current = false;
              }
            }}
            trigger={
              <button
                type="button"
                className="icon-button mobile-menu-button"
                aria-label={t.openNav}
              >
                <Menu size={19} />
              </button>
            }
          >
            {links.map(({ href, hash, label }) => (
              <DropdownMenuItem
                key={href}
                asChild
                onSelect={() => {
                  sectionSelected.current = true;
                }}
              >
                <a href={path === "/" ? hash : href}>{label}</a>
              </DropdownMenuItem>
            ))}
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
