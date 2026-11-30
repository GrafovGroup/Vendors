"use client";
import { useState } from "react";
import styles from "./scorecards.module.css";

const service = [
  ["Acknowledgement", "Accusé de réception"], ["Technician response", "Intervention technique"],
  ["Repair and restoration", "Réparation et remise en service"], ["Temporary replacement", "Remplacement temporaire"],
  ["Permanent replacement", "Remplacement permanent"], ["Replenishment", "Réapprovisionnement"],
  ["Refund closure", "Règlement des remboursements"], ["Selection availability", "Disponibilité des sélections"],
  ["Equipment uptime", "Disponibilité des appareils"],
];
const pilotFields = [
  ["days", "Open days", "Jours d’ouverture"], ["transactions", "Completed transactions", "Transactions conclues"],
  ["sales", "Eligible vending sales (CAD)", "Ventes admissibles en distributrice ($ CA)"],
  ["waste", "Units discarded", "Unités jetées"], ["stock", "Units stocked", "Unités mises en stock"],
  ["available", "Stocked selection checks", "Vérifications avec produit disponible"], ["checks", "Planned selection checks", "Vérifications de sélection prévues"],
  ["up", "Available machine-hours", "Heures de disponibilité des appareils"], ["scheduled", "Scheduled machine-hours", "Heures prévues des appareils"],
  ["approved", "Approved payments", "Paiements approuvés"], ["attempts", "Payment attempts", "Tentatives de paiement"],
  ["exceptions", "Temperature exceptions", "Écarts de température"],
] as const;
const pilotResults = [
  ["transactions", "days", "daily", "Transactions per open day", "Transactions par jour d’ouverture"],
  ["sales", "days", "cad", "Eligible sales per open day", "Ventes admissibles par jour d’ouverture"],
  ["waste", "stock", "percent", "Waste", "Pertes"], ["available", "checks", "percent", "Selection availability", "Disponibilité des sélections"],
  ["up", "scheduled", "percent", "Equipment uptime", "Disponibilité des appareils"],
  ["approved", "attempts", "percent", "Payment approvals", "Taux d’approbation des paiements"],
  ["exceptions", "", "count", "Temperature exceptions", "Écarts de température"],
] as const;

