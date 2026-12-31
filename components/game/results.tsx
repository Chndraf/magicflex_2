import { useEffect, useMemo, useState, type ReactNode } from "react";
import { readStorage, writeStorage } from "@/lib/browser";
import { quizData, type GameSession } from "@/lib/game-session";
import { aiMasteryText, aiNoTopicsText, aiOpeningText, feedbackPrompt, flexTopics, sanitizeAIBody, summarizeQuizForAI, t, type MessageKey } from "@/lib/translations";
import type { Language } from "@/lib/types";
import { DialogButton, GameDialog } from "./game-dialog";

interface AIResponse {
  error?: string;
  candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
}

type Feedback = { text: string } | { error: string } | null;

function feedbackCache(key: string): string | null {
  try {
    const value = JSON.parse(readStorage(key) ?? "null");
    if (typeof value?.text === "string" && Number.isFinite(value.timestamp)
      && Date.now() - value.timestamp < 24 * 60 * 60 * 1000) return value.text;
    if (value !== null) writeStorage(key, null);
  } catch {
    writeStorage(key, null);
  }
  return null;
}

function inline(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, index) => part.startsWith("`") && part.endsWith("`")
    ? <code key={index}>{part.slice(1, -1)}</code> : part);
}

function richText(line: string) {
  return line.split(/(\*\*.+?\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={index}>{inline(part.slice(2, -2))}</strong>
      : inline(part));
}

function feedbackMarkup(text: string) {
  const blocks: ReactNode[] = [];
  let items: ReactNode[] = [];
  let code: string[] | null = null;
  let number = 0;
  function flushItems() {
    if (items.length) blocks.push(<ol key={blocks.length}>{items}</ol>);
    items = [];
  }
  function flushCode() {
    if (code) blocks.push(<pre key={blocks.length}><code>{code.join("\n")}</code></pre>);
    code = null;
  }

  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (line.startsWith("```")) {
      if (code) flushCode();
      else { flushItems(); code = []; }
    } else if (code) {
      code.push(raw);
    } else if (line) {
      const item = line.match(/^(?:(\d+)[.)]|[-*•])\s+(.*)/);
      if (item) {
        items.push(<li key={items.length} value={item[1] ? ++number : undefined}>{richText(item[2])}</li>);
      } else {
        flushItems();
        const heading = /^\*\*[^*]+\*\*:?$/.test(line);
        if (heading) number = 0;
        blocks.push(<p key={blocks.length} className={heading ? "ai-heading" : undefined}>{richText(line)}</p>);
      }
    }
  }
  flushItems();
  flushCode();
  return <div className="feedback-content">{blocks}</div>;
}

const performance: Array<{ minimum: number; title: MessageKey; color: string }> = [
  { minimum: 90, title: "performanceExcellent", color: "#10b981" },
  { minimum: 80, title: "performanceVeryGood", color: "#3b82f6" },
  { minimum: 70, title: "performanceGood", color: "#8b5cf6" },
  { minimum: 60, title: "performanceFair", color: "#f59e0b" },
  { minimum: 0, title: "performanceKeepTrying", color: "#ef4444" },
];

