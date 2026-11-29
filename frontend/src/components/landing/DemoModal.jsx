import React from "react";

export default function DemoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xl border border-surface-container-highest">
        <div className="flex items-center justify-between px-space-lg py-space-sm bg-primary text-on-primary">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">play_circle</span>
            <span className="font-headline-sm text-body-md font-semibold">
              FarmEase Interactive Walkthrough Demo
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 transition text-white cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div className="p-4 bg-black">
          <video
            className="w-full rounded-lg shadow max-h-[70vh] object-cover"
            controls
            autoPlay
            playsInline
          >
            <source src="/assets/hero-720p.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  );
}
