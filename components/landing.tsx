"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { browserLanguage, writeStorage } from "@/lib/browser";
import { dashboardTranslations } from "@/lib/landing-copy";
import type { Language } from "@/lib/types";
import { LandingFooter, LandingHeader, LandingLessons, LandingMain } from "./landing-content";
import { LandingContext, type QuizAnswer } from "./landing-state";

export function Landing() {
  const [language, setLanguage] = useState<Language>("id");
  const [section, setSection] = useState("home");
  const [indicator, setIndicator] = useState<CSSProperties>({});
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Partial<Record<string, QuizAnswer>>>({});
  const trigger = useRef<HTMLElement | null>(null);
  const feedbackTimers = useRef(new Map<string, number>());

  useEffect(() => {
    const saved = browserLanguage();
    setLanguage(saved);
    document.documentElement.lang = saved;
    document.title = dashboardTranslations[saved].title;
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setSection(entry.target.id);
      }
    }, { rootMargin: "-25% 0px -55% 0px" });
    for (const section of document.querySelectorAll(".landing-page main > section")) observer.observe(section);

    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("scroll-visible");
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    for (const element of document.querySelectorAll(".landing-page .scroll-hidden, .landing-page .scroll-hidden-scale")) {
      reveal.observe(element);
    }
    return () => {
      observer.disconnect();
      reveal.disconnect();
    };
  }, []);

  useEffect(() => {
    const link = document.querySelector<HTMLElement>(`#main-nav a[href="#${section}"]`);
    if (!link) return;
    const measure = () => setIndicator({ left: link.offsetLeft, width: link.offsetWidth });
    const resize = new ResizeObserver(measure);
    resize.observe(link);
    if (link.parentElement) resize.observe(link.parentElement);
    measure();
    return () => resize.disconnect();
  }, [section, language]);

  useEffect(() => {
    const timers = feedbackTimers.current;
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  useEffect(() => {
    if (!activeLesson) {
      trigger.current?.focus({ preventScroll: true });
      trigger.current = null;
      return;
    }
    const dialog = document.getElementById(`modal-${activeLesson}`);
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.querySelector<HTMLElement>(".close")?.focus();
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveLesson(null);
      if (event.key !== "Tab" || !dialog) return;
      const controls = Array.from(dialog.querySelectorAll<HTMLElement>(
        "button:not([disabled]), a[href], input:not([disabled]), iframe, [tabindex='0']",
      )).filter((control) => control.getClientRects().length > 0);
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeLesson]);

  function selectLanguage(next: Language) {
    setLanguage(next);
    writeStorage("language", next);
    document.documentElement.lang = next;
    document.title = dashboardTranslations[next].title;
  }

  function answerQuiz(lesson: string, value: string) {
    const timers = feedbackTimers.current;
    window.clearTimeout(timers.get(lesson));
    setAnswers((previous) => ({ ...previous, [lesson]: { value, revealed: false } }));
    timers.set(lesson, window.setTimeout(() => {
      setAnswers((previous) => ({ ...previous, [lesson]: { value, revealed: true } }));
      timers.delete(lesson);
    }, 1000));
  }

  const dictionary: Record<string, string> = dashboardTranslations[language].texts;
  return (
    <LandingContext.Provider value={{
      language,
      setLanguage: selectLanguage,
      copy: (key) => dictionary[key] ?? key,
      section,
      setSection,
      indicator,
      activeLesson,
      openLesson: (lesson, source) => {
        trigger.current = source;
        setActiveLesson(lesson);
      },
      closeLesson: () => setActiveLesson(null),
      answers,
      answerQuiz,
    }}>
      <div className="landing-page bg-background text-on-background font-body-md min-h-screen">
        <div inert={activeLesson !== null}>
          <LandingHeader />
          <LandingMain />
          <LandingFooter />
        </div>
        <LandingLessons />
      </div>
    </LandingContext.Provider>
  );
}
