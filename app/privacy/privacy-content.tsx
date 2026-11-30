"use client";

import { useIntakeFrench } from "../intake/intake-frame";
import { privacyNotice } from "./notice";
import { PrivacyForm } from "./privacy-form";
import styles from "../about/information.module.css";

export function PrivacyContent({ initialFrench }: { initialFrench: boolean }) {
  const french = useIntakeFrench(initialFrench);
  const t = privacyNotice[french ? "fr" : "en"];
  return (
    <main id="main" className={styles.page}>
      <header className={styles.hero}>
        <div className={`wrapper ${styles.heroInner}`}>
          <div><h1>{t.title}</h1><p>{t.intro}</p><a href="#contact">{t.jump}</a></div>
        </div>
      </header>
      <div className={`wrapper ${styles.body}`}>
        {t.sections.map(([heading, text]) => (
          <section className={styles.section} key={heading}><h2>{heading}</h2><p>{text}</p></section>
        ))}
        <section className={styles.section} id="contact" aria-labelledby="privacy-contact">
          <h2 id="privacy-contact">{t.contact}</h2>
          <div><p>{t.contactText}</p><PrivacyForm french={french} /></div>
        </section>
      </div>
    </main>
  );
}
