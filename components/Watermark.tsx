'use client';

export default function Watermark() {
  return (
    <div className="absolute bottom-4 right-4 flex items-center gap-2 pointer-events-none">
      <div className="w-6 h-6 rounded bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center">
        <span className="text-[10px] font-bold text-[var(--accent)]">A</span>
      </div>
      <span className="text-[10px] text-[var(--text-dim)] font-medium">AquaSync Prototype</span>
    </div>
  );
}