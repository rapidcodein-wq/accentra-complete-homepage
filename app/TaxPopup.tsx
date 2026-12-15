"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./TaxPopup.module.css";

const delayMs = 20_000;
const seenKey = "accentra:tax-offer-seen";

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

    const stop = () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("scroll", onScroll);
    };

    const show = () => {
      if (document.hidden) return;
      stop();
      if (document.querySelector("dialog[open]")) return;
      try {
        if (sessionStorage.getItem(seenKey)) return;
        sessionStorage.setItem(seenKey, "1");
      } catch {
        // Avoid repeated prompts when session storage is unavailable.
        return;
      }
      if (window.matchMedia("(max-width: 650px), (max-height: 400px)").matches) {
        popup.show();
      } else {
        popup.showModal();
      }
    };

    const onScroll = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (distance > 0 && window.scrollY >= distance / 2) show();
    };

    const resume = () => {
      if (document.hidden || timer !== undefined) return;
      started = performance.now();
      timer = window.setTimeout(show, remaining);
    };

    const onVisibilityChange = () => {
      if (document.hidden) pause();
      else resume();
    };

    const close = () => popup.close();
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", close);
    resume();
    return () => {
      stop();
      window.removeEventListener("pagehide", close);
      close();
    };
  }, [pathname]);

  return (
    <dialog
      ref={dialog}
      className={styles.popup}
      aria-labelledby="tax-promo-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") event.currentTarget.close();
      }}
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