export function Results({ session, language, onRestart }: {
  session: GameSession;
  language: Language;
  onRestart: () => void;
}) {
  const quiz = useMemo(() => quizData(session), [session]);
  const summary = useMemo(() => summarizeQuizForAI(quiz), [quiz]);
  const topics = useMemo(() => flexTopics(summary), [summary]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [retry, setRetry] = useState(0);
  const total = quiz.perQuestionDetails.length;
  const wrong = total - quiz.correctAnswers;
  const badge = performance.find(({ minimum }) => quiz.score >= minimum) ?? performance[4];
  const showGenerated = !summary.allClear && topics.length > 0;

  useEffect(() => {
    if (!showGenerated) return;
    const key = `ai_feedback_v5_${session.id}_${language}_${quiz.score}_${quiz.correctAnswers}`;
    const cached = feedbackCache(key);
    if (cached) {
      setFeedback({ text: cached });
      return;
    }

    const controller = new AbortController();
    setFeedback(null);
    async function load() {
      try {
        const response = await fetch("/api/groq", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: feedbackPrompt(quiz, language) }),
          signal: controller.signal,
        });
        const data: AIResponse = await response.json().catch(() => {
          throw new Error(t("aiInvalidServerResponse", language));
        });
        if (!response.ok) throw new Error(data.error || t("aiEndpointError", language));
        const advice = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!advice) throw new Error(t("aiEmptyResponse", language));
        const text = aiOpeningText(summary, language) + "\n\n" + sanitizeAIBody(advice, topics, language);
        if (controller.signal.aborted) return;
        writeStorage(key, JSON.stringify({ text, timestamp: Date.now() }));
        setFeedback({ text });
      } catch (error) {
        if (!controller.signal.aborted) {
          setFeedback({ error: error instanceof Error ? error.message : t("aiResponseError", language) });
        }
      }
    }
    void load();
    return () => controller.abort();
  }, [language, quiz, retry, session.id, showGenerated, summary, topics]);

  const fixedText = summary.allClear ? aiMasteryText(summary, language)
    : !showGenerated ? aiNoTopicsText(summary, language) : null;
  const share = language === "en"
    ? `I scored ${quiz.score}% in the MagicFlex CSS game! Can you beat my score?`
    : `Saya mendapat skor ${quiz.score}% di game CSS MagicFlex! Ayo coba kalahkan skorku!`;

  return (
    <GameDialog className="game-results" title={t("resultTitle", language)} actions={
      <>
        <DialogButton onClick={onRestart}>{t("playAgain", language)}</DialogButton>
        <DialogButton className="swal2-styled swal2-deny" onClick={() => window.location.assign("/")}>{t("backToHome", language)}</DialogButton>
      </>
    }>
      <div className="results-container">
        <div className="performance-badge" style={{
          color: badge.color,
          background: `linear-gradient(135deg, ${badge.color}20, ${badge.color}35)`,
        }}>
          {t(badge.title, language)} {t("yourScore", language)} {quiz.score}%
        </div>
        <section className="game-advice ai-feedback-container">
          <h3>{t(summary.allClear ? "aiNextStepsTitle" : "aiLearningAdvice", language)}</h3>
          {fixedText ? feedbackMarkup(fixedText)
            : feedback && "text" in feedback ? feedbackMarkup(feedback.text)
            : feedback && "error" in feedback ? (
              <>
                <p role="alert" className="text-red-700">{t("aiErrorTitle", language)} {feedback.error}</p>
                <button type="button" className="mt-3 rounded-lg bg-red-500 text-white font-bold px-4 py-2" onClick={() => setRetry((value) => value + 1)}>{t("tryAgain", language)}</button>
              </>
            ) : <p role="status">{t("sendingAiFeedback", language)}</p>}
        </section>
        <div className="player-info">
          <div className="player-row"><span className="player-label">{t("playerName", language)}</span><span className="player-value">{session.name}</span></div>
          <div className="player-row"><span className="player-label">{t("absenceNumber", language)}</span><span className="player-value">{session.absence}</span></div>
        </div>
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-value score-value">{quiz.score}%</div><div className="stat-label">{t("finalScore", language)}</div></div>
          <div className="stat-card"><div className="stat-value total-value">{total}</div><div className="stat-label">{t("totalQuestions", language)}</div></div>
          <div className="stat-card"><div className="stat-value correct-value">{quiz.correctAnswers}</div><div className="stat-label">{t("correctAnswers", language)}</div></div>
          <div className="stat-card"><div className="stat-value wrong-value">{wrong}</div><div className="stat-label">{t("wrongAnswers", language)}</div></div>
        </div>
        <div className="section-divider" />
        <a id="btn-share-results" className="game-share" href={"https://wa.me/?text=" + encodeURIComponent(share)}
          target="_blank" rel="noopener noreferrer">{t("shareToWhatsApp", language)}</a>
        {([true, false] as const).map((correct) => {
          const questions = quiz.perQuestionDetails.filter((question) => (question.status === "Benar") === correct);
          return (
            <section key={String(correct)} className="mb-3">
              <h3 className={`section-title ${correct ? "correct-title" : "wrong-title"}`}>
                {correct ? "✅" : "❌"} {t(correct ? "correctQuestions" : "wrongQuestions", language)} ({questions.length})
              </h3>
              {questions.length ? (
                <ul className="question-list">
                  {questions.map(({ soal, percobaan }) => (
                    <li className={`question-item ${correct ? "correct-item" : "wrong-item"}`} key={soal}>
                      <span className="question-icon" aria-hidden="true">{correct ? "✅" : "❌"}</span>
                      <span className="question-text" title={`${percobaan}×`}>{soal}</span>
                    </li>
                  ))}
                </ul>
              ) : <p className="empty-state">{t(correct ? "noCorrectAnswers" : "allQuestionsCorrect", language)}</p>}
            </section>
          );
        })}
      </div>
    </GameDialog>
  );
}
