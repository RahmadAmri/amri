"use client";

import * as Menu from "@radix-ui/react-dropdown-menu";
import type { ReactElement, ReactNode } from "react";

export { Item as DropdownMenuItem } from "@radix-ui/react-dropdown-menu";

export function DropdownMenu({
  trigger,
  children,
}: {
  trigger: ReactElement;
  children: ReactNode;
}) {
  return (
    <Menu.Root>
      <Menu.Trigger asChild>{trigger}</Menu.Trigger>
      <Menu.Portal>
        <Menu.Content align="end" sideOffset={4} className="header-menu">
          {children}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
