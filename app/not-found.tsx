import { headers } from "next/headers";
import { localized } from "@/components/site-chrome";

export default async function NotFound() {
  const french = (await headers()).get("x-vendors-locale") === "fr-CA";
  return (
    <main id="main" className="wrapper missing-page">
      <h1>{french ? "Page introuvable" : "Page not found"}</h1>
      <p>{french ? "Retrouvez votre localité ou explorez nos services de distributrices."
        : "Find your community or explore our vending services."}</p>
      <a className="action action-red" href={localized("/coverage", french)}>
        {french ? "Trouver ma localité" : "Find my community"}
      </a>
      <a className="textlink" href={localized("/services", french)}>{french ? "Voir les services" : "View services"}</a>
    </main>
  );
}
