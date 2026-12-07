"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./VisitPopup.module.css";

const seenKey = "accentra-tax-support-popup-seen";

export default function VisitPopup() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shown = useRef(false);

  useEffect(() => {
    if (shown.current || pathname === "/contact" || pathname === "/contact/") return;

    try {
      if (sessionStorage.getItem(seenKey)) return;
    } catch {
      // Keep working in this page when browser storage is unavailable.
    }

    const timer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;

      dialog.showModal();
      shown.current = true;
      try {
        sessionStorage.setItem(seenKey, "1");
      } catch {
        // The ref still prevents the popup from reopening during navigation.
      }
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.popup}
      aria-labelledby="visit-popup-title"
      aria-describedby="visit-popup-description"
    >
      <button
        type="button"
        className={styles.close}
        aria-label="Close popup"
        onClick={() => dialogRef.current?.close()}
      >
        <span aria-hidden="true">×</span>
      </button>
      <h2 id="visit-popup-title">Need extra help this tax season?</h2>
      <p id="visit-popup-description">
        We prepare draft returns and workpapers. Your firm handles final review and filing.
      </p>
      <a className="button" href="/contact?service=Tax%20Preparation">Talk about tax prep support</a>
    </dialog>
  );
}
