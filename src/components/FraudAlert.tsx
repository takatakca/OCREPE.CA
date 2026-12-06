import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND } from "../config/business";

const KEY = "tk_scam_call_snooze_until";

function isSnoozed(): boolean {
  try {
    const until = parseInt(localStorage.getItem(KEY) || "0", 10);
    return !!until && Date.now() < until;
  } catch {
    return false;
  }
}

/**
 * Alerte fraude « appel en cours » — port React du bloc officiel
 * « alerte-fraude-ocrepe.html » (paquet Groupe TAKATAK, 2026-10-30).
 * Même texte, même comportement : pop-up avant les étapes sensibles,
 * « Ne plus afficher pendant 30 jours », signalement au Centre antifraude du Canada.
 * Un site web ne peut pas détecter un appel en cours (limite documentée dans le paquet).
 */
export function FraudAlert() {
  const [open, setOpen] = useState<boolean>(() => !isSnoozed());
  const [panel, setPanel] = useState(false);
  const [snooze, setSnooze] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const hide = useCallback(() => {
    if (snooze) {
      try {
        localStorage.setItem(KEY, String(Date.now() + 30 * 24 * 60 * 60 * 1000));
      } catch {
        /* stockage indisponible : on ferme simplement */
      }
    }
    setOpen(false);
  }, [snooze]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, hide]);

  if (!open) return null;
  return (
    <div className="tk-scam-overlay tk-open" id="tk-scam-call" role="alertdialog" aria-modal="true" aria-labelledby="tk-scam-title">
      <div className="tk-scam-card">
        <button ref={closeRef} className="tk-scam-close-x" onClick={hide} aria-label="Fermer">
          &times;
        </button>
        <p className="tk-scam-brand">{BRAND.name} — Sécurité</p>
        <h2 className="tk-scam-title" id="tk-scam-title">
          Attends — tu es en appel
        </h2>
        <p className="tk-scam-text">Est-ce que quelqu'un te demande d'agir dans ton compte ou de payer ?</p>
        <p className="tk-scam-text">Les fraudeurs appellent souvent en se faisant passer pour :</p>
        <ul className="tk-scam-list">
          <li>{BRAND.name} ou un membre de notre équipe</li>
          <li>Ta banque ou ta compagnie de carte de crédit</li>
          <li>Un organisme gouvernemental (ARC, Service Canada)</li>
          <li>Le soutien technique ou un service de sécurité</li>
          <li>Un conseiller en placement ou un gestionnaire de patrimoine</li>
        </ul>
        <p className="tk-scam-text">Raccroche immédiatement s'ils te demandent de :</p>
        <ul className="tk-scam-list">
          <li>Déplacer de l'argent ou faire un paiement</li>
          <li>Partager tes mots de passe, NIP ou codes de sécurité</li>
          <li>Télécharger une application ou partager ton écran</li>
          <li>Agir vite ou subir des conséquences</li>
        </ul>
        {panel && (
          <div className="tk-scam-report-panel tk-open" id="tk-scam-report-panel">
            <strong>Signale l'appel :</strong> Centre antifraude du Canada —{" "}
            <a href="tel:+18884958501">1-888-495-8501</a> ou{" "}
            <a href="https://www.antifraudcentre-centreantifraude.ca" target="_blank" rel="noopener noreferrer">
              antifraudcentre-centreantifraude.ca
            </a>
            .<br />
            Rappel : {BRAND.name} ne te demandera <strong>jamais</strong> ton mot de passe, ton NIP ou un code de
            sécurité au téléphone.
          </div>
        )}
        <label className="tk-scam-snooze">
          <input type="checkbox" checked={snooze} onChange={(e) => setSnooze(e.target.checked)} />
          Ne plus afficher pendant 30 jours
        </label>
        <button className="tk-scam-btn tk-scam-btn-report" onClick={() => setPanel((p) => !p)}>
          Signaler un appel frauduleux
        </button>
        <button className="tk-scam-btn tk-scam-btn-safe" onClick={hide}>
          Je suis en sécurité, fermer
        </button>
      </div>
    </div>
  );
}
