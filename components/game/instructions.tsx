import { Fragment, createElement, useLayoutEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { docs } from "@/lib/docs";
import type { Language } from "@/lib/types";

function decode(value: string) {
  return value.replace(/&lt;|&gt;|&amp;|&quot;|&#39;/g, (entity) =>
    ({ "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"', "&#39;": "'" }[entity] ?? entity));
}

// The bundled lessons use a small set of markup tags and contain no remote HTML.
function lessonMarkup(html: string, code: (text: string) => ReactNode): ReactNode[] {
  const stack: Array<{ tag: string; children: ReactNode[] }> = [{ tag: "", children: [] }];
  const tokens = html.split(/(<\/?(?:p|ul|li|strong)>|<code>[^<]*<\/code>)/g);
  for (const [index, token] of tokens.entries()) {
    const current = stack[stack.length - 1];
    if (!token) continue;
    if (token.startsWith("<code>")) {
      current.children.push(<Fragment key={index}>{code(decode(token.slice(6, -7)))}</Fragment>);
    } else if (token.startsWith("</") && stack.length > 1) {
      const closed = stack.pop()!;
      stack[stack.length - 1].children.push(createElement(closed.tag, { key: index }, closed.children));
    } else if (/^<(p|ul|li|strong)>$/.test(token)) {
      stack.push({ tag: token.slice(1, -1), children: [] });
    } else {
      current.children.push(decode(token));
    }
  }
  return stack[0].children;
}

export function Instructions({ html, language, tooltip, onTooltip, onInsert }: {
  html: string;
  language: Language;
  tooltip: string | null;
  onTooltip: (property: string | null) => void;
  onInsert: (property: string, value: string) => void;
}) {
  const trigger = useRef<HTMLButtonElement | null>(null);
  const panel = useRef<HTMLElement | null>(null);
  const explanation = tooltip && Object.hasOwn(docs, tooltip) ? docs[tooltip][language] : null;
  useLayoutEffect(() => {
    const anchor = trigger.current;
    const help = panel.current;
    if (!anchor || !help || !tooltip) return;

    // The sidebar scrolls independently of the page. Keep the examples next to the keyword.
    const position = () => {
      const rect = anchor.querySelector("code")!.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom - 22;
      const above = help.offsetHeight > spaceBelow && rect.top > spaceBelow;
      const top = above ? rect.top - help.offsetHeight - 10 : rect.bottom + 10;
      help.classList.toggle("above", above);
      help.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - help.offsetWidth - 12))}px`;
      help.style.top = `${Math.max(12, Math.min(top, window.innerHeight - help.offsetHeight - 12))}px`;
    };
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !anchor.contains(event.target) && !help.contains(event.target)) onTooltip(null);
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onTooltip(null);
        anchor.focus({ preventScroll: true });
      }
    };

    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", keyboard);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", keyboard);
    };
  }, [tooltip, onTooltip, language]);

  return (
    <div className="text-on-surface-variant font-body-md space-y-4 text-sm" id="instructions">
      {lessonMarkup(html, (label) => Object.hasOwn(docs, label) ? (
        <button type="button" className="instruction-property" aria-expanded={tooltip === label}
          onClick={(event) => {
            const active = trigger.current === event.currentTarget && tooltip === label;
            trigger.current = event.currentTarget;
            onTooltip(active ? null : label);
          }}>
          <code className="help">{label}</code>
        </button>
      ) : <code>{label}</code>)}
      {tooltip && explanation && createPortal(
        <aside ref={panel} className="tooltip inline-property-tooltip" aria-label={tooltip}>
          {lessonMarkup(explanation, (label) => {
            const value = label.split(" ")[0];
            if (Object.hasOwn(docs, value)) return <code>{label}</code>;
            return <button type="button" onClick={() => {
              onInsert(tooltip, value === "<integer>" ? "0" : value === "<flex-direction>" ? "row nowrap" : value);
            }}><code>{label}</code></button>;
          })}
        </aside>, document.body
      )}
    </div>
  );
}
