"use client";

import { VendingPhoto } from "@/components/vending-photo";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useIntakeFrench } from "./intake-frame";
import { submitIntake } from "./submit-intake";
import {
  headcounts,
  provinces,
  services,
  siteTypes,
  intents,
  issueTypes,
  hasChoice,
  type Choice,
} from "./options";
import { questions } from "./journeys";
import { equipmentCounts, facilityChannels, facilityNotes, startDateLabel } from "./facilities";
import type { IntakeKind } from "./page-content";
import styles from "./intake.module.css";

type Props = {
  kind: IntakeKind;
  initial: {
    city: string;
    province: string;
    postalCode: string;
    placeId: string;
    service: string;
    intent: string;
  };
};

function Field({
  title,
  children,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <label className={wide ? styles.wideField : styles.field}>
      <span>{title}</span>
      {children}
    </label>
  );
}
function Select({
  name,
  choices,
  french,
  initial = "",
  onChange,
}: {
  name: string;
  choices: readonly Choice[];
  french: boolean;
  initial?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <select
      name={name}
      defaultValue={hasChoice(choices, initial) ? initial : ""}
      required
      onChange={(e) => onChange?.(e.target.value)}
    >
      <option value="" disabled>
        {french ? "Sélectionner…" : "Select…"}
      </option>
      {choices.map(([value, en, fr]) => (
        <option key={value} value={value}>
          {french ? fr : en}
        </option>
      ))}
    </select>
  );
}

function PostalField({ initial, french }: { initial: string; french: boolean }) {
  return (
    <Field
      title={french ? "Code postal (facultatif)" : "Postal code (optional)"}
    >
      <input
        name="postalCode"
        autoComplete="postal-code"
        defaultValue={initial}
        autoCapitalize="characters"
        maxLength={7}
        placeholder="A1A 1A1"
        pattern="[ABCEGHJ-NPRSTVXYabceghj-nprstvxy][0-9][ABCEGHJ-NPRSTVWXYZabceghj-nprstvwxyz] ?[0-9][ABCEGHJ-NPRSTVWXYZabceghj-nprstvwxyz][0-9]"
      />
    </Field>
  );
}

