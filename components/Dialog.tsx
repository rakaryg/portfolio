"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Info, X } from "lucide-react";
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

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#10243a]/50 z-50"
          />

          {/* Classic Web 2.0 Window Dialog */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.12, ease: "easeOut" }}
              className="bg-white border-2 border-[#1c5796] rounded-[5px] shadow-[0_10px_28px_rgba(12,30,52,0.42)] max-w-md w-full overflow-hidden pointer-events-auto"
            >
              {/* Title Bar */}
              <div className="web2-gloss-blue flex items-center justify-between px-3.5 py-2 border-b text-white">
                <h3
                  id={titleId}
                  className="text-[14px] font-bold font-heading tracking-wide"
                >
                  {title || "Information"}
                </h3>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dialog"
                  className="w-6 h-6 rounded-[3px] border border-white/40 bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </div>

              {/* Content */}
              <div className="p-4 bg-white flex items-start gap-3 text-[13px] text-[#1f2d3d] leading-relaxed">
                <div
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full bg-[#e6f0fa] border border-[#a8c5e2] flex items-center justify-center text-[#1c5796] shrink-0 mt-0.5"
                >
                  <Info size={16} />
                </div>
                <div className="pt-1">{children}</div>
              </div>

              {/* Footer */}
              <div className="px-4 py-2.5 border-t border-[#c5d3e2] bg-[#eef3f8] flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="web2-gloss-green px-4 py-1.5 text-[12px] font-bold rounded-[4px] cursor-pointer"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
