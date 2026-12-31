import { readStorage, writeStorage } from "./browser";
import { levels } from "./levels";
import { t } from "./translations";
import type { Language, QuizData } from "./types";

export const duration = 30 * 60;

export interface GameSession {
  id: string;
  name: string;
  absence: string;
  start: number;
  elapsedAtFinish: number | null;
  level: number;
  answers: Record<string, string>;
  drafts: Record<string, string>;
  solved: string[];
  tries: Record<string, number>;
}

const storageKey = "magicflex.session";

function readJson(key: string): unknown {
  try {
    const value = readStorage(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function levelMap<T>(value: unknown, valid: (value: unknown) => value is T): Record<string, T> {
  if (!isRecord(value)) return {};
  const result: Record<string, T> = {};
  for (const { name } of levels) {
    const entry = value[name];
    if (valid(entry)) result[name] = entry;
  }
  return result;
}

const isText = (value: unknown): value is string => typeof value === "string";
const isCount = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0;

export function startSession(name: string, absence: string): GameSession {
  return {
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name,
    absence,
    start: Date.now(),
    elapsedAtFinish: null,
    level: 0,
    answers: {},
    drafts: {},
    solved: [],
    tries: {},
  };
}

export function restoreSession(): GameSession | null {
  const saved = readJson(storageKey);
  const name = isRecord(saved) ? saved.name : readStorage("playerName");
  const absence = isRecord(saved) ? saved.absence : readStorage("playerAbsence");
  if (!isText(name) || !name.trim() || !isText(absence) || !absence.trim()) return null;

  const fresh = startSession(name, absence);
  const legacyStart = Number(readStorage("gameStartTime"));
  const legacyTimeLeft = readStorage("timeLeft");
  const value = isRecord(saved) ? saved : {
    id: readStorage("sessionId"),
    start: legacyStart,
    elapsedAtFinish: readStorage("isGameCompleted") === "true"
      ? legacyTimeLeft === null ? duration : duration - Number(legacyTimeLeft)
      : null,
    level: Number(readStorage("level")),
    answers: readJson("answers"),
    drafts: null,
    solved: readJson("solved"),
    tries: readJson("levelRunCounts"),
  };
  const solvedValues = Array.isArray(value.solved) ? value.solved : [];
  const solved = levels.filter(({ name }) => solvedValues.includes(name)).map(({ name }) => name);
  const firstUnsolved = levels.findIndex(({ name }) => !solved.includes(name));
  const furthest = firstUnsolved === -1 ? levels.length - 1 : firstUnsolved;
  return {
    ...fresh,
    id: isText(value.id) && value.id ? value.id : fresh.id,
    start: isCount(value.start) && value.start > 0 ? value.start : fresh.start,
    elapsedAtFinish: isCount(value.elapsedAtFinish) ? Math.min(duration, value.elapsedAtFinish) : null,
    level: isCount(value.level) ? Math.min(value.level, furthest) : 0,
    answers: levelMap(value.answers, isText),
    drafts: levelMap(value.drafts, isText),
    solved,
    tries: levelMap(value.tries, isCount),
  };
}

export function persistSession(session: GameSession | null) {
  writeStorage(storageKey, session ? JSON.stringify(session) : null);
  for (const key of ["playerName", "playerAbsence", "gameStartTime", "timeLeft", "isGameCompleted",
    "isDataSubmitted", "sessionId", "level", "answers", "solved", "levelRunCounts"]) {
    if (readStorage(key) !== null) writeStorage(key, null);
  }
}

export function secondsElapsed(session: GameSession, now = Date.now()) {
  return session.elapsedAtFinish ?? Math.max(0, Math.min(duration, Math.floor((now - session.start) / 1000)));
}

export function quizData(session: GameSession): QuizData {
  return {
    score: Math.round(session.solved.length / levels.length * 100),
    correctAnswers: session.solved.length,
    perQuestionDetails: levels.map((level) => ({
      soal: level.name,
      percobaan: session.tries[level.name] ?? 0,
      status: session.solved.includes(level.name) ? "Benar" : "Belum Selesai",
      jawabanSiswa: (session.answers[level.name] ?? "").trim() || "(kosong)",
      jawabanBenar: Object.entries(level.style).map(([key, value]) => key + ": " + value).join("; "),
    })),
  };
}

export function formatDuration(seconds: number, language: Language) {
  return t("durationFormat", language)
    .replace("{minutes}", String(Math.floor(seconds / 60)))
    .replace("{seconds}", String(seconds % 60).padStart(2, "0"));
}

const sheetsUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ??
  "https://script.google.com/macros/s/AKfycbyrxLUeYckpSng-FIxZfQbghXQjFEBwfDY3QCzMeW7YVzS82F4zNprfZaiJpqJmENG9-g/exec";

export async function syncProgress(session: GameSession, language: Language, leaving = false) {
  if (!sheetsUrl) return;
  const { score, perQuestionDetails } = quizData(session);
  const body = new URLSearchParams({
    nama: session.name,
    absen: session.absence,
    skor: String(score),
    waktuPengerjaan: formatDuration(secondsElapsed(session), language)
      + (leaving ? " (siswa meninggalkan permainan)" : ""),
    detailJawaban: JSON.stringify(perQuestionDetails.map((question) => ({
      tries: question.percobaan,
      status: question.status === "Benar" ? "Benar" : "Salah",
    }))),
    sessionId: session.id,
  });
  try {
    await fetch(sheetsUrl, { method: "POST", mode: "no-cors", body, keepalive: true });
  } catch (error) {
    console.error("MagicFlex: Google Sheets sync failed", error);
  }
}
