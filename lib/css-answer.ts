import type { CSSProperties } from "react";
import { t } from "./translations";
import type { Language, Level } from "./types";

const properties = new Set([
  "justify-content", "align-items", "flex-direction", "flex-wrap", "flex-flow",
  "align-content", "align-self", "order", "flex-shrink", "flex-basis", "flex-grow",
]);

export interface AnswerCheck {
  declarations: Record<string, string>;
  syntax: string[];
}

export function parseAnswer(input: string, language: Language): AnswerCheck {
  const declarations: Record<string, string> = Object.create(null);
  const syntax: string[] = [];
  const code = input.replace(/\/\*[\s\S]*?\*\//g, "").trim();
  for (const chunk of code.split(/(?<=;)|\n/)) {
    const line = chunk.trim();
    if (!line || line === ";") continue;
    const colon = line.indexOf(":");
    if (colon < 0) {
      syntax.push(`“${line}” ${t("missingColon", language)}`);
      continue;
    }
    if (!line.endsWith(";")) syntax.push(`“${line}” ${t("missingSemicolon", language)}`);
    const property = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).replace(/;$/, "").trim();
    declarations[property] = value;
  }
  return { declarations, syntax };
}

export function toFlexStyle(declarations: Record<string, string>): CSSProperties {
  return Object.fromEntries(Object.entries(declarations)
    .filter(([property, value]) => properties.has(property) && !/url\s*\(/i.test(value))
    .map(([property, value]) => [
      property.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase()),
      value.replace(/\s*!important\s*$/i, ""),
    ]));
}

function similarity(a: string, b: string) {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(row[j - 1] + 1, previous[j] + 1, previous[j - 1] + Number(a[i - 1] !== b[j - 1]));
    }
    previous = row;
  }
  return 1 - previous[b.length] / Math.max(a.length, b.length, 1);
}

export function explainAnswer(answer: AnswerCheck, level: Level, language: Language) {
  const messages = [...answer.syntax];
  for (const [property, expected] of Object.entries(level.style)) {
    const supplied = answer.declarations[property];
    if (!supplied) {
      messages.push(`${property} ${t("propertyMissing", language)}`);
    } else if (supplied !== expected) {
      messages.push(`${property}: ${supplied} ${t(similarity(supplied, expected) > 0.5 ? "valueTypo" : "valueIncorrect", language)}`);
    }
  }
  for (const property of Object.keys(answer.declarations)) {
    if (Object.hasOwn(level.style, property)) continue;
    const match = [...properties].find((candidate) => similarity(property, candidate) >= 0.75);
    messages.push(properties.has(property)
      ? `${property} ${t("propertyNotNeeded", language)}`
      : match ? `${property} ${t("propertyTypo", language)} ${match}?`
      : `${property} ${t("invalidProperty", language)}`);
  }
  return messages.length ? messages : [t("incorrectDefault", language)];
}

export function boardsMatch(board: HTMLElement) {
  const positions = (selector: string) => [...board.querySelectorAll<HTMLElement>(selector)]
    .map((item) => `${item.offsetLeft},${item.offsetTop},${item.dataset.color}`).sort();
  const balls = positions(".ball");
  const portals = positions(".portal");
  return balls.length > 0 && balls.length === portals.length &&
    balls.every((ball, index) => ball === portals[index]);
}
