"use client";

import { useEffect, useRef } from "react";

export default function AdminDialog({
  title,
  message,
  closeLabel,
  onClose,
  confirmLabel,
  cancelLabel,
  onConfirm,
  variant = "info",
}: {
  title: string;
  message: string;
  closeLabel: string;
  onClose: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  variant?: "info" | "danger";
}) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isDanger = variant === "danger";

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/75 p-4 print:hidden"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-dialog-title"
        aria-describedby="admin-dialog-message"
        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111622] p-5 text-white shadow-2xl sm:p-6"
      >
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className={`grid size-10 shrink-0 place-items-center rounded-full ${isDanger ? "bg-rose-400/10 text-rose-300" : "bg-amber-400/10 text-amber-300"}`}
          >
            <i className={`pi ${isDanger ? "pi-exclamation-triangle" : "pi-info-circle"}`} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="admin-dialog-title" className="font-achiko text-base font-bold">
              {title}
            </h2>
            <p id="admin-dialog-message" className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-white/70">
              {message}
            </p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          {onConfirm && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-white/75 hover:bg-white/5"
            >
              {cancelLabel}
            </button>
          )}
          <button
            ref={closeButton}
            type="button"
            onClick={onConfirm ?? onClose}
            className={`rounded-lg px-4 py-2 text-xs font-bold ${isDanger && onConfirm ? "bg-rose-400 text-black hover:bg-rose-300" : "bg-amber-400 text-black hover:bg-amber-300"}`}
          >
            {onConfirm ? confirmLabel : closeLabel}
          </button>
        </div>
      </section>
    </div>
  );
}
