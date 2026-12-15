"use client";

import { useEffect, useRef } from "react";
import styles from "./TaxPopup.module.css";

const sessionKey = "accentra:tax-popup-seen";

export default function TaxPopup() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const popup = dialog.current;
    if (!popup || !popup.showModal) return;

    function show() {
      if (
        !popup ||
        popup.open ||
        document.hidden ||
        document.querySelector("dialog[open]")
      )
        return;
      try {
        if (sessionStorage.getItem(sessionKey)) return;
        sessionStorage.setItem(sessionKey, "1");
      } catch {
        // Skip the promotion if the browser cannot remember a dismissal.
        return;
      }
      popup.showModal();
    }

    const timer = window.setTimeout(show, 8000);
    const close = () => popup.close();
    window.addEventListener("pagehide", close);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pagehide", close);
      close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.popup}
      aria-labelledby="tax-promo-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <a className={styles.promo} href="/contact?service=Tax%20Preparation">
        <div className={styles.copy}>
          <span className={styles.label}>ACCENTRA ACCOUNTING</span>
          <h2 id="tax-promo-title">
            More returns.
            <br />
            <span>Room to review.</span>
          </h2>
          <p>
            We draft returns and organize workpapers. Your firm reviews and
            files.
          </p>
          <span className={styles.cta}>
            Get tax prep pricing <span aria-hidden="true">→</span>
          </span>
        </div>
        <div className={styles.photo}>
          <img src="/images/hero-tax-preparation.webp" alt="" loading="lazy" />
        </div>
      </a>
      <button
        type="button"
        className={styles.close}
        aria-label="Close popup"
        onClick={() => dialog.current?.close()}
      >
        ×
      </button>
    </dialog>
  );
}
