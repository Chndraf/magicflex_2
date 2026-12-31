import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type Icon = "warning" | "error" | "success";

function DialogIcon({ icon }: { icon: Icon }) {
  return (
    <div className={`swal2-icon swal2-${icon} swal2-icon-show`} aria-hidden="true">
      {icon === "warning" && <div className="swal2-icon-content">!</div>}
      {icon === "error" && (
        <span className="swal2-x-mark">
          <span className="swal2-x-mark-line-left" />
          <span className="swal2-x-mark-line-right" />
        </span>
      )}
      {icon === "success" && (
        <>
          <span className="swal2-success-line-tip" />
          <span className="swal2-success-line-long" />
          <div className="swal2-success-ring" />
        </>
      )}
    </div>
  );
}

export function DialogButton({ cancel, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { cancel?: boolean }) {
  return <button type="button" className={cancel ? "swal2-styled swal2-cancel game-secondary" : "swal2-styled swal2-confirm game-confirm"} {...props} />;
}

// Use the original SweetAlert2 theme while keeping form state and focus in React.
export function GameDialog({ title, children, icon, actions, onDismiss, className = "", duration }: {
  title: string;
  children: ReactNode;
  icon?: Icon;
  actions?: ReactNode;
  onDismiss?: () => void;
  className?: string;
  duration?: number;
}) {
  const element = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = element.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={element} aria-labelledby="game-dialog-title" className="game-dialog"
      onCancel={(event) => { event.preventDefault(); onDismiss?.(); }}>
      <div className="swal2-container swal2-center swal2-backdrop-show"
        onClick={(event) => { if (event.target === event.currentTarget) onDismiss?.(); }}>
        <div className={`swal2-popup swal2-modal swal2-show ${className}`}>
          {icon && <DialogIcon icon={icon} />}
          <h2 id="game-dialog-title" className="swal2-title">{title}</h2>
          <div className="swal2-html-container">{children}</div>
          {actions && <div className="swal2-actions">{actions}</div>}
          {duration && (
            <div className="swal2-timer-progress-bar-container" aria-hidden="true">
              <div className="swal2-timer-progress-bar" style={{ animationDuration: `${duration}ms` }} />
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
