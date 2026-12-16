"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "./data";
import styles from "./Contact.module.css";

const email = "hello@accentraaccounting.com";
const undecided = "Let’s explore the options";

function consultationSource() {
  let page = '';
  try {
    const referrer = new URL(document.referrer);
    if (referrer.origin === window.location.origin) page = referrer.pathname;
  } catch { /* No referrer available. */ }
  return {
    page: page.slice(0, 160),
    popup: new URLSearchParams(window.location.search).get('via') === 'tax-popup'
  };
}

export default function Contact() {
  const [service, setService] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const confirmation = useRef<HTMLHeadingElement>(null);
  const submitting = useRef(false);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested && [...services.map(item => item.name), undecided].includes(requested)) {
      setService(requested);
    }
  }, []);

  useEffect(() => {
    if (reference) confirmation.current?.focus();
  }, [reference]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setBusy(true);
    setError("");
    const fields = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, source: consultationSource(), consent: fields.consent === "on" }),
      });
      const result = await response.json() as { id?: string; error?: string };
      if (!response.ok || !result.id) {
        setError(result.error || "We couldn’t send your request. Please try again.");
        return;
      }
      setReference(result.id.slice(0, 8));
    } catch {
      setError("We couldn’t confirm your request. Please try again or email us directly.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <section className={styles.section}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <h1>Let’s talk about your firm</h1>
          <p className={styles.lead}>
            Since 2021, Accentra has supported accounting firms with tax prep and bookkeeping.
            Tell us where you need more capacity.
          </p>
          <div className={styles.next}>
            <h2>What happens next</h2>
            <p>
              We’ll read your request and follow up by email. If we set up a call,
              we’ll talk through your workload, software, and timing.
            </p>
            <p>Prefer email? <a href={`mailto:${email}`}>{email}</a></p>
          </div>
        </div>
        {reference ? (
          <div className={styles.card}>
            <h2 ref={confirmation} tabIndex={-1}>Request received</h2>
            <p>We’ll follow up by email to discuss your request and find a time to talk.</p>
            <p className={styles.hint}>Reference {reference}</p>
            <a href={`mailto:${email}`}>Email us with a question</a>
          </div>
        ) : (
          <form className={styles.card} onSubmit={send} aria-labelledby="consultation-title" aria-busy={busy}>
            <h2 id="consultation-title">Request a consultation</h2>
            <p className={styles.hint}>All fields are required unless marked optional.</p>
            <div className={styles.fields}>
              <label>Full name<input name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
              <label>Work email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
            </div>
            <label>Firm name<input name="firm" required maxLength={200} autoComplete="organization" /></label>
            <label>
              What do you need help with?
              <select name="service" required value={service} onChange={event => setService(event.target.value)}>
                <option value="">Choose a service</option>
                {services.map(item => <option key={item.slug}>{item.name}</option>)}
                <option>{undecided}</option>
              </select>
            </label>
            <label>
              Anything else we should know? <span className={styles.optional}>(optional)</span>
              <textarea name="message" maxLength={3000} rows={3} aria-describedby="consultation-message-hint" />
            </label>
            <p id="consultation-message-hint" className={styles.messageHint}>
              Share your workload or timeline. Keep client financial details out of this form.
            </p>
            <div className="honeypot" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
            <label className="consent">
              <input name="consent" type="checkbox" required />
              <span>I agree to have my details used to respond to this request, as described in the <a href="/privacy">Privacy Policy</a>.</span>
            </label>
            {error && <p className={styles.error} role="alert">{error}</p>}
            <button className={`button ${styles.submit}`} type="submit" disabled={busy}>
              {busy ? "Sending request…" : "Send consultation request"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
