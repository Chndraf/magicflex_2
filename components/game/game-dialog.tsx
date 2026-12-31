import { useEffect, useRef, type ReactNode } from "react";

export function GameDialog({ title, children, className = "" }: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const element = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = element.current;
    if (!dialog) return;
    dialog.showModal();
    return () => { dialog.close(); };
  }, []);

  return (
    <dialog ref={element} aria-labelledby="game-dialog-title"
      onCancel={(event) => event.preventDefault()} className={`game-dialog swal2-enhanced-popup ${className}`}>
      <h2 id="game-dialog-title" className="game-dialog-title">{title}</h2>
      {children}
    </dialog>
  );
}
