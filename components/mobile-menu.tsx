"use client";

import { useRef, type ReactNode } from "react";

export function MobileMenu({
  label,
  navigationLabel,
  children,
}: {
  label: string;
  navigationLabel: string;
  children: ReactNode;
}) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={disclosure}
      className="mobile-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape" && disclosure.current?.open) {
          disclosure.current.open = false;
          disclosure.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label={label}>
        <span />
        <span />
        <span />
      </summary>
      <nav
        aria-label={navigationLabel}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a") && disclosure.current)
            disclosure.current.open = false;
        }}
      >
        {children}
      </nav>
    </details>
  );
}
