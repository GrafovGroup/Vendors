"use client";

import { useRef, useState, type FormEvent } from "react";
import { submitIntake } from "@/app/intake/submit-intake";
import styles from "../about/information.module.css";

export function PrivacyForm({ french }: { french: boolean }) {
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const inFlight = useRef(false);
  const attempt = useRef({ contents: "", id: "" });
  const t = (en: string, fr: string) => french ? fr : en;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const fields = new FormData(event.currentTarget);
    const payload = {
      kind: "service",
      intent: "privacy",
      language: french ? "fr" : "en",
      email: String(fields.get("email") ?? "").trim(),
      details: String(fields.get("details") ?? "").trim(),
      consent: fields.get("consent") === "on",
    };
    const contents = JSON.stringify(payload);
    inFlight.current = true;
    setSending(true);
    setError("");
    try {
      if (contents !== attempt.current.contents) {
        attempt.current = { contents, id: crypto.randomUUID() };
      }
      const response = await submitIntake(
        { ...payload, requestId: attempt.current.id },
        String(fields.get("website") ?? ""),
      );
      const result = await response.json() as { reference?: string; error?: string };
      if (response.ok && typeof result.reference === "string") {
        setReference(result.reference);
      } else {
        setError(result.error || "unavailable");
      }
    } catch {
      setError("unavailable");
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  if (reference) return (
    <div className={styles.receipt} role="status">
      <strong>{t("Privacy request received.", "Votre demande de confidentialité a été reçue.")}</strong>
      <p>{t("Keep this reference for follow-up.", "Conservez ce numéro pour le suivi.")} <strong>{reference}</strong></p>
    </div>
  );

  return (
    <form className={styles.form} method="post" action="/api/requests" onSubmit={submit}>
      <label>{t("Reply email", "Courriel de réponse")}<input type="email" name="email" required maxLength={254} autoComplete="email" /></label>
      <label>{t("Your message", "Votre message")}<textarea name="details" required maxLength={4000} rows={4} /></label>
      <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className={styles.permission}>
        <input type="checkbox" name="consent" required />
        {t("I agree that Vendors.ca may use these details to respond to my privacy request.", "J’accepte que Vendors.ca utilise ces renseignements pour répondre à ma demande de confidentialité.")}
      </label>
      {error && <p className={styles.error} role="alert">{error === "rate_limited"
        ? t("Too many requests were received. Please wait before trying again.", "Nous avons reçu trop de demandes. Veuillez patienter avant de réessayer.")
        : error === "invalid_request"
          ? t("Enter a reply email and a short message, then try again.", "Indiquez un courriel de réponse et un court message, puis réessayez.")
          : t("We couldn’t confirm receipt. Keep this page open and try again.", "Nous n’avons pas pu confirmer la réception. Gardez cette page ouverte et réessayez.")}</p>}
      <button type="submit" className="action action-red" disabled={sending}>{sending
        ? t("Sending…", "Envoi…") : t("Send privacy request", "Envoyer ma demande")}</button>
    </form>
  );
}
