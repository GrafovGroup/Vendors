import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {
  Coffee,
  PanelsTopLeft,
  PackageOpen,
  Wrench,
  MapPin,
} from "lucide-react";

type Search = { searchParams: Promise<{ lang?: string }> };

const en = {
  process: "How it works",
  request: "Request service",
  headline: (
    <>
      Vending services
      <br />
      for Canadian
      <br />
      workplaces.
    </>
  ),
  intro:
    "From snack machines to fresh meals and coffee, tell us what your team needs. We’ll check the options for your site and put a service plan together.",
  explore: "Explore services",
  heroAlt:
    "A technician replenishes a snack machine in a workplace break room.",
  band: [
    "Machine installation",
    "Stocking & replenishment",
    "Service & maintenance",
  ],
  offering: "Our services",
  offeringTitle: "Explore workplace services.",
  offeringIntro:
    "Choose a setup that fits your space, your team and the way they take a break.",
  cards: [
    [
      "Snack & drink vending",
      "Stock your break room with snacks and cold drinks in a compact, self-serve machine.",
      "Explore vending",
      "Close-up of snack packets behind vending machine glass",
    ],
    [
      "Micro-markets",
      "Give teams more choice with open shelves, refrigerated meals and self-checkout.",
      "Explore micro-markets",
      "Open shelving and a self-checkout at a workplace micro-market",
    ],
    [
      "Office coffee",
      "Bring bean-to-cup coffee and hot drinks to your kitchen, staff room or lobby.",
      "Explore coffee",
      "An espresso machine in a bright workplace kitchen",
    ],
  ],
  howTitle: "From request to first refill.",
  howIntro:
    "Start with Vendors.ca for one building or several sites. We confirm what’s available at each address.",
  steps: [
    [
      "Tell us about your location",
      "Share your postal code, site type, headcount and the service you have in mind.",
    ],
    [
      "Review your service plan",
      "We check coverage and discuss equipment, product selection, pricing and who will look after your site.",
    ],
    [
      "Arrange installation and service",
      "Once you approve the terms, the assigned team coordinates setup, restocking and ongoing support.",
    ],
  ],
  coverage: "Across Canada",
  coverageTitle: "Let’s talk about your location.",
  coverageText:
    "We welcome requests from every province and territory. Depending on your location, Vendors.ca may handle the work directly or refer your request to an independent regional operator. We confirm availability before you commit.",
  partnerTitle: "Operate a vending route?",
  partnerText:
    "Tell us where you work and which services you provide. We consider local operators for customer referrals in their service areas.",
  partnerCta: "Become a service partner",
};
const fr: typeof en = {
  process: "Fonctionnement",
  request: "Demander un service",
  headline: (
    <>
      Des distributrices
      <br />
      pour les équipes
      <br />
      du Canada.
    </>
  ),
  intro:
    "Des collations aux repas frais et au café, dites-nous ce dont votre équipe a besoin. Nous vérifierons les options et préparerons une offre pour votre établissement.",
  explore: "Voir les services",
  heroAlt:
    "Une technicienne remplit une distributrice de collations dans une salle de pause.",
  band: ["Installation", "Remplissage", "Entretien et réparation"],
  offering: "Nos services",
  offeringTitle: "Des services pour votre équipe.",
  offeringIntro:
    "Choisissez une formule qui convient à votre espace, à votre équipe et à ses pauses.",
  cards: [
    [
      "Collations et boissons",
      "Offrez des collations et des boissons froides dans une distributrice compacte en libre-service.",
      "Voir les distributrices",
      "Collations derrière la vitre d’une distributrice",
    ],
    [
      "Micromarchés",
      "Ajoutez des étagères en libre-service, des repas réfrigérés et une caisse autonome.",
      "Voir les micromarchés",
      "Étagères et caisse libre-service dans un micromarché",
    ],
    [
      "Café au bureau",
      "Proposez du café en grains fraîchement moulu et des boissons chaudes dans votre cuisine ou votre hall.",
      "Voir le service de café",
      "Machine à espresso dans une cuisine lumineuse",
    ],
  ],
  howTitle: "De la demande à la première visite.",
  howIntro:
    "Faites une seule demande pour un ou plusieurs établissements. Nous vérifions les options à chaque adresse.",
  steps: [
    [
      "Décrivez votre établissement",
      "Indiquez votre code postal, le type de site, le nombre de personnes sur place et le service recherché.",
    ],
    [
      "Examinez l’offre de service",
      "Nous vérifions la couverture et discutons de l’équipement, des produits, des prix et du prestataire qui desservira votre site.",
    ],
    [
      "Planifiez l’installation et le suivi",
      "Une fois les modalités acceptées, l’équipe désignée coordonne l’installation, le réapprovisionnement et l’entretien.",
    ],
  ],
  coverage: "Partout au Canada",
  coverageTitle: "Parlez-nous de votre établissement.",
  coverageText:
    "Nous accueillons les demandes de toutes les provinces et de tous les territoires. Selon votre emplacement, Vendors.ca peut assurer le service directement ou transmettre votre demande à un exploitant régional indépendant. Nous confirmons la disponibilité avant tout engagement.",
  partnerTitle: "Vous exploitez un réseau de distributrices?",
  partnerText:
    "Indiquez-nous les régions que vous desservez et les services que vous offrez. Nous étudions les candidatures pour des demandes dans votre secteur.",
  partnerCta: "Devenir partenaire",
};
const services = [
  ["vending", "snacks.jpg"],
  ["markets", "market.jpg"],
  ["coffee", "coffee.jpg"],
];
const icons = [PanelsTopLeft, PackageOpen, Wrench];

