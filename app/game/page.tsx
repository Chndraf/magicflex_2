import type { Metadata } from "next";
import "sweetalert2/dist/sweetalert2.min.css";
import "./game.css";
import "./react-game.css";
import { Game } from "@/components/game/game";

export const metadata: Metadata = {
  title: "MagicFlex - Kuasai CSS Flexbox",
  alternates: { canonical: "/game" },
};

export default function GamePage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/BolaAir.svg" />
      <link rel="preload" as="image" href="/images/portalAir.png" />
      <Game />
    </>
  );
}
