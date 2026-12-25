import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(new URL(`../../../../${p}`, import.meta.url), "utf8");

describe("alerte fraude « appel en cours »", () => {
  const component = read("src/components/security/scam-warning.tsx");
  const reference = read("docs/reference/alerte-fraude-ocrepe.html");

  it("reprend les phrases clés de la référence", () => {
    for (const phrase of [
      "Attends — tu es en appel",
      "Ne plus afficher pendant 30 jours",
      "Signaler un appel frauduleux",
      "1-888-495-8501",
    ]) {
      expect(reference).toContain(phrase);
      expect(component).toContain(phrase);
    }
  });

  it("est montée sur connexion, paiement et confirmation de commande", () => {
    for (const file of [
      "src/components/account/auth-shell.tsx",
      "src/routes/checkout.tsx",
      "src/routes/orders.$orderId.tsx",
    ]) {
      expect(read(file)).toContain("<ScamWarning />");
    }
  });
});
