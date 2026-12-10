import { useEffect, useState } from "react";

/**
 * Alerte fraude « appel en cours » — O'Crêpe / Groupe TAKATAK.
 * Port React de docs/reference/alerte-fraude-ocrepe.html (texte inchangé).
 * Affichée sur les pages sensibles (connexion, paiement, confirmation de commande).
 * Un site web ne peut pas détecter un appel en cours : l'alerte s'affiche avant
 * les étapes sensibles, et peut être masquée 30 jours.
 */
const KEY = "tk_scam_call_snooze_until";
const SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;

function isSnoozed(): boolean {
  try {
    const until = parseInt(window.localStorage.getItem(KEY) || "0", 10);
    return Boolean(until) && Date.now() < until;
  } catch {
    return false;
  }
}

export function ScamWarning() {
  const [open, setOpen] = useState(false);
  const [snooze, setSnooze] = useState(false);
  const [showReport, setShowReport] = useState(false);

  useEffect(() => {
    if (!isSnoozed()) setOpen(true);
  }, []);

  if (!open) return null;

  const close = () => {
    if (snooze) {
      try {
        window.localStorage.setItem(KEY, String(Date.now() + SNOOZE_MS));
      } catch {
        /* stockage indisponible : on ferme quand même */
      }
    }
    setOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-end justify-center bg-black/55 sm:items-center"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="tk-scam-title"
      data-testid="scam-warning"
    >
      <div className="relative max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-t-[20px] bg-white p-6 pb-8 text-[#141419] sm:rounded-[20px]">
        <button
          type="button"
          aria-label="Fermer"
          onClick={close}
          className="absolute right-4 top-3 p-1.5 text-[26px] leading-none"
        >
          &times;
        </button>
        <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#5a2d82]">
          O'Crêpe — Sécurité
        </p>
        <h2 id="tk-scam-title" className="mb-3.5 text-3xl font-extrabold leading-tight">
          Attends — tu es en appel
        </h2>
        <p className="mb-3 text-[16.5px] leading-snug">
          Est-ce que quelqu'un te demande d'agir dans ton compte ou de payer ?
        </p>
        <p className="mb-3 text-[16.5px] leading-snug">
          Les fraudeurs appellent souvent en se faisant passer pour :
        </p>
        <ul className="mb-4 list-disc pl-5 text-[16.5px] leading-snug">
          <li>O'Crêpe ou un membre de notre équipe</li>
          <li>Ta banque ou ta compagnie de carte de crédit</li>
          <li>Un organisme gouvernemental (ARC, Service Canada)</li>
          <li>Le soutien technique ou un service de sécurité</li>
          <li>Un conseiller en placement ou un gestionnaire de patrimoine</li>
        </ul>
        <p className="mb-3 text-[16.5px] leading-snug">
          Raccroche immédiatement s'ils te demandent de :
        </p>
        <ul className="mb-4 list-disc pl-5 text-[16.5px] leading-snug">
          <li>Déplacer de l'argent ou faire un paiement</li>
          <li>Partager tes mots de passe, NIP ou codes de sécurité</li>
          <li>Télécharger une application ou partager ton écran</li>
          <li>Agir vite ou subir des conséquences</li>
        </ul>
        {showReport ? (
          <div className="mb-3.5 rounded-[14px] border border-[#ddd0f2] bg-[#f6f2fb] p-4 text-[15.5px] leading-snug">
            <strong>Signale l'appel :</strong> Centre antifraude du Canada —{" "}
            <a className="font-bold text-[#4b1d96]" href="tel:+18884958501">
              1-888-495-8501
            </a>{" "}
            ou{" "}
            <a
              className="font-bold text-[#4b1d96]"
              href="https://www.antifraudcentre-centreantifraude.ca"
              target="_blank"
              rel="noopener noreferrer"
            >
              antifraudcentre-centreantifraude.ca
            </a>
            .
            <br />
            Rappel : O'Crêpe ne te demandera <strong>jamais</strong> ton mot de passe, ton NIP ou un
            code de sécurité au téléphone.
          </div>
        ) : null}
        <label className="my-5 flex cursor-pointer items-center gap-2.5 text-[15.5px]">
          <input
            type="checkbox"
            className="h-5 w-5"
            checked={snooze}
            onChange={(e) => setSnooze(e.target.checked)}
          />
          Ne plus afficher pendant 30 jours
        </label>
        <button
          type="button"
          onClick={() => setShowReport((v) => !v)}
          className="mb-3 block w-full rounded-full bg-[#4b1d96] px-5 py-4 text-[17px] font-bold text-white"
        >
          Signaler un appel frauduleux
        </button>
        <button
          type="button"
          onClick={close}
          className="block w-full rounded-full bg-[#eeeef1] px-5 py-4 text-[17px] font-bold"
        >
          Je suis en sécurité, fermer
        </button>
      </div>
    </div>
  );
}
