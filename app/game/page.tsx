import type { Metadata } from "next";
import "./game.css";
import "./react-game.css";
import { Game } from "@/components/game/game";

export const metadata: Metadata = {
  title: "MagicFlex - Kuasai CSS Flexbox",
  alternates: { canonical: "/game" },
};

export default function GamePage() {
  return <Game />;
}
