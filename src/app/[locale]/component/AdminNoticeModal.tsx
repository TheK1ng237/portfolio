"use client";

import { useEffect } from "react";

export default function AdminNoticeModal({
  title,
  message,
  closeLabel,
  onClose,
}: {
  title: string;
  message: string;
  closeLabel: string;
  onClose: () => void;
}) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 print:hidden"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-notice-title"
        className="w-full max-w-md border border-white/15 bg-[#121622] p-6 text-white shadow-2xl"
      >
        <h2 id="admin-notice-title" className="font-achiko text-lg font-bold text-[#ffc82c]">
          {title}
        </h2>
        <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-white/80">{message}</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 border border-[#ffc82c]/70 px-4 py-2 text-sm font-bold text-[#ffc82c] hover:bg-[#ffc82c] hover:text-[#0b0d18]"
        >
          {closeLabel}
        </button>
      </section>
    </div>
  );
}
