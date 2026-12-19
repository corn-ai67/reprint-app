import { useState } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Cpu,
  Flame,
  Layers,
  List,
  Map as MapIcon,
  MapPin,
  Navigation,
  QrCode,
  Recycle,
  Sparkles,
  Thermometer,
  Wrench,
  Zap,
} from 'lucide-react'
import { useStore } from '../store'
import { COLORS, PULLSTRUDER_LABEL, PRINTER_META } from '../data'
import { cx, fmtDuration } from '../lib/format'
import { Card, Chip, ColorDot, LiveDot, ProgressBar, SectionTitle } from '../components/ui'

export default function KiosksScreen() {
  const { state, openModal } = useStore()
  const [selectedId, setSelectedId] = useState('k04')
  const [viewMode, setViewMode] = useState('map') // 'map' | 'list'

  const selectedKiosk = state.kiosks.find((k) => k.id === selectedId) || state.kiosks[0]
  const pull = selectedKiosk.pullstruder

  return (
    <div className="space-y-4 px-5 pb-6">
      {/* Header */}
      <header className="flex items-center justify-between pt-1">
        <div>
          <p className="text-[12px] font-medium text-mist-400">IoT Network Grid · Bangkok</p>
          <h1 className="font-display text-[22px] font-semibold text-white">SUPER RECYCLE FINDER</h1>
        </div>
        <div className="flex gap-1 rounded-xl border border-white/[0.08] bg-ink-850 p-1">
          <button
            onClick={() => setViewMode('map')}
            className={cx(
              'grid size-8 place-items-center rounded-lg transition',
              viewMode === 'map' ? 'bg-eco text-ink-950 font-bold' : 'text-mist-400 hover:text-white',
            )}
            aria-label="Map view"
          >
            <MapIcon className="size-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={cx(
              'grid size-8 place-items-center rounded-lg transition',
              viewMode === 'list' ? 'bg-eco text-ink-950 font-bold' : 'text-mist-400 hover:text-white',
            )}
            aria-label="List view"
          >
            <List className="size-4" />
          </button>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          INTERACTIVE SIMULATED MAP VIEW
      ───────────────────────────────────────────────────────────── */}
      {viewMode === 'map' ? (
        <div className="relative h-56 w-full overflow-hidden rounded-3xl border border-white/10 bg-[#061114] shadow-inner">
          {/* Faux map grid and roads */}
          <div className="absolute inset-0 bg-grid opacity-30" />
          <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* BTS transit lines */}
            <path d="M-10,40 Q40,42 110,38" fill="none" stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.4" />
            <path d="M42,-10 Q44,40 38,110" fill="none" stroke="#34d399" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.4" />
            {/* Major roads */}
            <path d="M10,80 L90,20" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
            <path d="M20,10 L75,95" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
            <circle cx="50" cy="50" r="28" fill="none" stroke="rgba(52,211,153,0.06)" strokeWidth="1" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(34,211,238,0.04)" strokeWidth="1" />
          </svg>

          {/* User GPS location dot */}
          <div className="absolute left-[47%] top-[45%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="relative flex size-4 items-center justify-center">
              <span className="absolute size-6 animate-ping rounded-full bg-volt opacity-50" />
              <span className="size-3 rounded-full bg-white ring-2 ring-volt shadow-[0_0_12px_#22d3ee]" />
            </div>
          </div>

          {/* Kiosk Pins */}
          {state.kiosks.map((k) => {
            const isSel = selectedId === k.id
            const isMaint = k.status === 'maintenance'
            const isBusy = k.status === 'busy'

            return (
              <button
                key={k.id}
                type="button"
                onClick={() => setSelectedId(k.id)}
                style={{ left: `${k.pos.x}%`, top: `${k.pos.y}%` }}
                className={cx(
                  'absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform duration-300',
                  isSel ? 'scale-125 z-20' : 'hover:scale-110 z-10',
                )}
              >
                <div
                  className={cx(
                    'flex items-center gap-1 rounded-full px-2 py-0.5 shadow-lg border transition',
                    isSel
                      ? 'bg-ink-950 border-eco text-eco ring-2 ring-eco/40 shadow-eco/30'
                      : isMaint
                        ? 'bg-ink-900/90 border-white/10 text-mist-400'
                        : 'bg-ink-900/90 border-white/15 text-white',
                  )}
                >
                  <MapPin className={cx('size-3', isSel ? 'text-eco' : isMaint ? 'text-mist-400' : 'text-volt')} />
                  <span className="font-mono text-[9.5px] font-bold">{k.code}</span>
                </div>
                {/* Pointer triangle */}
                <div
                  className={cx(
                    'w-0 h-0 border-x-4 border-x-transparent border-t-4',
                    isSel ? 'border-t-eco' : 'border-t-white/30',
                  )}
                />
              </button>
            )
          })}

          {/* Map quick controls */}
          <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] text-mist-300 backdrop-blur">
            <Navigation className="size-3 text-volt" />
            <span>Near Siam BTS · GPS Active</span>
          </div>
          <button
            onClick={() => setSelectedId('k04')}
            className="absolute bottom-2.5 right-3 rounded-full bg-black/60 px-2 py-1 text-[10px] font-semibold text-eco backdrop-blur hover:bg-black/80"
          >
            Recenter
          </button>
        </div>
      ) : (
        /* List View */
        <div className="space-y-2 max-h-56 overflow-y-auto no-scrollbar">
          {state.kiosks.map((k) => {
            const isSel = selectedId === k.id
            const free = k.printers.filter((p) => p.state === 'available').length

            return (
              <button
                key={k.id}
                onClick={() => setSelectedId(k.id)}
                className={cx(
                  'flex w-full items-center justify-between rounded-2xl border p-3 text-left transition',
                  isSel
                    ? 'border-eco/70 bg-eco/10 shadow-sm'
                    : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15',
                )}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[12px] font-bold text-eco">{k.code}</span>
                    <span className="text-[13px] font-semibold text-white">{k.name}</span>
                  </div>
                  <p className="text-[11px] text-mist-400">{k.address}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[11.5px] text-white">{k.distanceKm} km</p>
                  <p className={cx('text-[10px] font-medium', free > 0 ? 'text-eco' : 'text-amber-400')}>
                    {k.status === 'maintenance' ? 'Offline' : `${free}/4 free`}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SELECTED KIOSK TELEMETRY CARD
      ───────────────────────────────────────────────────────────── */}
      <Card className="p-4 space-y-4 border-white/10 bg-gradient-to-b from-ink-850 to-ink-900">
        {/* Machine Title & Quick Info */}
        <div className="flex items-start justify-between">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] font-bold text-eco">{selectedKiosk.code}</span>
              <h2 className="font-display text-[17px] font-semibold text-white">{selectedKiosk.name}</h2>
            </div>
            <p className="text-[11.5px] text-mist-400 flex items-center gap-1">
              <MapPin className="size-3 text-mist-400" />
              {selectedKiosk.address}
            </p>
          </div>
          <button
            onClick={() => openModal('scanner', { kioskId: selectedKiosk.id })}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-eco to-volt px-3 py-1.5 text-[11px] font-bold text-ink-950 shadow-sm hover:brightness-110 active:scale-95"
          >
            <QrCode className="size-3.5" />
            Deposit
          </button>
        </div>

        {/* Operating telemetry metrics */}
        <div className="grid grid-cols-3 gap-2 border-y border-white/[0.06] py-2.5 text-center text-[11px]">
          <div>
            <span className="text-mist-400 block text-[10px] uppercase">Status</span>
            <span className="flex items-center justify-center gap-1 font-semibold capitalize text-eco mt-0.5">
              <LiveDot /> {selectedKiosk.status}
            </span>
          </div>
          <div>
            <span className="text-mist-400 block text-[10px] uppercase">Proximity</span>
            <span className="font-semibold text-white mt-0.5 block">
              {selectedKiosk.distanceKm} km ({selectedKiosk.walkMin}m walk)
            </span>
          </div>
          <div>
            <span className="text-mist-400 block text-[10px] uppercase">Bottle Bin</span>
            <span className="font-mono font-semibold text-white mt-0.5 block">{Math.round(selectedKiosk.bin)}% full</span>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            PULLSTRUDER TELEMETRY (PET Bottle to Filament)
        ───────────────────────────────────────────────────────────── */}
        <div className="rounded-2xl border border-white/[0.07] bg-black/30 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="grid size-7 place-items-center rounded-lg bg-eco/15 text-eco">
                <Recycle className="size-4" />
              </div>
              <div>
                <h3 className="text-[12.5px] font-semibold text-white">Pullstruder Extruder Unit</h3>
                <p className="text-[10px] text-eco font-medium">
                  {PULLSTRUDER_LABEL[pull.state] || 'Extruding PET'}
                </p>
              </div>
            </div>
            <Chip tone={pull.state === 'extruding' ? 'eco' : 'amber'}>
              {pull.state === 'extruding' ? 'Pulling 2.5mm/s' : pull.state}
            </Chip>
          </div>

          {/* Animated filament ribbon diagram */}
          <div className="relative h-6 w-full overflow-hidden rounded-lg bg-ink-950 border border-white/[0.08] flex items-center px-2">
            <span className="text-[9px] font-mono text-mist-400 shrink-0 mr-2">Ribbon</span>
            <div className="relative flex-1 h-2 overflow-hidden rounded-full bg-white/[0.06]">
              {pull.state === 'extruding' && (
                <div className="bg-stripes absolute inset-0 animate-ribbon bg-gradient-to-r from-eco via-volt to-eco opacity-80" />
              )}
            </div>
            <span className="text-[9px] font-mono text-eco shrink-0 ml-2">→ Nozzle</span>
          </div>

          {/* Extruder Real-time telemetry values */}
          <div className="grid grid-cols-3 gap-2 pt-0.5">
            <div className="rounded-xl bg-white/[0.03] p-2 text-center">
              <span className="text-[9.5px] text-mist-400 block">Extrusion Temp</span>
              <span className="font-mono text-[12px] font-bold text-white tabular">
                {pull.temp > 0 ? `${pull.temp.toFixed(1)}°C` : 'Off'}
              </span>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-2 text-center">
              <span className="text-[9.5px] text-mist-400 block">Filament Dia.</span>
              <span className="font-mono text-[12px] font-bold text-volt tabular">
                {pull.dia > 0 ? `Ø ${pull.dia.toFixed(2)}mm` : '—'}
              </span>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-2 text-center">
              <span className="text-[9.5px] text-mist-400 block">Spool Fullness</span>
              <span className="font-mono text-[12px] font-bold text-eco tabular">
                {Math.round(pull.spool)}%
              </span>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            MULTI-PRINTER ARRAY STATUS (4 Internal 3D Printers)
        ───────────────────────────────────────────────────────────── */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[12px] font-semibold text-white">
              <Cpu className="size-3.5 text-volt" /> 4-Bay Micro-Printer Array
            </span>
            <span className="text-[10.5px] text-mist-400">
              {selectedKiosk.printers.filter((p) => p.state === 'available').length} Available
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {selectedKiosk.printers.map((pr, idx) => {
              const meta = PRINTER_META[pr.state] || PRINTER_META.available
              const isPrinting = pr.state === 'printing'
              const isCooling = pr.state === 'cooling'

              return (
                <div
                  key={idx}
                  className={cx(
                    'rounded-2xl border p-2.5 transition',
                    isPrinting
                      ? 'border-volt/30 bg-volt/[0.04]'
                      : isCooling
                        ? 'border-amber-400/30 bg-amber-400/[0.04]'
                        : 'border-white/[0.06] bg-white/[0.02]',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-white">Bay #{idx + 1}</span>
                    <span className={cx('inline-flex items-center gap-1 text-[10px] font-semibold', meta.text)}>
                      <span className={cx('size-1.5 rounded-full', meta.dot)} />
                      {meta.label}
                    </span>
                  </div>

                  {isPrinting && (
                    <div className="mt-2 space-y-1">
                      <p className="truncate text-[10.5px] text-mist-300 font-medium">{pr.job || 'Active Job'}</p>
                      <ProgressBar value={pr.progress} height="h-1.5" barClass="from-volt to-eco" striped />
                      <div className="flex justify-between text-[9px] font-mono text-mist-400">
                        <span>{Math.round(pr.progress)}%</span>
                        <span className="text-volt">245°C</span>
                      </div>
                    </div>
                  )}

                  {isCooling && (
                    <div className="mt-2 space-y-1">
                      <p className="truncate text-[10.5px] text-amber-300 font-medium">{pr.job}</p>
                      <div className="flex items-center justify-between text-[9.5px] font-mono text-amber-400">
                        <span>Ejecting to Locker</span>
                        <span>{pr.timer}s</span>
                      </div>
                    </div>
                  )}

                  {pr.state === 'available' && (
                    <div className="mt-2.5 py-1 text-center">
                      <span className="text-[10px] font-mono text-eco">Ready for queue</span>
                    </div>
                  )}

                  {pr.state === 'maintenance' && (
                    <div className="mt-2.5 py-1 text-center">
                      <span className="text-[10px] font-mono text-rose-300">Routine service</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            AVAILABLE FILAMENT IN STOCK AT MACHINE
        ───────────────────────────────────────────────────────────── */}
        <div className="space-y-2 border-t border-white/[0.06] pt-3">
          <span className="text-[11.5px] font-semibold text-mist-300">Available rPET Filament Spools</span>
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(selectedKiosk.stock).map(([cKey, grams]) => {
              const c = COLORS[cKey]
              const inStock = grams > 50

              return (
                <div key={cKey} className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-2">
                  <div className="size-4 shrink-0 rounded-full shadow-inner" style={{ background: c.swatch }} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[10.5px] font-medium text-white">{c.short}</p>
                    <p className={cx('font-mono text-[10px]', inStock ? 'text-eco' : 'text-rose-400')}>
                      {inStock ? `${Math.round(grams)}g` : 'Out'}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Card>
    </div>
  )
}
