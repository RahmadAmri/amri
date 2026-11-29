"use client";

import { Check, Contrast, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const options = [
  { value: "system", label: "System", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu
      trigger={
        <button
          type="button"
          className="icon-button"
          aria-label="Change color theme"
          title="Color theme"
        >
          <Contrast size={17} />
        </button>
      }
    >
      {options.map(({ value, label, Icon }) => (
        <DropdownMenuItem key={value} onSelect={() => setTheme(value)}>
          <Icon size={16} />
          {label}
          {theme === value && <Check size={16} className="ml-auto" />}
        </DropdownMenuItem>
      ))}
    </DropdownMenu>
  );
}
