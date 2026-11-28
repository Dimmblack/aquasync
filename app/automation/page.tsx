'use client';

import { useState } from 'react';
import { User, Bell, Zap, Plus, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import MobileMenu from '@/components/MobileMenu';
import ThemeToggle from '@/components/ThemeToggle';
import AnimatedCard from '@/components/AnimatedCard';
import SourceBanner from '@/components/SourceBanner';

export default function AutomationPage() {
  const [showTestAlerts, setShowTestAlerts] = useState(false);

  const rules = [
    { id: 1, name: 'Защита при потере течения', trigger: 'Помпа остановлена', action: 'Закрыть CO₂', status: 'active' },
    { id: 2, name: 'Контроль температуры', trigger: 'Температура > 28°C', action: 'Включить помпы', status: 'active' },
    { id: 3, name: 'Световой цикл', trigger: '06:00 / 18:30', action: 'Рассвет / Закат', status: 'active' },
    { id: 4, name: 'Подача CO₂', trigger: '09:00 / 17:00', action: 'Открыть / Закрыть', status: 'active' },
  ];

  const alerts = [
    { id: 1, type: 'error', title: 'Помпа: неисправность E-14', message: 'Перегрев двигателя', time: '14:50' },
    { id: 2, type: 'warning', title: 'Дозатор: нет связи', message: 'Заряд 12%', time: '14:33' },
    { id: 3, type: 'info', title: 'pH-зонд: калибровка', message: '~2 мин', time: '14:40' },
  ];

  const typeConfig = {
    error: { icon: AlertTriangle, color: 'var(--status-error)' },
    warning: { icon: AlertTriangle, color: 'var(--status-warning)' },
    info: { icon: Bell, color: 'var(--status-info)' },
  };

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex overflow-hidden font-sans">
      <Sidebar />
      <MobileMenu />

      <div className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-20 border-b border-[var(--border)] flex items-center justify-between px-8 bg-[var(--bg-primary)]/90 backdrop-blur-md sticky top-0 z-10">
          <div>
            <h1 className="text-xl font-semibold text-[var(--text-primary)]">Автоматизация</h1>
            <p className="text-xs text-[var(--text-dim)] mt-0.5">Правила и уведомления</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-[var(--text-secondary)]">Природный травник</p>
              <p className="text-xs text-[var(--text-dim)]">Гостиная • 240 литров</p>
            </div>
            <ThemeToggle />
            <div className="w-10 h-10 rounded-full bg-[var(--bg-card)] border border-[var(--border-hover)] flex items-center justify-center cursor-pointer hover:border-[var(--accent)]/50 transition-colors">
              <User className="w-5 h-5 text-[var(--accent)]" />
            </div>
          </div>
        </header>

        <div className="p-8 flex-1">
          <SourceBanner />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnimatedCard delay={0.1}>
              <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">Правила</h3>
                  <button className="flex items-center gap-2 text-xs bg-[var(--accent)] text-white px-3 py-1.5 rounded-lg hover:bg-[var(--accent)]/90 transition-colors">
                    <Plus className="w-3 h-3" />Новое правило
                  </button>
                </div>
                <div className="space-y-3">
                  {rules.map(rule => (
                    <div key={rule.id} className="flex items-center gap-4 p-4 bg-[var(--bg-primary)] rounded-xl border border-[var(--border)]">
                      <div className="w-10 h-10 bg-[var(--bg-card)] rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-[var(--accent)]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[var(--text-primary)] truncate">{rule.name}</p>
                        <p className="text-xs text-[var(--text-dim)]">Если: {rule.trigger}</p>
                        <p className="text-xs text-[var(--accent)]">Действие: {rule.action}</p>
                      </div>
                      <CheckCircle className="w-5 h-5 text-[var(--status-success)]" />
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedCard>

            <AnimatedCard delay={0.2}>
              <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">Уведомления</h3>
                  <button
                    onClick={() => setShowTestAlerts(!showTestAlerts)}
                    className="text-xs bg-[var(--bg-card)] hover:bg-[var(--border)] px-3 py-1.5 rounded-lg text-[var(--accent)] border border-[var(--border-hover)] transition-colors"
                  >
                    Тест алертов
                  </button>
                </div>
                <div className="space-y-3">
                  {(showTestAlerts ? alerts : []).map(alert => {
                    const config = typeConfig[alert.type as keyof typeof typeConfig];
                    const Icon = config.icon;
                    return (
                      <div key={alert.id} className="flex items-start gap-3 p-4 bg-[var(--bg-primary)] rounded-xl border border-[var(--border)]">
                        <Icon className={`w-5 h-5 shrink-0 mt-0.5`} style={{ color: config.color }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--text-primary)]">{alert.title}</p>
                          <p className="text-xs text-[var(--text-muted)]">{alert.message}</p>
                          <p className="text-xs text-[var(--text-dim)] mt-1">{alert.time}</p>
                        </div>
                      </div>
                    );
                  })}
                  {alerts.length === 0 && (
                    <div className="text-center py-8">
                      <Bell className="w-8 h-8 text-[var(--text-dim)] mx-auto mb-2" />
                      <p className="text-sm text-[var(--text-muted)]">Нет активных уведомлений</p>
                    </div>
                  )}
                </div>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </main>
  );
}