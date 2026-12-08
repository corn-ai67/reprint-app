import { cx } from '../lib/format'
import { COLORS } from '../data'
import { Check } from 'lucide-react'

export function Card({ className, children, ...rest }) {
  return (
    <div className={cx('rounded-3xl border border-white/[0.07] bg-ink-850/80', className)} {...rest}>
      {children}
    </div>
  )
}

export function SectionTitle({ children, action, className }) {
  return (
    <div className={cx('mb-3 flex items-center justify-between', className)}>
      <h2 className="font-display text-[15px] font-semibold tracking-tight text-white">{children}</h2>
      {action}
    </div>
  )
}

export function Chip({ children, tone = 'neutral', className }) {
  const tones = {
    neutral: 'bg-white/[0.06] text-mist-300 border-white/[0.08]',
    eco: 'bg-eco/12 text-eco border-eco/25',
    volt: 'bg-volt/12 text-volt border-volt/25',
    amber: 'bg-amber-400/12 text-amber-300 border-amber-400/25',
    rose: 'bg-rose-400/12 text-rose-300 border-rose-400/25',
  }
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold tracking-wide', tones[tone], className)}>
      {children}
    </span>
  )
}

export function LiveDot({ className, color = 'bg-eco' }) {
  return (
    <span className={cx('relative inline-flex size-2', className)}>
      <span className={cx('absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none', color)} />
      <span className={cx('relative inline-flex size-2 rounded-full', color)} />
    </span>
  )
}

export function ProgressBar({ value, className, barClass = 'from-eco to-volt', striped = false, height = 'h-2' }) {
  return (
    <div className={cx('w-full overflow-hidden rounded-full bg-white/[0.07]', height, className)} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div
        className={cx('relative h-full rounded-full bg-gradient-to-r transition-[width] duration-700 ease-out', barClass)}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      >
        {striped && <div className="bg-stripes absolute inset-0 animate-stripes rounded-full opacity-40 motion-reduce:animate-none" />}
      </div>
    </div>
  )
}

export function RingGauge({ value, size = 64, stroke = 6, children, gradientId, from = '#34d399', to = '#22d3ee', track = 'rgba(255,255,255,0.07)' }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const id = gradientId ?? `rg-${from.slice(1)}-${to.slice(1)}`
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.max(0, Math.min(100, value)) / 100)}
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(.32,.72,0,1)' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}

export function ColorDot({ color, size = 'size-3', className }) {
  return <span className={cx('inline-block shrink-0 rounded-full ring-1 ring-white/30', size, className)} style={{ background: COLORS[color].swatch }} />
}

export function ColorPicker({ value, onChange, stock, compact = false }) {
  return (
    <div className={cx('grid gap-2', compact ? 'grid-cols-3' : 'grid-cols-3')} role="radiogroup" aria-label="Filament color">
      {Object.values(COLORS).map((c) => {
        const out = stock && (stock[c.id] ?? 0) <= 0
        const active = value === c.id
        return (
          <button
            key={c.id}
            id={`color-${c.id}`}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={out}
            onClick={() => onChange(c.id)}
            className={cx(
              'group relative flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 text-center transition-all duration-200',
              active ? 'border-eco/60 bg-eco/10 shadow-[0_0_0_3px_rgba(52,211,153,0.12)]' : 'border-white/[0.08] bg-white/[0.03] hover:border-white/20',
              out && 'opacity-35',
            )}
          >
            <span className="relative size-8 rounded-full shadow-inner ring-1 ring-white/30" style={{ background: c.swatch }}>
              {active && (
                <span className="absolute inset-0 grid animate-pop place-items-center rounded-full bg-black/25">
                  <Check className="size-4 text-white" strokeWidth={3} />
                </span>
              )}
            </span>
            <span className="text-[11px] font-semibold leading-tight text-white">{c.short}</span>
            {!compact && <span className="text-[9.5px] leading-tight text-mist-400">{out ? 'Out of stock' : c.source}</span>}
          </button>
        )
      })}
    </div>
  )
}

export function Segmented({ options, value, onChange, idPrefix = 'seg' }) {
  const idx = options.findIndex((o) => o.value === value)
  return (
    <div className="relative grid rounded-2xl border border-white/[0.07] bg-ink-850 p-1" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }} role="tablist">
      <span
        className="absolute inset-y-1 rounded-xl bg-gradient-to-r from-eco/90 to-volt/90 shadow-lg shadow-eco/20 transition-[translate] duration-300 ease-ios"
        style={{ width: `calc((100% - 8px) / ${options.length})`, left: 4, translate: `${idx * 100}% 0` }}
      />
      {options.map((o) => (
        <button
          key={o.value}
          id={`${idPrefix}-${o.value}`}
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onChange(o.value)}
          className={cx(
            'relative z-10 flex items-center justify-center gap-1.5 rounded-xl py-2 text-[12.5px] font-semibold transition-colors',
            value === o.value ? 'text-ink-950' : 'text-mist-300 hover:text-white',
          )}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function PrimaryButton({ children, className, ...rest }) {
  return (
    <button
      className={cx(
        'relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-eco to-volt px-5 py-3.5 text-[14px] font-bold text-ink-950 shadow-lg shadow-eco/25 transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:from-ink-600 disabled:to-ink-600 disabled:text-mist-400 disabled:shadow-none',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function GhostButton({ children, className, ...rest }) {
  return (
    <button
      className={cx(
        'flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 text-[13.5px] font-semibold text-white transition-all hover:bg-white/[0.08] active:scale-[0.98]',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function Stat({ label, value, unit, icon, className, valueClass }) {
  return (
    <div className={cx('rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3', className)}>
      <div className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-wider text-mist-400">
        {icon}
        {label}
      </div>
      <div className={cx('mt-1 font-mono text-[17px] font-semibold tabular text-white', valueClass)}>
        {value}
        {unit && <span className="ml-0.5 text-[11px] font-medium text-mist-400">{unit}</span>}
      </div>
    </div>
  )
}
