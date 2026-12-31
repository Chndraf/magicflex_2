import type { CSSProperties, Ref } from "react";
import { toFlexStyle } from "@/lib/css-answer";
import type { Level } from "@/lib/types";

const colors: Record<string, string> = { g: "green", r: "red", y: "yellow", b: "blue" };

export function Board({ started, level, preview, advancing, boardRef }: {
  started: boolean;
  level: Level;
  preview: Record<string, string>;
  advancing: boolean;
  boardRef: Ref<HTMLDivElement>;
}) {
  function layer(kind: "ball" | "portal", style: CSSProperties) {
    const id = kind === "ball" ? "pond" : "background";
    const configuredClass = level.classes?.["#pond, #background"] ?? "";
    const position = level.selector?.match(/nth-child\((\d+)\)/)?.[1];
    const colorTarget = level.selector?.match(/\.(\w+)$/)?.[1];
    return (
      <div id={id} className={`${kind === "ball" ? "pond" : "background"} ${configuredClass}`} style={level.selector ? undefined : style}>
        {started && Array.from(level.board, (code, index) => {
          const color = colors[code];
          const targeted = Number(position) === index + 1 || colorTarget === color;
          return (
            <div
              key={index}
              className={`${kind} ${color}${kind === "ball" && advancing ? " animated bounceOutUp" : ""}`}
              data-color={color}
              style={{ animationDelay: `${index * 0.08}s`, ...(targeted ? style : {}) }}
            >
              <div className={kind === "ball" ? "bg animated pulse infinite" : "bg"} />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="game-workspace flex-1 relative bg-[#1c1427] overflow-hidden flex items-center justify-center p-3 md:p-6 lg:p-12">
      <img alt="" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-screen" src="/images/bg.png" />
      <div className="board-wrapper w-full max-w-[min(100%,calc(100vh-160px))] aspect-square relative">
        <div className="glass-panel w-full h-full rounded-xl relative overflow-hidden" id="board" ref={boardRef}>
          {layer("ball", toFlexStyle(preview))}
          {layer("portal", toFlexStyle(level.style))}
        </div>
      </div>
    </div>
  );
}
