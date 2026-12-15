'use client';

import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme !== 'light';

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 focus:outline-none group"
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
    >
      {/* Солнце */}
      <Sun
        className="w-[18px] h-[18px] transition-colors"
        style={{ color: isDark ? 'var(--text-dim)' : 'var(--accent-warm)' }}
      />

      {/* Трек — в тёмной теме темнее фона (канавка), в светлой темнее фона (дорожка) */}
      <div
        className="relative w-[110px] h-[28px] rounded-full transition-colors duration-300"
        style={{
          backgroundColor: isDark ? '#080C09' : 'var(--border)',
          boxShadow: isDark
            ? 'inset 0 2px 4px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.04)'
            : 'inset 0 1px 3px rgba(0,0,0,0.15)',
        }}
      >
        {/* Неактивная надпись на треке */}
        <span
          className="absolute top-1/2 -translate-y-1/2 text-[11px] font-medium transition-all duration-300"
          style={{
            right: isDark ? '16px' : 'auto',
            left: isDark ? 'auto' : '16px',
            color: isDark ? 'var(--text-muted)' : 'var(--text-muted)',
          }}
        >
          {isDark ? 'Light' : 'Dark'}
        </span>

        {/* Ползунок — в тёмной теме светлый (контраст с тёмным треком) */}
        <div
          className="absolute top-[2px] left-[2px] w-[52px] h-[24px] rounded-full flex items-center justify-center text-[11px] font-semibold transition-transform duration-300"
          style={{
            transform: isDark ? 'translateX(54px)' : 'translateX(0)',
            backgroundColor: isDark ? 'var(--border-hover)' : 'var(--bg-secondary)',
            color: isDark ? 'var(--accent)' : 'var(--text-secondary)',
            border: isDark ? '1px solid var(--accent)' : '1px solid var(--border)',
            boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
          }}
        >
          {isDark ? 'Dark' : 'Light'}
        </div>
      </div>

      {/* Луна */}
      <Moon
        className="w-[18px] h-[18px] transition-colors"
        style={{ color: isDark ? 'var(--accent-blue)' : 'var(--text-dim)' }}
      />
    </button>
  );
}
