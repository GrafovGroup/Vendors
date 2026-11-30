import { Brand } from "./brand";
import { MobileMenu } from "./mobile-menu";
import type { ReactNode } from "react";

export function localized(path: string, french: boolean) {
  if (!french) return path;
  return path + (path.includes("?") ? "&" : "?") + "lang=fr";
}

type FrameProps = {
  french: boolean;
  path: string;
  requestPath?: string;
  onLanguageChange?: () => void;
};

function SiteHeader({
  french,
  path,
  requestPath = "/request",
  onLanguageChange,
}: FrameProps) {
  const links = [
    ["/services", "Services", "Services"],
    ["/coverage", "Service areas", "Régions"],
    ["/industries", "Industries", "Secteurs"],
    ["/partner", "For operators", "Exploitants"],
  ];
  const navigation = links.map(([url, en, fr]) => (
    <a
      key={url}
      href={localized(url, french)}
      aria-current={path.split("?")[0] === url ? "page" : undefined}
    >
      {french ? fr : en}
    </a>
  ));
  const request = localized(requestPath, french);
  const cta = french ? "Demander un service" : "Request service";
  return (
    <>
      <a href="#main" className="skip-link">
        {french ? "Passer au contenu" : "Skip to content"}
      </a>
      <header className="site-header">
        <div className="wrapper navrow">
          <Brand href={localized("/", french)} />
          <nav
            className="navlinks"
            aria-label={french ? "Navigation principale" : "Main navigation"}
          >
            {navigation}
          </nav>
          <div className="nav-actions">
            <a
              className="language"
              href={localized(path, !french)}
              hrefLang={french ? "en" : "fr"}
              lang={french ? "en" : "fr"}
              aria-label={french ? "English" : "Français"}
              onClick={onLanguageChange && ((event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onLanguageChange();
              })}
            >
              {french ? "EN" : "FR"}
            </a>
            <a className="action action-red header-action" href={request}>
              {cta}
            </a>
            <MobileMenu
              label="Menu"
              navigationLabel={
                french ? "Navigation principale" : "Main navigation"
              }
            >
              {navigation}
              <a href={request}>{cta}</a>
            </MobileMenu>
          </div>
        </div>
      </header>
    </>
  );
}

function SiteFooter({ french }: { french: boolean }) {
  return (
    <footer className="site-footer">
      <div className="wrapper footer-row">
        <Brand href={localized("/", french)} />
        <span>
          {french
            ? "Services de vente automatisée"
            : "Commercial vending services"}
        </span>
        <a href={localized("/coverage", french)}>
          {french ? "Régions desservies" : "Service areas"}
        </a>
        <a href={localized("/request?intent=support", french)}>
          {french ? "Aide et remboursements" : "Support & refunds"}
        </a>
        <a href={localized("/partner", french)}>
          {french ? "Devenir partenaire" : "Become a partner"}
        </a>
        <a href={localized("/procurement", french)}>
          {french ? "Guide d’achat" : "Procurement guide"}
        </a>
        <a href={localized("/tenders", french)}>{french ? "Appels d’offres" : "Vending tenders"}</a>
        <a href={localized("/about", french)}>{french ? "À propos" : "About us"}</a>
        <a href={localized("/privacy", french)}>{french ? "Confidentialité" : "Privacy"}</a>
      </div>
    </footer>
  );
}

export function SiteFrame({ children, ...props }: FrameProps & { children: ReactNode }) {
  return <>
    <SiteHeader {...props} />
    {children}
    <SiteFooter french={props.french} />
  </>;
}