export async function generateMetadata({
  searchParams,
}: Search): Promise<Metadata> {
  const french = (await searchParams).lang === "fr";
  return pageMetadata(
    "/",
    french,
    french
      ? "Services de vente automatisée au Canada"
      : "Commercial vending services across Canada",
    french ? fr.intro : en.intro,
  );
}

export default async function Home({ searchParams }: Search) {
  const french = (await searchParams).lang === "fr";
  const t = french ? fr : en;
  const lang = french ? "fr" : "en";
  const suffix = french ? "?lang=fr" : "";
  const request = "/request" + suffix;
  const partner = "/partner" + suffix;
  return (
    <div lang={lang} className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://vendors.ca/#organization",
        name: "Vendors.ca",
        url: "https://vendors.ca/",
        logo: "https://vendors.ca/brand/emblem-512.png",
        areaServed: { "@type": "Country", name: "Canada" },
      }) }} />
      <SiteHeader french={french} path="/" />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-photo"
            src="/images/vending-route.jpg"
            alt={t.heroAlt}
            width="1672"
            height="941"
            fetchPriority="high"
          />
          <div className="hero-frame">
            <div className="hero-title-row">
              <h1 id="hero-title">{t.headline}</h1>
            </div>
            <div className="hero-lower">
              <div className="hero-offer">
                <p className="hero-intro">{t.intro}</p>
                <div className="hero-actions">
                  <a className="action action-light" href={request}>
                    {t.request}
                  </a>
                  <a
                    className="action action-outline"
                    href={"/services" + suffix}
                  >
                    {t.explore}
                  </a>
                </div>
              </div>
              <a className="community-preview" href={"/coverage" + suffix}>
                <img
                  src="/images/vending-hero.jpg"
                  alt=""
                  width="1536"
                  height="1024"
                />
                <div>
                  <span className="community-kicker">
                    {french ? "Régions desservies" : "Service areas"}
                  </span>
                  <span className="community-title">
                    {french ? "Trouver ma localité" : "Find my community"}
                  </span>
                </div>
                <MapPin size={22} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
            <div className="band-inner">
              {t.band.map((label, i) => {
                const Icon = icons[i];
                return (
                  <div className="band-item" key={label}>
                    <Icon aria-hidden="true" size={23} strokeWidth={1.5} />
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <section id="services" className="wrapper services-section">
          <div className="section-intro">
            <div>
              <p className="eyebrow">{t.offering}</p>
              <h2>{t.offeringTitle}</h2>
            </div>
            <p className="intro-note">{t.offeringIntro}</p>
          </div>
          <div className="service-cards">
            {t.cards.map(([title, desc, link, alt], i) => (
              <article key={services[i][0]}>
                <a
                  className="card-link"
                  href={"/services/" + services[i][0] + suffix}
                >
                  <div className="card-photo">
                    <img
                      src={"/images/" + services[i][1]}
                      alt={alt}
                      width="800"
                      height="600"
                      loading="lazy"
                    />
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <span className="textlink">{link}</span>
                </a>
              </article>
            ))}
          </div>
          <a
            className="action action-ink catalogue-action"
            href={"/services" + suffix}
          >
            {french ? "Voir tous les services" : "View all vending services"}
          </a>
        </section>
        <section id="process" className="process-section">
          <div className="wrapper process-inner">
            <div>
              <p className="eyebrow">{t.process}</p>
              <h2>{t.howTitle}</h2>
              <p className="section-desc">{t.howIntro}</p>
            </div>
            <ol className="steps">
              {t.steps.map(([title, body]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="wrapper coverage-section">
          <div className="coverage-info">
            <p className="eyebrow">
              <MapPin size={16} aria-hidden="true" />
              {t.coverage}
            </p>
            <h2>{t.coverageTitle}</h2>
            <p className="section-desc">{t.coverageText}</p>
            <a href={"/coverage" + suffix} className="action action-red">
              {french ? "Trouver ma localité" : "Find my community"}
            </a>
          </div>
          <aside className="partner-panel">
            <Coffee size={30} strokeWidth={1.5} aria-hidden="true" />
            <h3>{t.partnerTitle}</h3>
            <p>{t.partnerText}</p>
            <a className="textlink" href={partner}>
              {t.partnerCta}
            </a>
          </aside>
        </section>
      </main>
      <SiteFooter french={french} />
    </div>
  );
}
