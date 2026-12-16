import { MenuView } from "../components/MenuView";
import { menu } from "../lib/menu";

export function MenuPage() {
  return (
    <>
      <h1>Menu</h1>
      <p>
        Prix en succursale = prix de l'affiche (ramassage seulement). Prix de livraison DoorDash / Uber selon le catalogue{" "}
        {menu.source.version}.
      </p>
      <MenuView />
    </>
  );
}
