'use client';

import { Database, AlertCircle } from 'lucide-react';

export default function SourceBanner() {
  return (
    <div className="mb-6 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl p-4 flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hover)] flex items-center justify-center">
        <Database className="w-4 h-4 text-[var(--accent-blue)]" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-[var(--text-primary)]">Данные симуляции</p>
        <p className="text-xs text-[var(--text-muted)]">
          Прототип работает на детерминированной модели. Для подключения реального оборудования замените <code className="px-1 py-0.5 bg-[var(--bg-card)] rounded text-xs">MockSource</code> на <code className="px-1 py-0.5 bg-[var(--bg-card)] rounded text-xs">WebSocketSource</code>
        </p>
      </div>
      <AlertCircle className="w-5 h-5 text-[var(--status-info)] opacity-60" />
    </div>
  );
}