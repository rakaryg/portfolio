"use client";

import React, { useEffect, useId } from "react";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Dialog({
  open,
  onClose,
  title,
  children,
}: DialogProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/45 z-50"
        aria-hidden="true"
      />

      {/* Facebox-style Modal (2007) */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="p-2 bg-black/35 rounded-[6px] max-w-md w-full pointer-events-auto shadow-[0_6px_22px_rgba(0,0,0,0.35)]">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="bg-white border border-[#8c897f] overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-2.5 bg-[#f3f2ec] border-b border-[#d5d2c7] flex items-center justify-between gap-3">
              <h3
                id={titleId}
                className="text-[15px] font-bold font-heading text-[#222222]"
              >
                {title || "Information"}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="text-[11px] text-[#1a4e8a] hover:text-[#006600] underline cursor-pointer"
              >
                [close]
              </button>
            </div>

            {/* Content */}
            <div className="px-4 py-4 text-[13px] text-[#222222] leading-relaxed">
              {children}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 bg-[#f7f6f0] border-t border-[#e0ddd4] flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="classic-btn-green px-3.5 py-1 text-[12px] font-bold rounded-[2px] cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
