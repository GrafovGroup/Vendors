"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const Selection = createContext<readonly [string, (service: string) => void] | null>(null);

export function CoverageSelection({ initialService, children }: { initialService: string; children: ReactNode }) {
  const selection = useState(initialService);
  return <Selection.Provider value={selection}>{children}</Selection.Provider>;
}

export function useCoverageSelection() {
  const selection = useContext(Selection);
  if (!selection) throw new Error("The community finder needs its coverage selection.");
  return selection;
}

export function LocationLink({ path, french, current, children }: {
  path: string; french: boolean; current?: boolean; children: ReactNode;
}) {
  const [service] = useCoverageSelection();
  const params = new URLSearchParams();
  if (service) params.set("service", service);
  if (french) params.set("lang", "fr");
  return <a href={path + (params.size ? "?" + params : "")} aria-current={current ? "page" : undefined}>{children}</a>;
}
