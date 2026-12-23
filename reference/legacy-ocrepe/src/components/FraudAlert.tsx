import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND } from "../config/business";
import { COPY, type Locale } from "../lib/i18n";

const KEY = "tk_scam_call_snooze_until";

function isSnoozed(): boolean {
  try {
    const until = parseInt(localStorage.getItem(KEY) || "0", 10);
    return !!until && Date.now() < until;
  } catch {
    return false;
  }
}

/** Official Group TAKATAK fraud-warning content, translated for the English locale. */
export function FraudAlert({ locale = "fr" }: { locale?: Locale }) {
  const t = COPY[locale];
  const [open, setOpen] = useState<boolean>(() => !isSnoozed());
  const [panel, setPanel] = useState(false);
  const [snooze, setSnooze] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const hide = useCallback(() => {
    if (snooze) {
      try {
        localStorage.setItem(KEY, String(Date.now() + 30 * 24 * 60 * 60 * 1000));
      } catch {
        /* storage unavailable: close the notice without persistence */
      }
    }
    setOpen(false);
  }, [snooze]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && hide();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, hide]);

  if (!open) return null;
  return (
    <div className="tk-scam-overlay tk-open" id="tk-scam-call" role="alertdialog" aria-modal="true" aria-labelledby="tk-scam-title">
      <div className="tk-scam-card">
        <button ref={closeRef} className="tk-scam-close-x" onClick={hide} aria-label={t.fraudCloseLabel}>&times;</button>
        <p className="tk-scam-brand">{BRAND.name} — {t.fraudBrand}</p>
        <h2 className="tk-scam-title" id="tk-scam-title">{t.fraudTitle}</h2>
        <p className="tk-scam-text">{t.fraudQuestion}</p>
        <p className="tk-scam-text">{t.fraudImpersonation}</p>
        <ul className="tk-scam-list">
          <li>{t.fraudBrandName}</li><li>{t.fraudBank}</li><li>{t.fraudGov}</li><li>{t.fraudSupport}</li><li>{t.fraudFinance}</li>
        </ul>
        <p className="tk-scam-text">{t.fraudWarning}</p>
        <ul className="tk-scam-list">
          <li>{t.fraudMoveMoney}</li><li>{t.fraudCredentials}</li><li>{t.fraudApp}</li><li>{t.fraudUrgency}</li>
        </ul>
        {panel && (
          <div className="tk-scam-report-panel tk-open" id="tk-scam-report-panel">
            <strong>{t.fraudPanel}:</strong> <a href="tel:+18884958501">1-888-495-8501</a> —{" "}
            <a href="https://www.antifraudcentre-centreantifraude.ca" target="_blank" rel="noopener noreferrer">antifraudcentre-centreantifraude.ca</a>.
            <br />{t.fraudReminder}
          </div>
        )}
        <label className="tk-scam-snooze">
          <input type="checkbox" checked={snooze} onChange={(event) => setSnooze(event.target.checked)} />
          {t.fraudSnooze}
        </label>
        <button className="tk-scam-btn tk-scam-btn-report" onClick={() => setPanel((value) => !value)}>{t.fraudReport}</button>
        <button className="tk-scam-btn tk-scam-btn-safe" onClick={hide}>{t.fraudClose}</button>
      </div>
    </div>
  );
}
