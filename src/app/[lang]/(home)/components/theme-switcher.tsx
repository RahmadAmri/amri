"use client";

import { Check, Contrast, Monitor, Moon, Sun } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { useTheme } from "next-themes";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const options = [
  { value: "system", Icon: Monitor },
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
] as const;

export default function ThemeSwitcher({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu
      trigger={
        <button
          type="button"
          className="icon-button"
          aria-label={t.changeTheme}
          title={t.theme}
        >
          <Contrast size={17} />
        </button>
      }
    >
      {options.map(({ value, Icon }) => (
        <DropdownMenuItem key={value} onSelect={() => setTheme(value)}>
          <Icon size={16} />
          {t.themes[value]}
          {theme === value && <Check size={16} className="ml-auto" />}
        </DropdownMenuItem>
      ))}
    </DropdownMenu>
  );
}
