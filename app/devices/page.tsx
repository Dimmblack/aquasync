'use client';

import { useState } from 'react';
import {
  Cpu, Thermometer, TestTube, Droplets, Wind, Lightbulb,
  Waves, FlaskConical, Plus, Search, Inbox, X, ChevronRight, Trash2
} from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import MobileMenu from '@/components/MobileMenu';
import ThemeToggle from '@/components/ThemeToggle';
import AnimatedCard from '@/components/AnimatedCard';
import StatusBadge from '@/components/StatusBadge';
import SensorValue from '@/components/SensorValue';
import SourceBanner from '@/components/SourceBanner';
import DeviceDrawer from '@/components/DeviceDrawer';
import AddDeviceModal from '@/components/AddDeviceModal';
import { useDevices } from '@/context/DeviceContext';
import type { Device, DeviceStatus } from '@/lib/device-types';
import { User } from 'lucide-react';

export default function DevicesPage() {
  const { devices, removeDevice, samples } = useDevices();
  const [filter, setFilter] = useState<'all' | DeviceStatus>('all');
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [query, setQuery] = useState('');
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const byStatus = filter === 'all' ? devices : devices.filter(d => d.status === filter);
  const q = query.trim().toLowerCase();
  const filtered = q
    ? byStatus.filter(d => `${d.name} ${d.model} ${d.serial} ${d.type}`.toLowerCase().includes(q))
    : byStatus;

  const filters = [
    { key: 'all' as const, label: 'Все', count: devices.length },
    { key: 'success' as const, label: 'Онлайн', count: devices.filter(d => d.status === 'success').length },
    { key: 'warning' as const, label: 'Внимание', count: devices.filter(d => d.status === 'warning').length },
    { key: 'error' as const, label: 'Авария', count: devices.filter(d => d.status === 'error').length },
    { key: 'offline' as const, label: 'Нет связи', count: devices.filter(d => d.status === 'offline').length },
  ];

  const buildChartData = (device: Device) => {
    if (!samples.length) return [];
    return samples.map(s => {
      const h = new Date(s.t).getHours();
      let value = 0;
      if (device.id === 2) value = s.temp;
      else if (device.id === 3) value = s.ph;
      else if (device.id === 4) value = 140 + Math.sin(h / 5) * 8;
      else if (device.id === 5) value = h >= 9 && h < 17 ? 30 : 19;
      else if (device.id === 6) value = h >= 6 && h <= 18 ? Math.sin(((h - 6) / 12) * Math.PI) * 100 : 4;
      else if (device.id === 7) value = h < 14 ? 100 : h === 14 ? 45 : 0;
      else if (device.id === 8) value = 12;
      else value = 0;
      return {
        time: new Date(s.t).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
        value,
      };
    });
  };

  const buildEvents = (device: Device) => {
    const eventsMap: Record<number, Array<{ time: string; type: 'info' | 'warning' | 'error' | 'success'; message: string }>> = {
      1: [
        { time: '14:32', type: 'success', message: 'Подключение восстановлено' },
        { time: '14:20', type: 'error', message: 'Потеря связи с сервером' },
        { time: '11:15', type: 'info', message: 'Правило "Защита при потере течения" сработало' },
        { time: '08:00', type: 'info', message: 'Ежесуточный отчёт отправлен' },
      ],
      2: [
        { time: '14:45', type: 'info', message: 'Показание: 24.8°C' },
        { time: '12:30', type: 'warning', message: 'Скачок температуры +1.2°C за 10 мин' },
        { time: '08:00', type: 'info', message: 'Утренний замер: 24.1°C' },
      ],
      3: [
        { time: '14:40', type: 'warning', message: 'Начата автоматическая калибровка' },
        { time: '14:38', type: 'info', message: 'Запрос калибровки от системы' },
        { time: '12:00', type: 'success', message: 'Предыдущая калибровка завершена' },
      ],
      4: [
        { time: '14:44', type: 'info', message: 'Показание: 142 ppm' },
        { time: '10:20', type: 'info', message: 'Утренний замер: 138 ppm' },
      ],
      5: [
        { time: '14:33', type: 'info', message: 'Выход закрыт вручную' },
        { time: '11:12', type: 'info', message: 'Правило "Защита при потере течения" закрыло выход. Причина: остановка помпы' },
        { time: '09:00', type: 'success', message: 'Подача CO₂ запущена' },
      ],
      6: [
        { time: '14:30', type: 'warning', message: 'Потеря связи (3-я за час)' },
        { time: '14:28', type: 'success', message: 'Связь восстановлена' },
        { time: '14:00', type: 'info', message: 'Интенсивность 75% (режим "Полдень")' },
      ],
      7: [
        { time: '14:50', type: 'error', message: 'Ошибка E-14: перегрев двигателя' },
        { time: '14:48', type: 'warning', message: 'Температура двигателя 82°C (норма: до 65°C)' },
        { time: '14:30', type: 'warning', message: 'Повышенная вибрация' },
        { time: '12:00', type: 'success', message: 'Нормальная работа' },
      ],
      8: [
        { time: '14:33', type: 'error', message: 'Потеря связи' },
        { time: '14:30', type: 'warning', message: 'Низкий заряд батареи (12%)' },
        { time: '12:00', type: 'info', message: 'Плановая доза микроудобрений' },
      ],
      9: [
        { time: '14:44', type: 'success', message: 'Протечек не обнаружено' },
        { time: '08:00', type: 'info', message: 'Утренний тест: всё в норме' },
      ],
    };
    return eventsMap[device.id] || [];
  };

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex overflow-hidden font-sans">
      <Sidebar />
      <MobileMenu />

      <div className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-20 border-b border-[var(--border)] flex items-center justify-between px-8 bg-[var(--bg-primary)]/90 backdrop-blur-md sticky top-0 z-10">
          <div>
            <h1 className="text-xl font-semibold text-[var(--text-primary)]">Оборудование</h1>
            <p className="text-xs text-[var(--text-dim)] mt-0.5">
              {devices.length} в конфигурации · {devices.filter(d => d.status !== 'offline').length} подключено
            </p>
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

        <div className="p-4 sm:p-8 flex-1">
          <SourceBanner />

          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
            {filters.map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors border ${
                  filter === f.key
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                    : 'bg-[var(--bg-secondary)] text-[var(--text-muted)] border-[var(--border)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                {f.label}
                <span className="ml-1.5 text-xs opacity-70">{f.count}</span>
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 shrink-0">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 absolute left-3 text-[var(--text-dim)] pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Поиск"
                  aria-label="Поиск устройств по названию, модели или серийному номеру"
                  className="w-32 sm:w-56 pl-9 pr-8 py-2 rounded-lg text-sm bg-[var(--bg-secondary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border)] hover:border-[var(--border-hover)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    aria-label="Очистить поиск"
                    className="absolute right-2 w-5 h-5 rounded flex items-center justify-center text-[var(--text-dim)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[var(--accent)] text-white hover:bg-[var(--accent)]/90 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Добавить</span>
              </button>
            </div>
          </div>

          <AnimatedCard delay={0.1}>
            {filtered.length === 0 ? (
              <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-8 sm:p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-[var(--bg-card)] flex items-center justify-center mx-auto mb-4">
                  <Inbox className="w-8 h-8 text-[var(--text-dim)]" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">{q ? 'Ничего не найдено' : 'Нет устройств с таким статусом'}</h3>
                <p className="text-sm text-[var(--text-muted)] mb-6">{q ? `По запросу «${query.trim()}» ничего нет. Измените запрос или фильтр.` : 'Попробуйте изменить фильтр или добавьте новое устройство'}</p>
                <button onClick={() => setShowAddModal(true)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-[var(--accent)] text-white hover:bg-[var(--accent)]/90 transition-colors">
                  <Plus className="w-4 h-4" />Добавить устройство
                </button>
              </div>
            ) : (
              <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl overflow-hidden">
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 border-b border-[var(--border)] text-xs font-medium text-[var(--text-dim)] uppercase tracking-wide">
                  <div className="col-span-4">Устройство</div>
                  <div className="col-span-2">Тип</div>
                  <div className="col-span-2">Статус</div>
                  <div className="col-span-2">Отклик</div>
                  <div className="col-span-1">Питание</div>
                  <div className="col-span-1"></div>
                </div>
                <div className="divide-y divide-[var(--border)]">
                  {filtered.map((device) => {
                    const Icon = device.icon;
                    const isOffline = device.status === 'offline';
                    const isNoData = device.currentValue === '—';
                    const isDerived = device.name.includes('CO₂');
                    return (
                      <div
                        key={device.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedDevice(device)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedDevice(device); }
                        }}
                        className={`grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-4 sm:px-6 py-4 items-center transition-colors hover:bg-[var(--bg-tertiary)]/50 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] ${isOffline ? 'opacity-60' : ''}`}
                      >
                        <div className="col-span-4 flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            device.status === 'error' ? 'bg-[var(--status-error)]/10' :
                            device.status === 'warning' ? 'bg-[var(--status-warning)]/10' :
                            device.status === 'offline' ? 'bg-[var(--status-offline)]/10' :
                            'bg-[var(--bg-card)]'
                          }`}>
                            <Icon className={`w-5 h-5 ${
                              device.status === 'error' ? 'text-[var(--status-error)]' :
                              device.status === 'warning' ? 'text-[var(--status-warning)]' :
                              device.status === 'offline' ? 'text-[var(--status-offline)]' :
                              'text-[var(--text-muted)]'
                            }`} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-[var(--text-primary)] truncate">{device.name}</p>
                            <p className="text-xs text-[var(--text-dim)] truncate">{device.model} · {device.serial}</p>
                            <div className="flex items-center gap-3 mt-1 md:hidden">
                              <StatusBadge status={device.status} label={device.statusLabel} size="sm" />
                              <span className="text-xs text-[var(--text-dim)]">{device.lastSeen}</span>
                            </div>
                          </div>
                        </div>
                        <div className="hidden md:block col-span-2 text-sm text-[var(--text-muted)]">{device.type}</div>
                        <div className="hidden md:block col-span-2"><StatusBadge status={device.status} label={device.statusLabel} size="sm" /></div>
                        <div className="hidden md:block col-span-2">
                          <SensorValue
                            value={isNoData ? null : device.currentValue}
                            unit={device.valueUnit}
                            state={isNoData ? 'nodata' : isDerived ? 'derived' : 'ok'}
                            size="list"
                          />
                          <p className="text-xs text-[var(--text-dim)] mt-1">{device.lastSeen}</p>
                        </div>
                        <div className="hidden md:block col-span-1 text-sm text-[var(--text-muted)]">{device.power}</div>
                        <div className="hidden md:flex col-span-1 items-center justify-end gap-1">
                          {confirmId === device.id ? (
                            <>
                              <button
                                onClick={(e) => { e.stopPropagation(); removeDevice(device.id); setConfirmId(null); }}
                                className="px-2.5 h-8 rounded-lg text-xs font-medium bg-[var(--status-error)] text-white hover:opacity-90 transition-opacity"
                              >
                                Удалить
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); setConfirmId(null); }}
                                aria-label="Отменить удаление"
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-dim)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={(e) => { e.stopPropagation(); setSelectedDevice(device); }}
                                aria-label={`Открыть карточку: ${device.name}`}
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-dim)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                              {device.id !== 1 && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); setConfirmId(device.id); }}
                                  aria-label={`Удалить устройство: ${device.name}`}
                                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-dim)] hover:text-[var(--status-error)] hover:bg-[var(--status-error)]/10 transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </AnimatedCard>
        </div>
      </div>

      {selectedDevice && (
        <DeviceDrawer
          device={{
            ...selectedDevice,
            chartData: buildChartData(selectedDevice),
            events: buildEvents(selectedDevice),
            valueLabel: selectedDevice.name,
          }}
          onClose={() => setSelectedDevice(null)}
        />
      )}

      {showAddModal && <AddDeviceModal onClose={() => setShowAddModal(false)} />}
    </main>
  );
}