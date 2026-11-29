"use client";

import Link from "next/link";
import { Mail, Menu } from "lucide-react";
import ThemeSwitcher from "./theme-switcher";
import { Mark } from "./mark";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#background", label: "Background" },
];

export default function Header() {
  return (
    <header className="masthead">
      <div className="shell masthead-inner">
        <Link
          href="/#top"
          className="wordmark"
          aria-label="Rahmad Maulidi Amri, home"
        >
          <Mark />
        </Link>
        <nav className="desktop-nav" aria-label="Portfolio sections">
          {links.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeSwitcher />
          <Link className="contact-button" href="/#contact">
            <Mail size={15} /> Get in touch
          </Link>
          <DropdownMenu
            trigger={
              <button
                type="button"
                className="icon-button mobile-menu-button"
                aria-label="Open navigation"
              >
                <Menu size={19} />
              </button>
            }
          >
            {links.map(({ href, label }) => (
              <DropdownMenuItem key={href} asChild>
                <Link href={href}>{label}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
