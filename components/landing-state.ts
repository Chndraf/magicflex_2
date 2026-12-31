import { createContext, useContext, type CSSProperties } from "react";
import type { Language } from "@/lib/types";

export interface QuizAnswer {
  value: string;
  revealed: boolean;
}

interface LandingState {
  language: Language;
  setLanguage: (language: Language) => void;
  copy: (key: string) => string;
  section: string;
  setSection: (section: string) => void;
  indicator: CSSProperties;
  activeLesson: string | null;
  openLesson: (lesson: string, trigger: HTMLElement) => void;
  closeLesson: () => void;
  answers: Partial<Record<string, QuizAnswer>>;
  answerQuiz: (lesson: string, value: string) => void;
}

export const LandingContext = createContext<LandingState | null>(null);

export function useLanding() {
  const state = useContext(LandingContext);
  if (!state) throw new Error("Landing components need LandingContext");
  return state;
}

export function quizOption(answer: QuizAnswer | undefined, option: string, correct: string) {
  if (!answer) return "";
  const selected = answer.value === option;
  if (option === correct && (selected || answer.revealed)) {
    return " border-primary bg-green-950/40 border-green-500/50";
  }
  return selected ? " border-primary bg-red-950/40 border-red-500/50" : "";
}

export function quizStatus(language: Language, correct: boolean) {
  if (language === "en") return correct ? "✨ Correct! Well done!" : "❌ Try again!";
  return correct ? "✨ Benar! Bagus sekali!" : "❌ Ups, coba lagi!";
}
