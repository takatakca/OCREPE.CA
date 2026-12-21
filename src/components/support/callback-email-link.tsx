import { usePPP } from "@/context/ppp-store";
import { brandEmailLink } from "@/config/business";

export function CallbackEmailLink({ location }: { location?: string }) {
  const { t } = usePPP();
  const subject = t("Callback request", "Demande de rappel", "Solicitud de llamada");
  return (
    <a
      href={brandEmailLink(location ? `${subject} — ${location}` : subject)}
      className="press-tap inline-flex min-h-11 items-center border border-border px-4 py-2.5 font-display text-sm uppercase hover:border-primary focus-ppp"
    >
      {t(
        "Request a callback by email",
        "Demander un rappel par courriel",
        "Solicitar una llamada por correo",
      )}
    </a>
  );
}