export function ScorecardEditor({ french }: { french: boolean }) {
  const [values, setValues] = useState<Record<string, { value: string; valid: boolean }>>({});
  const t = (en: string, fr: string) => french ? fr : en;
  const windows = [t("Regular evenings", "Soirées régulières"), t("Tournament", "Tournoi")];
  function number(key: string) {
    const entry = values[key];
    if (!entry?.value) return NaN;
    return entry.valid ? Number(entry.value) : -1;
  }
  const format = (n: number, kind: string) => new Intl.NumberFormat(french ? "fr-CA" : "en-CA", {
    style: kind === "percent" ? "percent" : kind === "cad" ? "currency" : "decimal", currency: "CAD",
    maximumFractionDigits: kind === "cad" ? 2 : 1,
  }).format(n);
  function show(n: number, d: number, kind: string) {
    if (!Number.isFinite(n) || !Number.isFinite(d)) return "—";
    if (d === 0) return "—";
    if (n < 0 || d < 0 || (kind === "percent" && n > d)) return t("Check counts", "Vérifier les valeurs");
    return format(n / d, kind);
  }
  function input(key: string, label: string, fractional = false) {
    return <input type="number" min="0" step={fractional ? "any" : "1"} aria-label={label} value={values[key]?.value ?? ""}
      onChange={event => {
        const input = event.currentTarget;
        const entry = { value: input.value, valid: input.validity.valid };
        setValues(previous => ({ ...previous, [key]: entry }));
      }} />;
  }
  const serviceName = (i: number) => service[i][french ? 1 : 0];
  const clocks = t("Cases handled within the agreed time / cases due in the period", "Dossiers traités dans le délai convenu / dossiers arrivés à échéance");
  return <div className={`wrapper ${styles.scorecards}`}>
    <p className={styles.note}>{t("Enter one facility’s figures below. Entries stay in this browser tab until you leave or reload. Print your results or use the workbook to keep a record.", "Saisissez les données d’un établissement. Elles restent dans cet onglet jusqu’à ce que vous quittiez ou actualisiez la page. Imprimez les résultats ou utilisez le classeur pour les conserver.")} <button type="button" onClick={() => window.print()}>{t("Print scorecards", "Imprimer les fiches")}</button></p>
    <section aria-labelledby="service"><h2 id="service">{t("Monthly service levels", "Niveaux de service mensuels")}</h2>
      <p>{t("Agree on the target, start and stop times, service hours and escalation contact for each measure. Count every case due in the period, including open or overdue cases. Use the service log for times, the refill log for stock checks and the machine log for uptime.", "Convenez de la cible, du début et de la fin du délai, des heures de service et du contact responsable de chaque mesure. Comptez tous les dossiers arrivés à échéance pendant la période, y compris ceux encore ouverts ou en retard. Consultez les registres des interventions, du remplissage et du fonctionnement des appareils.")}</p>
      <div className={styles.serviceRows}>{service.map((_, i) => {
        const title = serviceName(i);
        const fraction = i === 7 ? t("Stocked selections / planned selection checks", "Sélections disponibles / vérifications prévues") : i === 8 ? t("Available machine-hours / scheduled machine-hours", "Heures de disponibilité / heures prévues des appareils") : clocks;
        const parts = fraction.split(" / ");
        return <fieldset key={title}><legend>{title}</legend><div className={styles.pair}>{parts.map((label, side) => <label key={side}>{label}{input(`sla-${i}-${side}`, title + " · " + label, i === 8)}</label>)}</div>
          <div className={styles.result}><span>{t("Result", "Résultat")}</span> <output>{show(number("sla-" + i + "-0"), number("sla-" + i + "-1"), "percent")}</output></div></fieldset>;
      })}</div>
    </section>
    <section id="pilot"><h2>{t("Pilot comparison", "Comparaison du projet pilote")}</h2>
      <p>{t("Compare the same equipment and menu over two defined periods. Before the first sale, agree on a minimum number of open days and transactions, acceptable waste, payment and uptime thresholds, and who reviews temperature exceptions. Record the dates, targets and decision in the workbook.", "Comparez les mêmes appareils et le même menu pendant deux périodes définies. Avant la première vente, convenez du nombre minimal de jours d’ouverture et de transactions, des seuils de pertes, d’approbation des paiements et de disponibilité ainsi que du responsable des écarts de température. Consignez les dates, les cibles et la décision dans le classeur.")}</p>
      <table><caption>{t("Observations by period", "Observations par période")}</caption>
        <thead><tr><th scope="col">{t("Observation", "Observation")}</th>{windows.map(w => <th scope="col" key={w}>{w}</th>)}</tr></thead>
        <tbody>{pilotFields.map(([key, en, fr]) => <tr key={key}><th scope="row">{t(en, fr)}</th>{windows.map((w, i) => <td key={w}>{input(`pilot-${i}-${key}`, w + " · " + t(en, fr), ["sales", "up", "scheduled"].includes(key))}</td>)}</tr>)}</tbody>
      </table>
      <table><caption>{t("Results by period", "Résultats par période")}</caption>
        <thead><tr><th scope="col">{t("Measure", "Mesure")}</th>{windows.map(w => <th scope="col" key={w}>{w}</th>)}</tr></thead>
        <tbody>{pilotResults.map(([a,b,kind,en,fr]) => <tr key={a}><th scope="row">{t(en,fr)}</th>{windows.map((w,i) => {
          const prefix = `pilot-${i}-`;
          return <td key={w}><output>{show(number(prefix + a), b ? number(prefix + b) : 1, kind)}</output></td>;
        })}</tr>)}</tbody>
      </table>
      <p>{t("A dash means the inputs are missing or the denominator is zero. Investigate any temperature exception. At the review date, record whether to continue, adjust or stop the pilot, with the reason and the person responsible.", "Un tiret indique une donnée manquante ou un dénominateur nul. Examinez chaque écart de température. À la date de révision, consignez la décision de poursuivre, de modifier ou de terminer le projet, sa justification et le nom de la personne responsable.")}</p>
    </section>
  </div>;
}
