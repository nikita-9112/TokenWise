
import type { ReactNode } from "react";

interface WorkloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function WorkloadModal({
  isOpen,
  onClose,
  children,
}: WorkloadModalProps) {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 transition-opacity ${
        isOpen
          ? "visible opacity-100"
          : "invisible pointer-events-none opacity-0"
      }`}
      onClick={onClose}
      aria-hidden={!isOpen}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Fixed close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-600 shadow-sm transition hover:bg-slate-200"
          aria-label="Close modal"
          tabIndex={isOpen ? 0 : -1}
        >
          &times;
        </button>

        {/* Scrollable form content */}
        <div className="overflow-y-auto p-5 sm:p-7">
          {children}
        </div>
      </div>
    </div>
  );
}
