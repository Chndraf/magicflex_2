"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { browserLanguage, writeStorage } from "@/lib/browser";
import { boardsMatch, explainAnswer, parseAnswer } from "@/lib/css-answer";
import { duration, persistSession, restoreSession, secondsElapsed, startSession, syncProgress, type GameSession } from "@/lib/game-session";
import { levels } from "@/lib/levels";
import { getLevelInstruction, t } from "@/lib/translations";
import type { Language } from "@/lib/types";
import { Board } from "./board";
import { DialogButton, GameDialog } from "./game-dialog";
import { GameHeader } from "./game-header";
import { Instructions } from "./instructions";
import { Results } from "./results";

type Dialog = "empty" | "welcome" | "expired" | "completed" | "results" | "error" | "locked" | "clear" | "restart";

const advanceDelay = 1600;

export function Game() {
  const [language, setLanguage] = useState<Language>("id");
  const [session, setSession] = useState<GameSession | null>(null);
  const [remaining, setRemaining] = useState(duration);
  const [preview, setPreview] = useState<Record<string, string>>({});
  const [dialog, setDialog] = useState<Dialog>("empty");
  const [errors, setErrors] = useState<string[]>([]);
  const [tooltip, setTooltip] = useState<string | null>(null);
  const [advancing, setAdvancing] = useState(false);
  const current = useRef<GameSession | null>(null);
  const locale = useRef<Language>("id");
  const advanceTimer = useRef<number | undefined>(undefined);
  const board = useRef<HTMLDivElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const level = levels[session?.level ?? 0];
  const value = session?.drafts[level.name] ?? session?.answers[level.name] ?? "";
  const finalLevel = session?.level === levels.length - 1;
  const solvedHere = Boolean(session?.solved.includes(level.name));
  const playable = Boolean(session && session.elapsedAtFinish === null && dialog === "empty" && !advancing);

  const commit = useCallback((next: GameSession | null) => {
    current.current = next;
    persistSession(next);
    setSession(next);
  }, []);

  const finish = useCallback((active: GameSession) => {
    if (active.elapsedAtFinish !== null) return;
    window.clearTimeout(advanceTimer.current);
    setAdvancing(false);
    setTooltip(null);
    const completed = { ...active, elapsedAtFinish: secondsElapsed(active) };
    commit(completed);
    setRemaining(duration - completed.elapsedAtFinish);
    setDialog("results");
    void syncProgress(completed, locale.current);
  }, [commit]);

  const changeLocale = useCallback((next: Language, updateHash = false) => {
    locale.current = next;
    setLanguage(next);
    writeStorage("language", next);
    if (updateHash) window.history.replaceState(null, "", `#${next}`);
    document.documentElement.lang = next;
    document.title = t("pageTitle", next);
  }, []);

  useEffect(() => {
    const selected = browserLanguage(true);
    changeLocale(selected);
    const active = restoreSession();
    if (!active) {
      setDialog("welcome");
    } else {
      commit(active);
      const nowRemaining = duration - secondsElapsed(active);
      setRemaining(nowRemaining);
      setPreview(parseAnswer(active.answers[levels[active.level].name] ?? "", selected).declarations);
      if (active.elapsedAtFinish !== null) {
        setDialog("completed");
      } else if (active.solved.length === levels.length) {
        finish(active);
      } else if (nowRemaining === 0) {
        void syncProgress(active, selected, true);
        commit(null);
        setDialog("expired");
      }
    }

    const timer = window.setInterval(() => {
      const live = current.current;
      if (!live || live.elapsedAtFinish !== null) return;
      const seconds = duration - secondsElapsed(live);
      setRemaining(seconds);
      if (seconds === 0) finish(live);
    }, 250);
    const handleHash = () => changeLocale(browserLanguage(true));
    const handleLeave = () => {
      const live = current.current;
      if (!live || live.elapsedAtFinish !== null) return;
      const elapsed = secondsElapsed(live);
      const completed = live.solved.length === levels.length || elapsed === duration;
      if (completed) persistSession({ ...live, elapsedAtFinish: elapsed });
      void syncProgress(live, locale.current, !completed);
    };
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("pagehide", handleLeave);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(advanceTimer.current);
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("pagehide", handleLeave);
    };
  }, [changeLocale, commit, finish]);

  function restart() {
    const active = current.current;
    if (active && active.elapsedAtFinish === null) void syncProgress(active, language, true);
    commit(null);
    setRemaining(duration);
    setErrors([]);
    setTooltip(null);
    setPreview({});
    setDialog("welcome");
  }

  function begin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const inputs = new FormData(form);
    const name = String(inputs.get("name") ?? "").trim();
    const absence = String(inputs.get("absence") ?? "").trim();
    if (!name || !absence) {
      setErrors([t("nameAbsenceRequired", language)]);
      return;
    }
    commit(startSession(name, absence));
    setErrors([]);
    setDialog("empty");
    window.requestAnimationFrame(() => editor.current?.focus({ preventScroll: true }));
  }

  function updateDraft(next: string) {
    const active = current.current;
    if (!active || !playable) return;
    commit({ ...active, drafts: { ...active.drafts, [level.name]: next } });
  }

  function moveTo(next: number, active: GameSession) {
    const target = levels[next];
    commit({ ...active, level: next });
    setPreview(parseAnswer(active.answers[target.name] ?? "", language).declarations);
    setTooltip(null);
    editor.current?.focus({ preventScroll: true });
  }

  function jump(next: number) {
    const active = current.current;
    if (!active || !playable || next === active.level || !levels[next]) return;
    if (next > active.level && !levels.slice(active.level, next).every(({ name }) => active.solved.includes(name))) {
      setDialog("locked");
      return;
    }
    moveTo(next, active);
  }

  function cast(advance: boolean) {
    const active = current.current;
    if (!active || !playable || !board.current) return;
    if (secondsElapsed(active) === duration) {
      finish(active);
      return;
    }

    setTooltip(null);
    const checked = parseAnswer(value, language);
    const balls = board.current.querySelectorAll<HTMLElement>(".ball");
    const origins = Array.from(balls, (ball) => [ball.offsetLeft, ball.offsetTop]);
    flushSync(() => { setPreview(checked.declarations); });

    // Animate only the visual movement. Validation reads the final layout immediately.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      balls.forEach((ball, index) => {
        const x = origins[index][0] - ball.offsetLeft;
        const y = origins[index][1] - ball.offsetTop;
        if (x || y) ball.animate([{ translate: `${x}px ${y}px` }, { translate: "0 0" }], { duration: 250, easing: "ease" });
      });
    }
    const correct = value.trim() !== "" && !checked.syntax.length && boardsMatch(board.current);
    const increment = !advance || !active.tries[level.name] || active.answers[level.name] !== value;
    const next = {
      ...active,
      answers: { ...active.answers, [level.name]: value },
      solved: correct ? [...new Set([...active.solved, level.name])] : active.solved.filter((id) => id !== level.name),
      tries: { ...active.tries, [level.name]: (active.tries[level.name] ?? 0) + Number(increment) },
    };
    commit(next);
    if (!correct) {
      setErrors(value.trim() ? explainAnswer(checked, level, language) : []);
      setDialog("error");
    }
    if (!correct || !advance || !finalLevel) void syncProgress(next, language);
    if (!correct || !advance) return;

    setAdvancing(true);
    advanceTimer.current = window.setTimeout(() => {
      setAdvancing(false);
      if (finalLevel) finish(next);
      else moveTo(next.level + 1, next);
    }, advanceDelay);
  }

  function clearAnswer() {
    const active = current.current;
    if (!active) return;
    const drafts = { ...active.drafts, [level.name]: "" };
    const answers = { ...active.answers, [level.name]: "" };
    const next = { ...active, drafts, answers, solved: active.solved.filter((id) => id !== level.name) };
    commit(next);
    setPreview({});
    setTooltip(null);
    setDialog("empty");
    void syncProgress(next, language);
    window.requestAnimationFrame(() => editor.current?.focus({ preventScroll: true }));
  }

  function insertProperty(property: string, sample: string) {
    setTooltip(null);
    const lines = value.split("\n");
    const index = lines.findIndex((line) => line.split(":")[0].trim() === property);
    if (index < 0) lines.push(`${property}: ${sample};`);
    else lines[index] = `${property}: ${sample};`;
    updateDraft(lines.join("\n").trimStart());
    editor.current?.focus({ preventScroll: true });
  }

  const answer = dialog === "error" && value.trim() ? parseAnswer(value, language) : null;
  const missing = answer
    ? Object.keys(level.style).filter((key) => !answer.declarations[key])
    : [];
  const emptyAnswer = dialog === "error" && !value.trim();
  const shortDialog = dialog === "locked" || dialog === "clear" || dialog === "restart" || dialog === "error";
  const close = () => {
    setDialog("empty");
    if (dialog === "error") window.requestAnimationFrame(() => editor.current?.focus({ preventScroll: true }));
  };

  return (
    <div className="game-shell text-on-surface flex flex-col h-screen overflow-hidden">
      <GameHeader language={language} seconds={remaining} onLanguage={(next) => { setTooltip(null); changeLocale(next, true); }}
        onRestart={() => setDialog("restart")} locked={!playable} started={!!session} />
      <main className="game-main flex flex-1 flex-col md:flex-row overflow-hidden relative">
        <div className="game-sidebar w-full md:w-[450px] md:min-w-[380px] wood-texture p-4 md:p-6 flex flex-col h-auto md:h-full border-r border-outline-variant/30 shadow-2xl z-20 gap-4 md:gap-6 overflow-y-auto">
          <div className="flex flex-col border-b border-outline-variant/30 pb-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-headline-lg text-sm text-secondary uppercase tracking-widest">{t("level", language)}</h2>
              <div className="flex items-center gap-2">
                <button type="button" className="arrow left text-secondary hover:text-white font-bold" id="prevBtn"
                  aria-label={language === "en" ? "Previous mission" : "Misi sebelumnya"}
                  disabled={!playable || !session?.level} onClick={() => jump((session?.level ?? 0) - 1)}>‹</button>
                <span className="text-xs text-on-surface-variant font-bold" id="level-indicator">
                  {t("mission", language)} {(session?.level ?? 0) + 1} {t("of", language)} {levels.length}
                </span>
                <button type="button" className="arrow right text-secondary hover:text-white font-bold" id="nextBtn"
                  aria-label={t("nextQuestion", language)} disabled={!playable || finalLevel} onClick={() => cast(true)}>›</button>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-2" id="progressGrid">
              {session && levels.map(({ name }, index) => (
                <button type="button" key={name} className={`progress-dot${session?.solved.includes(name) ? " solved" : ""}${index === (session?.level ?? 0) ? " current" : ""}`}
                  data-level={index} aria-current={index === (session?.level ?? 0) ? "step" : undefined}
                  disabled={!playable} onClick={() => jump(index)}>{index + 1}</button>
              ))}
            </div>
          </div>

          <div className="flex flex-col border-b border-outline-variant/30 pb-4 h-auto flex-shrink-0">
            <h2 id="level-counter" className="font-headline-lg text-lg text-secondary mb-3">{t("mission", language)} {(session?.level ?? 0) + 1}</h2>
            <Instructions key={session ? level.name : "intro"} html={session ? getLevelInstruction(level, language) : ""} language={language} tooltip={tooltip}
              onTooltip={setTooltip} onInsert={insertProperty} />
          </div>

          <div id="editor" className={`glass-panel rounded-xl p-4 md:p-5 flex flex-col font-mono text-lg${dialog === "error" ? " animated shake" : ""}`}>
            <div className="flex justify-between items-center mb-4 border-b border-outline-variant/50 pb-2">
              <label htmlFor="code" className="text-secondary font-bold text-sm tracking-widest uppercase">{t("editorTitle", language)}</label>
              <div className="flex items-center gap-3">
                <button type="button" id="clearCodeBtn"
                  className="bg-surface-bright hover:bg-surface-container-highest text-on-surface px-3 py-1.5 rounded-lg font-bold transition-all text-xs border border-outline-variant/50"
                  disabled={!playable} onClick={() => setDialog("clear")}>{t("clearCode", language)}</button>
                <button type="button" id="next"
                  className={`bg-primary-container text-on-primary-container px-5 py-1.5 rounded-lg font-bold hover:bg-primary transition-all shadow-lg text-xs border border-primary/30${solvedHere ? " animated animation" : ""}`}
                  disabled={!playable} onClick={() => cast(false)}>{t("runCode", language)}</button>
              </div>
            </div>
            <div className="flex-1 relative overflow-y-auto text-sm">
              <div className="pl-2 text-on-surface">
                <pre id="before" className="text-on-surface-variant">{session && level.before}</pre>
                <textarea id="code" ref={editor} style={{ height: 14 + 20 * Object.keys(level.style).length }}
                  value={value} onChange={(event) => updateDraft(event.currentTarget.value)} readOnly={!playable}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && (event.ctrlKey || event.shiftKey)) {
                      event.preventDefault();
                      cast(true);
                    }
                  }}
                  placeholder={t("codePlaceholder", language)} autoCapitalize="none" spellCheck={false}
                  className="code-input w-full rounded px-2 py-1 text-sm font-mono mt-1" />
                <pre id="after" className="text-on-surface-variant">{session && level.after}</pre>
              </div>
            </div>
          </div>

          <button type="button" id="nextLevelBtn"
            className="w-full mt-2 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm tracking-wide uppercase transition-all duration-300 border border-secondary-container/40 bg-gradient-to-r from-primary-container/80 to-primary-container text-on-primary-container hover:from-primary hover:to-primary hover:text-on-primary hover:shadow-[0_0_25px_rgba(125,78,250,0.5)] hover:-translate-y-0.5 active:scale-[0.98]"
            onClick={() => cast(true)} disabled={!playable}>
            <span className="material-symbols-outlined text-lg" aria-hidden="true">{finalLevel ? "flag" : "arrow_forward"}</span>
            <span>{t(finalLevel ? "finish" : "nextQuestion", language)}</span>
          </button>
        </div>
        <Board started={!!session} level={level} preview={preview} advancing={advancing} boardRef={board} />
      </main>

      {advancing && (
        <GameDialog icon="success" title={t("correctTitle", language)} duration={advanceDelay}>
          <p>{t("correctText", language)}</p>
        </GameDialog>
      )}

      {dialog === "welcome" && (
        <GameDialog title={t("welcomeTitle", language)} actions={
          <DialogButton type="submit" form="game-welcome">{t("startGame", language)}</DialogButton>
        }>
          <form id="game-welcome" onSubmit={begin} noValidate>
            <input className="swal2-input" name="name" aria-label={t("namePrompt", language)}
              placeholder={t("namePlaceholder", language)} required maxLength={120} autoFocus />
            <input className="swal2-input" name="absence" aria-label={t("absencePrompt", language)}
              placeholder={t("absencePlaceholder", language)} required maxLength={40} inputMode="numeric" />
            {errors.length > 0 && <p role="alert" className="mt-4">{errors[0]}</p>}
          </form>
        </GameDialog>
      )}
      {dialog === "expired" && (
        <GameDialog icon="warning" title={t("timeoutTitle", language)} actions={
          <DialogButton onClick={restart}>{t("restart", language)}</DialogButton>
        }>
          <div dangerouslySetInnerHTML={{ __html: t("timeoutText", language) }} />
        </GameDialog>
      )}
      {dialog === "completed" && (
        <GameDialog icon="success" title={t("gameAlreadyCompleted", language)} actions={
          <>
            <DialogButton onClick={restart}>{t("playAgain", language)}</DialogButton>
            <DialogButton cancel onClick={() => setDialog("results")}>{t("resultTitle", language)}</DialogButton>
            <DialogButton className="swal2-styled swal2-deny" onClick={() => window.location.assign("/")}>{t("backToHome", language)}</DialogButton>
          </>
        }>
          <p>{t("gameAlreadyCompletedText", language)}</p>
        </GameDialog>
      )}
      {shortDialog && (
        <GameDialog icon={dialog === "error" ? "error" : "warning"} onDismiss={close}
          className={dialog === "error" && !emptyAnswer ? "game-error" : ""}
          title={emptyAnswer ? t("emptyCodeTitle", language) : t(dialog === "error" ? "incorrectTitle" : dialog === "locked"
            ? "cannotAdvanceTitle" : dialog === "clear" ? "clearCodeTitle" : "resetWarningTitle", language)}
          actions={
            <>
              {dialog === "clear" && <DialogButton onClick={clearAnswer}>{t("confirmClear", language)}</DialogButton>}
              {dialog === "restart" && <DialogButton onClick={restart}>{t("confirmReset", language)}</DialogButton>}
              <DialogButton cancel={dialog === "clear" || dialog === "restart"} onClick={close}>
                {dialog === "error" ? t(emptyAnswer ? "tryCode" : "fixCode", language) : dialog === "locked" ? "OK" : t("cancel", language)}
              </DialogButton>
            </>
          }>
          {emptyAnswer ? (
            <>
              <p className="text-[0.95em]">{t("emptyCodeText", language)}</p>
              <p className="text-[0.85em] text-slate-400 mt-2">{t("emptyCodeHint", language)}</p>
            </>
          ) : dialog === "error" ? (
            <div className="game-error-body">
              <p className="game-error-count">{t("issuesFound", language)} <strong className="text-red-400">{errors.length}</strong> {t("issuesSuffix", language)}</p>
              <ul className="game-error-list">
                {errors.map((message, index) => {
                  const syntax = message.match(/^“(.+)” (.+)$/);
                  return <li key={index}>{syntax ? <>⚠️ <code>{syntax[1]}</code> {syntax[2]}</> : message}</li>;
                })}
              </ul>
              {missing.length > 0 && <div className="game-hint">
                <strong>{t("hint", language)}</strong>{t("tryAdding", language)} {missing.join(", ")}
              </div>}
            </div>
          ) : dialog === "locked" ? <div dangerouslySetInnerHTML={{ __html: t("cannotAdvanceText", language) }} />
            : <p>{t(dialog === "clear" ? "clearCodeText" : "resetWarningText", language)}</p>}
        </GameDialog>
      )}
      {dialog === "results" && session && <Results session={session} language={language} onRestart={restart} />}
    </div>
  );
}
