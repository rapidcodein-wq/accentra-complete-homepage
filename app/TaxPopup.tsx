"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./TaxPopup.module.css";

const delayMs = 10_000;

export default function TaxPopup() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const popup = dialog.current;
    if (!popup || !popup.showModal) return;

    let timer: number | undefined;
    let remaining = delayMs;
    let started = 0;

    const pause = () => {
      if (timer === undefined) return;
      window.clearTimeout(timer);
      timer = undefined;
      remaining = Math.max(0, remaining - (performance.now() - started));
    };

    const resume = () => {
      if (document.hidden || timer !== undefined) return;
      started = performance.now();
      timer = window.setTimeout(() => {
        timer = undefined;
        document.removeEventListener("visibilitychange", onVisibilityChange);
        if (!document.hidden && !document.querySelector("dialog[open]")) {
          popup.showModal();
        }
      }, remaining);
    };

    const onVisibilityChange = () => {
      if (document.hidden) pause();
      else resume();
    };

    const close = () => popup.close();
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", close);
    resume();
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", close);
      close();
    };
  }, [pathname]);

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
