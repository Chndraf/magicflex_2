import type { Language } from "@/lib/types";
import { t } from "@/lib/translations";

export function GameHeader({ started, language, seconds, onLanguage, onRestart, locked }: {
  started: boolean;
  language: Language;
  seconds: number;
  onLanguage: (language: Language) => void;
  onRestart: () => void;
  locked: boolean;
}) {
  const timer = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  function languages(mobile: boolean) {
    return (
      <div className="flex items-center glass-panel p-1 rounded-full border border-secondary-container/30"
        role="group" aria-label={t("languageLabel", language)}>
        {(["id", "en"] as const).map((option) => (
          <button type="button" key={option} aria-pressed={language === option}
            className={`language-button px-3 py-1 rounded-full font-semibold transition-colors ${mobile ? "text-xs" : "text-sm"} ${!started ? "" : language === option ? "bg-primary-container text-on-primary-container" : "text-on-surface-variant"}`}
            onClick={() => onLanguage(option)}>{option.toUpperCase()}</button>
        ))}
      </div>
    );
  }
  function back(mobile: boolean) {
    return (
      <a href="/" className="flex shrink-0 items-center transition-colors" aria-label={t("navHome", language)}>
        <span className={`material-symbols-outlined ${mobile ? "text-xl text-on-surface-variant hover:text-secondary" : "text-secondary"}`} aria-hidden="true">arrow_back</span>
      </a>
    );
  }
  function restart(mobile: boolean) {
    return (
      <button type="button" className={`flex items-center bg-surface-bright/50 hover:bg-surface-variant transition-all rounded-full border border-outline-variant/30 font-semibold cursor-pointer ${mobile ? "gap-1 px-3 py-1 text-xs" : "gap-2 px-4 py-2 text-sm duration-300 hover:-translate-y-0.5"}`}
        onClick={onRestart} disabled={locked}>
        <span className={`material-symbols-outlined ${mobile ? "text-xs" : "text-sm"}`} aria-hidden="true">replay</span>
        <span>{!started && mobile && language === "id" ? "Mulai Baru" : t("restartGame", language)}</span>
      </button>
    );
  }
  return (
    <>
      <nav className="hidden lg:flex justify-between items-center px-margin-desktop py-2 w-full bg-surface border-b border-outline-variant shadow-md z-50">
        <div className="flex items-center gap-1">
          {back(false)}
          <img src="/images/logo.svg" alt="" width={60} height={60} className="opacity-90 py-2" />
          <span className="font-headline-lg text-headline-lg font-bold text-secondary">MagicFlex</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-full border border-secondary-container/30">
            <span className="material-symbols-outlined text-secondary" aria-hidden="true">hourglass_empty</span>
            <span className="font-body-md text-on-surface font-bold timer-display" id="timer">{timer}</span>
          </div>
          <div className="flex items-center gap-3">{languages(false)}{restart(false)}</div>
        </div>
      </nav>
      <nav className="flex lg:hidden flex-col gap-2 px-3 py-2 w-full bg-surface border-b border-outline-variant shadow-md z-50 sticky top-0">
        <div className="flex items-center justify-between">
          {back(true)}
          <div className="flex min-w-0 items-center gap-1.5">
            <img src="/images/logo.svg" alt="" width={20} height={20} className="shrink-0 opacity-90" />
            <span className="truncate font-headline-lg text-sm font-bold text-secondary">MagicFlex</span>
          </div>
          <div className="flex shrink-0 items-center gap-1 glass-panel px-2 py-1 rounded-full border border-secondary-container/30">
            <span className="material-symbols-outlined text-secondary text-xs" aria-hidden="true">hourglass_empty</span>
            <span className="font-body-md text-on-surface font-bold text-xs timer-display" id="timer-mobile">{timer}</span>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">{languages(true)}{restart(true)}</div>
      </nav>
    </>
  );
}
