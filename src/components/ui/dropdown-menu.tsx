"use client";

import * as Menu from "@radix-ui/react-dropdown-menu";
import type { ComponentProps, ReactElement, ReactNode } from "react";

export { Item as DropdownMenuItem } from "@radix-ui/react-dropdown-menu";

export function DropdownMenu({
  trigger,
  children,
  modal,
  onCloseAutoFocus,
}: {
  trigger: ReactElement;
  children: ReactNode;
  modal?: ComponentProps<typeof Menu.Root>["modal"];
  onCloseAutoFocus?: ComponentProps<typeof Menu.Content>["onCloseAutoFocus"];
}) {
  return (
    <Menu.Root modal={modal}>
      <Menu.Trigger asChild>{trigger}</Menu.Trigger>
      <Menu.Portal>
        <Menu.Content
          align="end"
          sideOffset={4}
          className="header-menu"
          onCloseAutoFocus={onCloseAutoFocus}
        >
          {children}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
