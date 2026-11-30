"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { SiteFrame } from "@/components/site-chrome";

const IntakeLanguage = createContext(false);
export const useIntakeFrench = () => useContext(IntakeLanguage);

export function IntakeFrame({ children, initialFrench, path }: {
  children: ReactNode; initialFrench: boolean; path: string;
}) {
  const [french, setFrench] = useState(initialFrench);

  function switchLanguage() {
    const nextFrench = !french;
    const url = new URL(window.location.href);
    if (nextFrench) url.searchParams.set("lang", "fr");
    else url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);
    const locale = nextFrench ? "fr-CA" : "en-CA";
    document.documentElement.lang = locale;
    const alternate = document.querySelector<HTMLLinkElement>('link[hreflang="' + locale + '"]');
    if (alternate) document.querySelector('link[rel="canonical"]')?.setAttribute("href", alternate.href);
    const partner = url.pathname.replace(/\/$/, "") === "/partner";
    const title = partner
      ? (nextFrench ? "Devenir partenaire" : "Become a partner")
      : (nextFrench ? "Demander un service" : "Request service");
    document.title = title + " | Vendors.ca";
    setFrench(nextFrench);
  }

  return <IntakeLanguage.Provider value={french}>
    <SiteFrame french={french} path={path} onLanguageChange={switchLanguage}>{children}</SiteFrame>
  </IntakeLanguage.Provider>;
}
