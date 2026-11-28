'use client';

interface SensorValueProps {
  value: string | number | null;
  unit?: string;
  state: 'ok' | 'nodata' | 'derived';
  size: 'hero' | 'card' | 'list';
  className?: string;
}

const sizeClasses = {
  hero: {
    value: 'text-[36px] leading-[1.1] font-bold',
    unit: 'text-[28px] leading-[1.1] font-medium ml-1.5',
    dash: 'text-[36px] leading-[1.1] font-bold',
    derived: 'text-[11px] font-medium ml-2 px-1.5 py-0.5 rounded',
  },
  card: {
    value: 'text-[28px] leading-[1.1] font-bold',
    unit: 'text-[20px] leading-[1.1] font-medium ml-1',
    dash: 'text-[28px] leading-[1.1] font-bold',
    derived: 'text-[10px] font-medium ml-1.5 px-1 py-0.5 rounded',
  },
  list: {
    value: 'text-[24px] leading-[1.1] font-semibold',
    unit: 'text-[16px] leading-[1.1] font-medium ml-1',
    dash: 'text-[24px] leading-[1.1] font-semibold',
    derived: 'text-[9px] font-medium ml-1 px-1 py-0.5 rounded',
  },
};

export default function SensorValue({ value, unit, state, size, className = '' }: SensorValueProps) {
  const classes = sizeClasses[size];

  if (state === 'nodata' || value === null || value === '—') {
    return (
      <div className={`flex items-baseline ${className}`}>
        <span className={classes.dash} style={{ color: 'var(--text-dim)' }}>—</span>
      </div>
    );
  }

  if (state === 'ok') {
    return (
      <div className={`flex items-baseline ${className}`}>
        <span className={classes.value} style={{ color: 'var(--text-primary)' }}>
          {value}
        </span>
        {unit && (
          <span className={classes.unit} style={{ color: 'var(--text-muted)' }}>
            {unit}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-baseline ${className}`}>
      <span className={classes.value} style={{ color: 'var(--text-primary)' }}>
        {value}
      </span>
      {unit && (
        <span className={classes.unit} style={{ color: 'var(--text-muted)' }}>
          {unit}
        </span>
      )}
      <span
        className={classes.derived}
        style={{
          color: 'var(--accent-blue)',
          backgroundColor: 'rgba(62, 194, 208, 0.1)',
          border: '1px solid var(--accent-blue)',
        }}
      >
        расчёт
      </span>
    </div>
  );
}