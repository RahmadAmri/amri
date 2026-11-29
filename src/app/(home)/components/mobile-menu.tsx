"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function MobileMenu({
  links,
  children,
}: {
  links: { href: string; label: string }[];
  children: React.ReactNode;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="icon-button mobile-menu-button"
        aria-label="Open navigation"
      >
        {children}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="theme-menu">
        {links.map(({ href, label }) => (
          <DropdownMenuItem key={href} asChild>
            <a href={href}>{label}</a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
