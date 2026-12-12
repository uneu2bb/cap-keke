"use client";

import { X } from "lucide-react";

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export default function LuxuryModal({ open, title, onClose, children, footer }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60" onClick={onClose}>
      <div
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-gradient-to-l from-[#004D50] via-[#087D7D] to-[#007A7D] text-white px-5 py-4 flex items-center justify-between border-b border-[#C5A45A]/40">
          <span className="absolute top-0 right-5 left-5 h-[2px] bg-gradient-to-l from-transparent via-[#D7BD7B] to-transparent" aria-hidden="true" />
          <h3 className="font-bold">{title}</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 space-y-4">{children}</div>
        {footer && <div className="px-5 pb-5 flex gap-2">{footer}</div>}
      </div>
    </div>
  );
}