export function IntakeForm({ kind, initial }: Props) {
  const partner = kind === "partner";
  const french = useIntakeFrench();
  const [intent, setIntent] = useState(
    partner
      ? "partner"
      : hasChoice(intents, initial.intent)
        ? initial.intent
        : "managed",
  );
  const [service, setService] = useState(
    hasChoice(services, initial.service) ? initial.service : "",
  );
  const [contact, setContact] = useState("email");
  const formRef = useRef<HTMLFormElement>(null);
  const [sites, setSites] = useState([1]);
  const [facilityIds, setFacilityIds] = useState<number[]>([]);
  const siteCounter = useRef(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [shared, setShared] = useState(false);
  const inFlight = useRef(false);
  const attempt = useRef({ contents: "", id: "" });
  const successHeading = useRef<HTMLHeadingElement>(null);
  const t = (en: string, fr: string) => (french ? fr : en);
  const home = french ? "/?lang=fr" : "/";
  const support = intent === "support";
  const photo = partner ? "partner" : intent === "repair" ? "repair" : support ? "support" : "request";
  const photoAlts = {
    partner: t("A vending operator scans a carton beside a cart of drinks and snacks.", "Une exploitante scanne une boîte près d’un chariot de boissons et de collations."),
    repair: t("A technician inspects the dispensing coils inside an open vending machine.", "Un technicien inspecte les spirales de distribution dans une distributrice ouverte."),
    support: t("A customer looks inside the pickup compartment of a snack machine.", "Une cliente regarde dans le compartiment de récupération d’une distributrice de collations."),
    request: t("A facility coordinator measures the wall space beside a vending machine.", "Une responsable mesure l’espace disponible le long du mur à côté d’une distributrice."),
  };
  const managed = ["managed", "switch", "multi-site"].includes(intent);
  const multi = intent === "multi-site";
  const procurement = intent === "procurement";
  const extraSites = procurement ? facilityIds : sites;
  const setExtraSites = procurement ? setFacilityIds : setSites;
  const displayIds = procurement ? ["", ...facilityIds.map(String)] : sites.map(String);
  const prompts = questions(intent, service);

  useEffect(() => {
    // Preserve selections made on the server-rendered form before hydration.
    if (!formRef.current) return;
    const fields = new FormData(formRef.current);
    const initialIntent = String(fields.get("intent") ?? "");
    const initialService = String(fields.get("service") ?? "");
    if (hasChoice(intents, initialIntent)) setIntent(initialIntent);
    if (hasChoice(services, initialService)) setService(initialService);
    if (fields.get("contact") === "phone") setContact("phone");
  }, []);
  useEffect(() => {
    if (reference) successHeading.current?.focus();
  }, [reference]);
  function saveCopy() {
    if (!formRef.current) return;
    const lines = [t("Vendors.ca enquiry draft", "Brouillon de demande Vendors.ca"), ""];
    let previousGroup = "";
    for (const control of Array.from(formRef.current.elements)) {
      if (!(control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement)) continue;
      if (!control.name || control.name === "website" || !control.value) continue;
      if (control instanceof HTMLInputElement && ["checkbox", "radio"].includes(control.type) && !control.checked) continue;
      const group = control.closest('[role="group"]')?.querySelector("h3")?.textContent
        || control.closest("fieldset")?.querySelector("legend")?.textContent || "";
      if (group && group !== previousGroup) lines.push("", group);
      previousGroup = group;
      const label = control.labels?.[0]?.querySelector("span")?.textContent || control.name;
      const answer = control instanceof HTMLSelectElement ? control.selectedOptions[0]?.text : control.value;
      lines.push(label + " — " + answer);
    }
    const file = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = file;
    link.download = french ? "vendors-ca-brouillon.txt" : "vendors-ca-enquiry-draft.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(file), 1000);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    const city = value("city"),
      province = value("province");
    const placeId =
      city === initial.city && province === initial.province
        ? initial.placeId
        : "";
    const answers = Object.fromEntries(
      prompts.map((q) => [q.key, value(q.key)]).filter(([, v]) => v),
    );
    if (support) answers.issue = value("issue");
    const allSites = multi || procurement
      ? ["", ...extraSites.map(String)].map((id) => ({
          city: value("city" + id),
          province: value("province" + id),
          site: value("site" + id),
          service: value("service" + id),
          shifts: value("shifts" + id),
          ...(procurement && { facility: {
            channel: value("channel" + id),
            ...Object.fromEntries(equipmentCounts.flatMap(([key]) => value(key + id) ? [[key, Number(value(key + id))]] : [])),
            ...Object.fromEntries(facilityNotes.flatMap(([key]) => value(key + id) ? [[key, value(key + id)]] : [])),
            startDate: value("startDate" + id),
          } }),
        }))
      : [];
    const payload = {
      kind,
      language: french ? "fr" : "en",
      intent,
      preferredContact: contact,
      shareWithPartner: !partner && form.get("sharing") === "on",
      name: value("name"),
      email: value("email"),
      phone: value("phone"),
      company: value("company"),
      city,
      province,
      postalCode: value("postalCode").toUpperCase(),
      placeId,
      service:
        value("service") || (intent === "repair" || support ? service : ""),
      siteType: value("siteType"),
      headcount: value("headcount"),
      details: value("details"),
      answers,
      sites: allSites,
      ...(procurement && { facilityVersion: 1 }),
      consent: form.get("consent") === "on",
    };
    const contents = JSON.stringify(payload);
    setSubmitting(true);
    setError("");
    inFlight.current = true;
    try {
      if (attempt.current.contents !== contents)
        attempt.current = { contents, id: crypto.randomUUID() };
      const response = await submitIntake({ ...payload, requestId: attempt.current.id }, value("website"));
      const result = (await response.json()) as {
        reference?: string;
        error?: string;
      };
      if (!response.ok || typeof result?.reference !== "string") {
        setError(result?.error || "unavailable");
        return;
      }
      setShared(payload.shareWithPartner);
      setReference(result.reference);
    } catch {
      setError("unavailable");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.shell} lang={french ? "fr" : "en"}>
      {reference ? (
        <main id="main" tabIndex={-1} className={styles.success}>
          <span className={styles.successMark} aria-hidden="true">
            ✓
          </span>
          <h1 ref={successHeading} tabIndex={-1}>
            {partner
              ? t("Application received.", "Candidature reçue.")
              : t("Request received.", "Demande reçue.")}
          </h1>
          <p>
            {partner
              ? t(
                  "We’ll review your routes and capabilities and contact you about relevant opportunities.",
                  "Nous examinerons vos tournées et vos services et communiquerons avec vous au sujet des possibilités de partenariat.",
                )
              : support
                ? t(
                    "Vendors.ca will review your report and follow up through your preferred contact method.",
                    "Vendors.ca examinera votre signalement et vous répondra selon le mode de communication choisi.",
                  )
                : t(
                    "We’ll review the work needed and check availability for each location before discussing a quote.",
                    "Nous examinerons les travaux demandés et vérifierons les possibilités à chaque adresse avant de discuter d’un devis.",
                  )}
          </p>
          {!partner && !shared && (
            <p>
              {t(
                "You chose to hear directly from Vendors.ca. We’ll keep your inquiry with our team and explain what we can do for you.",
                "Vous avez choisi de communiquer directement avec Vendors.ca. Votre demande restera au sein de notre équipe et nous vous expliquerons ce que nous pouvons vous proposer.",
              )}
            </p>
          )}
          <p className={styles.receipt}>
            {t("Your reference", "Votre numéro de référence")}{" "}
            <strong>{reference}</strong>
          </p>
          <a href={home} className={styles.submit}>
            {t("Back to Vendors.ca", "Retour à Vendors.ca")}
          </a>
        </main>
      ) : (
        <main id="main" tabIndex={-1} className={styles.main}>
          <div className={styles.sidebar}>
            <div className={styles.intro}>
              <h1>
                {partner
                  ? t("Become a service partner.", "Devenez partenaire.")
                  : support
                    ? t("Get machine support.", "Obtenez de l’aide.")
                    : procurement ? t("Plan a vending procurement.", "Planifiez votre projet de distributrices.")
                    : t("Request service.", "Demandez un service.")}
              </h1>
              <p>
                {partner
                  ? t(
                      "Tell us which communities you serve, the work you handle and the routes you have capacity for.",
                      "Indiquez les communautés desservies, les travaux que vous réalisez et les tournées pour lesquelles vous avez de la capacité.",
                    )
                  : support
                    ? t(
                        "Report a failed vend, payment issue or stockout. The location and machine identifier help us find the right support contact.",
                        "Signalez une vente manquée, un problème de paiement ou une rupture de stock. L’emplacement et le numéro de l’appareil nous aident à identifier le bon interlocuteur.",
                      )
                    : procurement ? t("List the buildings in your project, the equipment each one needs and any product agreements already in place. You can include up to 20 facilities.", "Indiquez les bâtiments visés, l’équipement nécessaire à chacun et les ententes sur les produits déjà en vigueur. Vous pouvez décrire jusqu’à 20 établissements.")
                    : t(
                        "Tell us about your location and what you need. We’ll check the options for your address.",
                        "Parlez-nous de votre établissement et de vos besoins. Nous vérifierons les possibilités à votre adresse.",
                      )}
              </p>
              <section className={styles.next}>
                <h2>
                  {partner
                    ? t(
                        "How referrals work",
                        "Fonctionnement des recommandations",
                      )
                    : t("What happens next", "La suite")}
                </h2>
                <p>
                  {partner
                    ? t(
                        "We review your service area and equipment. You can discuss the job, responsibilities and any referral terms before accepting work.",
                        "Nous examinons votre territoire et votre équipement. Vous pourrez discuter du mandat, des responsabilités et des conditions avant d’accepter le travail.",
                      )
                    : support
                      ? t(
                          "Keep your request reference. If a support number appears on the machine, you can also contact the operator listed there.",
                          "Conservez le numéro de votre demande. Si un numéro d’assistance figure sur l’appareil, vous pouvez aussi joindre l’exploitant indiqué.",
                        )
                      : t(
                          "We’ll follow up in your chosen language. We confirm who can perform the work and who will handle support before you commit.",
                          "Nous vous répondrons dans la langue choisie. Nous confirmerons qui peut réaliser les travaux et assurer le soutien avant tout engagement.",
                        )}
                </p>
                {procurement && (
                  <p className={styles.privacyLink}><a href={french ? "/downloads/vending-buyer-fr.xlsx" : "/downloads/vending-buyer-en.xlsx"} download>
                    {t("Download the buyer planning workbook (Excel)", "Télécharger le cahier de planification des achats (Excel)")}
                  </a></p>
                )}
              </section>
            </div>
            <VendingPhoto
              path={"pages/" + photo}
              alt={photoAlts[photo]}
              className={styles.intakePhoto}
              sizes="(max-width: 840px) clamp(100px, 26vw, 180px), (max-width: 1440px) 34vw, 465px"
            />
          </div>
          <form
            ref={formRef}
            className={styles.form}
            method="post"
            action="/api/requests"
            onSubmit={submit}
          >
            <div className={styles.formGuard} aria-hidden="true" inert>
              <label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label>
            </div>
            <noscript>
              <p className={styles.error}>
                {t(
                  "Enable JavaScript to send this form.",
                  "Activez JavaScript pour envoyer ce formulaire.",
                )}
              </p>
            </noscript>
            <fieldset>
              <legend>
                {partner
                  ? t("Your operation", "Vos activités")
                  : t("Your request", "Votre demande")}
              </legend>
              <div className={styles.grid}>
                {!partner && (
                  <Field
                    wide
                    title={t("What do you need?", "Que souhaitez-vous faire?")}
                  >
                    <Select
                      name="intent"
                      french={french}
                      choices={intents}
                      initial={intent}
                      onChange={setIntent}
                    />
                  </Field>
                )}
                {!support && (
                  <Field
                    wide
                    title={t(
                      "Company or organization",
                      "Entreprise ou organisme",
                    )}
                  >
                    <input
                      name="company"
                      autoComplete="organization"
                      required
                      maxLength={180}
                    />
                  </Field>
                )}
                {!procurement && (
                  <>
                    <Field
                      title={
                        multi
                          ? t(
                              "First site’s community",
                              "Communauté du premier site",
                            )
                          : t(
                              "City, community or nearest town",
                              "Ville, communauté ou localité la plus proche",
                            )
                      }
                    >
                      <input
                        autoComplete="address-level2"
                        name="city"
                        defaultValue={initial.city}
                        required
                        maxLength={160}
                      />
                    </Field>
                    <Field
                      title={t("Province or territory", "Province ou territoire")}
                    >
                      <Select
                        name="province"
                        choices={provinces}
                        french={french}
                        initial={initial.province}
                      />
                    </Field>
                    <PostalField initial={initial.postalCode} french={french} />
                  </>
                )}
                {managed && (
                  <Field title={t("Property type", "Type d’établissement")}>
                    <Select
                      name="siteType"
                      choices={siteTypes}
                      french={french}
                    />
                  </Field>
                )}
                {!partner && !support && !procurement && intent !== "repair" && (
                  <Field
                    wide={!managed}
                    title={t("Service of interest", "Service recherché")}
                  >
                    <Select
                      name="service"
                      choices={services}
                      french={french}
                      initial={service}
                      onChange={setService}
                    />
                  </Field>
                )}
                {managed && (
                  <Field
                    title={t(
                      "People on site per day",
                      "Personnes sur place par jour",
                    )}
                  >
                    <Select
                      name="headcount"
                      choices={headcounts}
                      french={french}
                    />
                  </Field>
                )}
                {multi && (
                  <>
                    <Field
                      wide
                      title={t(
                        "First site address or description",
                        "Adresse ou description du premier site",
                      )}
                    >
                      <input name="site" required maxLength={180} />
                    </Field>
                    <Field
                      wide
                      title={t(
                        "People per shift at this site (optional)",
                        "Effectif par quart à ce site (facultatif)",
                      )}
                    >
                      <input name="shifts" maxLength={180} />
                    </Field>
                  </>
                )}
              </div>
            </fieldset>
            {(multi || procurement) && (
              <fieldset key={procurement ? "facilities" : "additional-sites"}>
                <legend>{procurement ? t("Facility schedule", "Liste des établissements") : t("Additional sites", "Autres sites")}</legend>
                {displayIds.map((id, i) => (
                  <div className={styles.siteGroup} key={id} role="group" aria-labelledby={"facility-heading-" + id}>
                    <div className={styles.siteHeader}>
                      <h3 id={"facility-heading-" + id}>
                        {procurement ? t("Facility", "Établissement") : t("Site", "Site")} {i + (procurement ? 1 : 2)}
                      </h3>
                      {id !== "" && (procurement || sites.length > 1) && (
                        <button
                          className={styles.textButton}
                          aria-label={t("Remove", "Retirer") + " " + (procurement ? t("facility", "l’établissement") : t("site", "le site")) + " " + (i + (procurement ? 1 : 2))}
                          type="button"
                          onClick={() =>
                            setExtraSites(extraSites.filter((v) => String(v) !== id))
                          }
                        >
                          {t("Remove", "Retirer")}
                        </button>
                      )}
                    </div>
                    <div className={styles.grid}>
                      {procurement && (
                        <Field wide title={t("Building name or address", "Nom ou adresse du bâtiment")}>
                          <input name={"site" + id} required maxLength={180} />
                        </Field>
                      )}
                      <Field
                        title={t(
                          "City or nearest community",
                          "Ville ou communauté la plus proche",
                        )}
                      >
                        <input name={"city" + id} required maxLength={160} defaultValue={id === "" ? initial.city : ""} />
                      </Field>
                      <Field
                        title={t(
                          "Province or territory",
                          "Province ou territoire",
                        )}
                      >
                        <Select
                          name={"province" + id}
                          choices={provinces}
                          french={french}
                          initial={id === "" ? initial.province : ""}
                        />
                      </Field>
                      {id === "" && <PostalField initial={initial.postalCode} french={french} />}
                      {!procurement && <Field
                        wide
                        title={t(
                          "Site address or description",
                          "Adresse ou description du site",
                        )}
                      >
                        <input name={"site" + id} required maxLength={180} />
                      </Field>}
                      <Field
                        title={t("Service at this site", "Service à ce site")}
                      >
                        <Select
                          name={"service" + id}
                          choices={services}
                          french={french}
                          initial={service}
                          onChange={id === "" ? setService : undefined}
                        />
                      </Field>
                      {procurement ? (
                        <Field title={t("Service channel", "Mode de service")}>
                          <Select name={"channel" + id} choices={facilityChannels} french={french} />
                        </Field>
                      ) : <Field
                        title={t(
                          "People per shift (optional)",
                          "Effectif par quart (facultatif)",
                        )}
                      >
                        <input name={"shifts" + id} maxLength={180} />
                      </Field>}
                    </div>
                    {procurement && (
                      <details className={styles.facilityDetails}>
                        <summary>{t("Equipment quantities, hours, restrictions and start date", "Quantités d’équipement, horaires, restrictions et date de début")}</summary>
                        <p>{t("Enter estimates where available. Leave a quantity blank if it is unknown, or enter 0 if none are needed.", "Indiquez les quantités estimées. Laissez une case vide si la quantité est inconnue ou inscrivez 0 si aucun appareil n’est requis.")}</p>
                        <div className={styles.grid}>
                          {equipmentCounts.map(([key, en, fr]) => (
                            <Field key={key} title={t(en, fr)}><input type="number" min="0" max="9999" step="1" name={key + id} /></Field>
                          ))}
                          <Field title={t(...startDateLabel)}><input name={"startDate" + id} type="date" max="9999-12-31" /></Field>
                          {facilityNotes.map(([key, en, fr, max]) => (
                            <Field key={key} wide title={t(en, fr)}><input name={key + id} maxLength={max} /></Field>
                          ))}
                        </div>
                      </details>
                    )}
                  </div>
                ))}
                {extraSites.length < 19 && (
                  <button
                    type="button"
                    className={styles.secondary}
                    onClick={() => {
                      const id = ++siteCounter.current;
                      setExtraSites([...extraSites, id]);
                    }}
                  >
                    {procurement ? t("Add another facility", "Ajouter un établissement") : t("Add another site", "Ajouter un site")}
                  </button>
                )}
              </fieldset>
            )}
            <fieldset>
              <legend>
                {partner
                  ? t("Coverage and capabilities", "Territoire et capacités")
                  : support
                    ? t("What happened", "Votre signalement")
                    : t("Project details", "Détails du projet")}
              </legend>
              <div className={styles.grid}>
                {support && (
                  <>
                    <p className={styles.warning}>
                      {t(
                        "Leave out card numbers, security codes, PINs and banking details.",
                        "N’inscrivez aucun numéro de carte, code de sécurité, NIP ou renseignement bancaire.",
                      )}
                    </p>
                    <Field wide title={t("Type of issue", "Type de problème")}>
                      <Select
                        name="issue"
                        choices={issueTypes}
                        french={french}
                      />
                    </Field>
                  </>
                )}
                {prompts.map((q) => (
                  <Field
                    key={q.key}
                    wide
                    title={
                      (french ? q.fr : q.en) +
                      (q.required ? "" : t(" (optional)", " (facultatif)"))
                    }
                  >
                    {q.type ? (
                      <input
                        name={q.key}
                        type={q.type}
                        maxLength={300}
                        required={q.required}
                        placeholder={q.hint?.[french ? 1 : 0]}
                      />
                    ) : (
                      <textarea
                        name={q.key}
                        rows={2}
                        maxLength={900}
                        required={q.required}
                        placeholder={q.hint?.[french ? 1 : 0]}
                      />
                    )}
                  </Field>
                ))}
                {!partner && !support && !multi && (
                  <Field
                    wide
                    title={t(
                      "Site address or remote access description (optional)",
                      "Adresse ou description de l’accès au site éloigné (facultatif)",
                    )}
                  >
                    <input name="details" maxLength={500} />
                  </Field>
                )}
              </div>
            </fieldset>
            <fieldset>
              <legend>{t("Your contact details", "Vos coordonnées")}</legend>
              <div className={styles.grid}>
                <Field wide title={t("Full name", "Nom complet")}>
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={150}
                  />
                </Field>
                <Field
                  wide
                  title={t(
                    "How should we reply?",
                    "Comment pouvons-nous vous répondre?",
                  )}
                >
                  <select
                    name="contact"
                    defaultValue="email"
                    onChange={(e) => setContact(e.target.value)}
                  >
                    <option value="email">{t("Email", "Courriel")}</option>
                    <option value="phone">{t("Phone", "Téléphone")}</option>
                  </select>
                </Field>
                {contact === "email" ? (
                  <Field wide title={t("Email address", "Adresse courriel")}>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      maxLength={254}
                      pattern={String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`}
                      required
                    />
                  </Field>
                ) : (
                  <Field wide title={t("Phone number", "Numéro de téléphone")}>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={50}
                      required
                    />
                  </Field>
                )}
              </div>
            </fieldset>
            <div className={styles.send}>
              <label className={styles.consent}>
                <input type="checkbox" name="consent" required />
                <span>
                  {partner
                    ? t(
                        "Vendors.ca may contact me about this application and potential partnerships.",
                        "J’accepte que Vendors.ca communique avec moi au sujet de ma candidature et de partenariats éventuels.",
                      )
                    : t(
                        "Vendors.ca may use my contact and site details to respond to this request.",
                        "J’accepte que Vendors.ca utilise mes coordonnées et les renseignements sur le site pour répondre à cette demande.",
                      )}
                </span>
              </label>
              {!partner && (
                <label className={styles.consent}>
                  <input type="checkbox" name="sharing" />
                  <span>
                    {t(
                      "Optional: Vendors.ca may share my contact details, site information and request with a selected independent service provider to quote or handle this work. Vendors.ca may receive a referral fee. Leave this unchecked for a direct response from Vendors.ca only.",
                      "Facultatif : Vendors.ca peut transmettre mes coordonnées, les renseignements sur le site et ma demande à un fournisseur indépendant sélectionné pour proposer un devis ou effectuer les travaux. Vendors.ca pourrait recevoir une commission de recommandation. Laissez cette case vide pour recevoir uniquement une réponse directe de Vendors.ca.",
                    )}
                  </span>
                </label>
              )}
              <p className={styles.privacyLink}>
                <a href={french ? "/privacy?lang=fr" : "/privacy"} target="_blank" rel="noopener">
                  {t("How Vendors.ca handles your information (opens in a new tab)", "Comment Vendors.ca traite vos renseignements (nouvel onglet)")}
                </a>
              </p>
              {error && (
                <div className={styles.error} role="alert">
                  {error === "payment_data"
                    ? t(
                        "Remove all payment card numbers before sending.",
                        "Retirez tout numéro de carte de paiement avant l’envoi.",
                      )
                    : error === "rate_limited"
                      ? t("Several requests have come from this connection. Your details are still here. Try again in 15 minutes.", "Plusieurs demandes proviennent de cette connexion. Vos renseignements sont toujours ici. Réessayez dans 15 minutes.")
                    : error === "invalid_request"
                      ? t(
                          "Check the required fields and contact details, then try again.",
                          "Vérifiez les champs obligatoires et vos coordonnées, puis réessayez.",
                        )
                      : t(
                          "We couldn’t confirm receipt. Your details are still here. Please try again.",
                          "Nous n’avons pas pu confirmer la réception. Vos renseignements sont toujours dans le formulaire. Réessayez.",
                        )}
                  {support && <p>{t("For a machine issue, you can also use the operator contact printed on the machine, if provided.", "Pour un problème de distributrice, vous pouvez aussi joindre l’exploitant aux coordonnées affichées sur l’appareil, si elles y figurent.")}</p>}
                  {error !== "payment_data" && <button type="button" className={styles.textButton} onClick={saveCopy}>{t("Save a copy of my draft", "Enregistrer une copie de mon brouillon")}</button>}
                </div>
              )}
              <button
                className={styles.submit}
                type="submit"
                disabled={submitting}
              >
                {submitting
                  ? t("Sending…", "Envoi…")
                  : partner
                    ? t("Send application", "Envoyer la candidature")
                    : support
                      ? t("Send report", "Envoyer le signalement")
                      : t("Send service request", "Envoyer la demande")}
              </button>
            </div>
          </form>
        </main>
      )}
    </div>
  );
}
