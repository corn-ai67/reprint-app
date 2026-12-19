import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  Box,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  Layers,
  Lock,
  LockOpen,
  MapPin,
  PackageCheck,
  Printer,
  Sparkles,
  Thermometer,
  Zap,
} from 'lucide-react'
import { useStore } from '../store'
import { COLORS } from '../data'
import { cx, fmtDuration, thb, timeAgo, useNow } from '../lib/format'
import { Card, Chip, ColorDot, LiveDot, ProgressBar, SectionTitle } from '../components/ui'

export default function MyPrintsScreen() {
  const { state, openModal, boost } = useStore()
  const now = useNow(5000)

  // Find active print (queued, heating, printing, cooling, spooling)
  const activeOrder = state.orders.find((o) =>
    ['queued', 'heating', 'printing', 'cooling', 'spooling'].includes(o.status),
  )

  // Find items ready for pickup
  const readyOrders = state.orders.filter((o) => o.status === 'ready')

  // Past collected history
  const collectedOrders = state.orders.filter((o) => o.status === 'collected')

  const activeKiosk = activeOrder ? state.kiosks.find((k) => k.id === activeOrder.kioskId) : null

  return (
    <div className="space-y-4 px-5 pb-6">
      {/* Header */}
      <header className="flex items-center justify-between pt-1">
        <div>
          <p className="text-[12px] font-medium text-mist-400">Micro-Factory Jobs</p>
          <h1 className="font-display text-[22px] font-semibold text-white">My Prints & Lockers</h1>
        </div>
        <div className="grid size-10 place-items-center rounded-2xl bg-eco/10 text-eco ring-1 ring-eco/20">
          <Printer className="size-5" />
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          1. READY FOR PICKUP CARDS (SMART LOCKER)
      ───────────────────────────────────────────────────────────── */}
      {readyOrders.length > 0 && (
        <section className="space-y-2.5">
          <SectionTitle>
            <span className="flex items-center gap-1.5 text-eco">
              <Sparkles className="size-4" /> Ready for Pickup ({readyOrders.length})
            </span>
          </SectionTitle>

          {readyOrders.map((ro) => {
            const rKiosk = state.kiosks.find((k) => k.id === ro.kioskId) || state.kiosks[0]

            return (
              <div
                key={ro.id}
                className="relative overflow-hidden rounded-[26px] border border-eco/30 bg-gradient-to-br from-ink-850 via-[#0a1e1b] to-ink-900 p-4 shadow-lg shadow-eco/10"
              >
                <div className="flex gap-3.5">
                  {/* Item Image with locker badge */}
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                    <img src={ro.image} alt={ro.name} className="h-full w-full object-cover" />
                    <div className="absolute left-1 top-1 rounded-md bg-ink-950/80 px-1.5 py-0.5 font-mono text-[9px] font-bold text-eco backdrop-blur">
                      Slot {ro.locker}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-eco">
                        Waiting in Locker
                      </span>
                      <Chip tone="eco">Slot {ro.locker}</Chip>
                    </div>

                    <h3 className="truncate font-display text-[15px] font-semibold text-white mt-0.5">
                      {ro.name}
                    </h3>

                    <p className="mt-1 flex items-center gap-1 text-[11.5px] text-mist-300">
                      <MapPin className="size-3 text-eco" />
                      <span className="truncate">{rKiosk.code} · {rKiosk.name}</span>
                    </p>

                    <div className="mt-2 flex items-center gap-2 text-[11px] text-mist-400 font-mono">
                      <span>PIN: {ro.pin}</span>
                      <span>•</span>
                      <span>{COLORS[ro.color]?.short}</span>
                    </div>
                  </div>
                </div>

                {/* Unlock Action Button */}
                <button
                  id={`btn-unlock-${ro.id}`}
                  onClick={() => openModal('unlock', { orderId: ro.id })}
                  className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-eco to-volt py-3 text-[13.5px] font-bold text-ink-950 shadow-md shadow-eco/25 transition hover:brightness-110 active:scale-98"
                >
                  <LockOpen className="size-4" strokeWidth={2.4} />
                  Unlock Locker Slot {ro.locker}
                </button>
              </div>
            )
          })}
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          2. ACTIVE PRINT TRACKER (LIVE 3D PRINTER TELEMETRY)
      ───────────────────────────────────────────────────────────── */}
      {activeOrder ? (
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <SectionTitle className="!mb-0">
              <span className="flex items-center gap-1.5">
                <LiveDot color="bg-volt" /> Live Print Telemetry
              </span>
            </SectionTitle>
            {/* 10x Demo Speed Accelerator for portfolio reviewers */}
            {!activeOrder.boost && (
              <button
                id="btn-boost-speed"
                onClick={() => boost(activeOrder.id)}
                className="flex items-center gap-1 rounded-full border border-volt/30 bg-volt/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-volt hover:bg-volt/20"
                title="Accelerates printing progress by 10x for fast portfolio demonstration"
              >
                <Zap className="size-3 text-volt" /> Turbo 10×
              </button>
            )}
          </div>

          <Card className="p-4 space-y-4 border-white/10 bg-gradient-to-b from-ink-850 to-ink-900">
            {/* Header info */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-volt">
                  {activeOrder.status === 'heating'
                    ? 'Pre-Heating Chamber'
                    : activeOrder.status === 'cooling'
                      ? 'Ejecting to Smart Locker'
                      : 'Printing on Bay #1'}
                </span>
                <h3 className="font-display text-[17px] font-semibold text-white mt-0.5">{activeOrder.name}</h3>
                <p className="text-[11.5px] text-mist-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="size-3" />
                  {activeKiosk ? `${activeKiosk.code} · ${activeKiosk.name}` : 'Local Machine'}
                </p>
              </div>

              <div className="text-right">
                <span className="font-mono text-[22px] font-bold text-volt tabular">
                  {Math.round(activeOrder.progress)}%
                </span>
                <span className="block text-[10.5px] text-mist-400 font-mono">
                  ~{fmtDuration((activeOrder.minutes * (100 - activeOrder.progress)) / 100)} left
                </span>
              </div>
            </div>

            {/* Live progress bar */}
            <ProgressBar value={activeOrder.progress} height="h-2.5" barClass="from-volt via-eco to-volt" striped />

            {/* Live 3D printer chamber graphic simulation */}
            <div className="relative h-28 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#04090b] p-3">
              {/* Build volume wireframe lines */}
              <div className="absolute inset-x-6 bottom-3 top-3 border border-white/[0.08] rounded" />

              {/* Heated build bed */}
              <div className="absolute inset-x-8 bottom-3 h-1.5 rounded-full bg-gradient-to-r from-volt/40 to-eco/40" />

              {/* 3D printed object growing layer by layer */}
              <div
                className="absolute left-1/2 bottom-4 -translate-x-1/2 w-20 rounded-t bg-gradient-to-t from-eco/60 to-volt/80 transition-all duration-500"
                style={{ height: `${Math.max(6, (activeOrder.progress / 100) * 60)}px` }}
              >
                {/* Layer lines styling */}
                <div className="h-full w-full bg-[repeating-linear-gradient(0deg,transparent_0_3px,rgba(255,255,255,0.15)_3px_4px)]" />
              </div>

              {/* Moving extruder toolhead gantry */}
              <div
                className="absolute left-1/2 -translate-x-1/2 w-24 flex flex-col items-center transition-all duration-300"
                style={{ bottom: `${Math.max(14, (activeOrder.progress / 100) * 60 + 10)}px` }}
              >
                {/* Horizontal nozzle sweep animation */}
                <div className="relative flex flex-col items-center animate-nozzle motion-safe-loop">
                  {/* Extruder motor block */}
                  <div className="h-4 w-7 rounded bg-white/20 border border-white/40 shadow-sm" />
                  {/* Brass nozzle tip emitting light */}
                  <div className="h-2 w-1.5 bg-amber-300 rounded-b shadow-[0_0_8px_#fde047]" />
                </div>
              </div>

              {/* Status overlay badge */}
              <div className="absolute top-2 left-3 flex items-center gap-1.5 text-[10px] font-mono text-mist-400">
                <span className="size-1.5 rounded-full bg-volt animate-ping" />
                <span>CHAMBER CAM: ACTIVE</span>
              </div>
            </div>

            {/* Real-time telemetry sensors */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 text-center">
                <div className="flex items-center justify-center gap-1 text-[10px] text-mist-400">
                  <Flame className="size-3 text-rose-400" /> Nozzle Temp
                </div>
                <p className="mt-0.5 font-mono text-[13px] font-bold text-white tabular">
                  {Math.round(activeOrder.nozzle || 245)}°C
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 text-center">
                <div className="flex items-center justify-center gap-1 text-[10px] text-mist-400">
                  <Thermometer className="size-3 text-amber-400" /> Heated Bed
                </div>
                <p className="mt-0.5 font-mono text-[13px] font-bold text-white tabular">
                  {Math.round(activeOrder.bed || 75)}°C
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2 text-center">
                <div className="flex items-center justify-center gap-1 text-[10px] text-mist-400">
                  <Layers className="size-3 text-eco" /> Current Layer
                </div>
                <p className="mt-0.5 font-mono text-[13px] font-bold text-eco tabular">
                  {Math.round((activeOrder.progress / 100) * 380)}/380
                </p>
              </div>
            </div>
          </Card>
        </section>
      ) : (
        /* Empty state when no print is active */
        <div className="rounded-3xl border border-white/[0.08] bg-ink-850 p-6 text-center space-y-3">
          <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-white/[0.04] text-mist-400">
            <Printer className="size-6" />
          </div>
          <div>
            <h3 className="font-display text-[15px] font-semibold text-white">No Active Print</h3>
            <p className="text-[12px] text-mist-400 mt-0.5">
              Select an item from the Eco-Catalog or upload your own 3D model.
            </p>
          </div>
          <button
            onClick={() => state.setTab?.('create')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-eco/15 px-3.5 py-2 text-[12px] font-semibold text-eco hover:bg-eco/25"
          >
            Go to Create <ArrowRight className="size-3.5" />
          </button>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          3. COMPLETED PRINTS HISTORY
      ───────────────────────────────────────────────────────────── */}
      <section className="space-y-2.5 pt-2">
        <SectionTitle>Print & Pickup History</SectionTitle>
        <div className="space-y-2">
          {collectedOrders.map((co) => {
            const cKiosk = state.kiosks.find((k) => k.id === co.kioskId) || state.kiosks[0]

            return (
              <div
                key={co.id}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3"
              >
                <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-black/40 border border-white/10">
                  <img src={co.image} alt={co.name} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h4 className="truncate font-display text-[13px] font-semibold text-white">{co.name}</h4>
                    <span className="font-mono text-[10px] text-eco">({co.grams}g)</span>
                  </div>
                  <p className="truncate text-[11px] text-mist-400">
                    {cKiosk.code} · Collected from Locker {co.locker}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-flex items-center gap-1 rounded-full bg-eco/10 px-2 py-0.5 text-[10px] font-semibold text-eco">
                    <CheckCircle2 className="size-3" /> Collected
                  </span>
                  <p className="text-[10px] text-mist-400 mt-1">{timeAgo(co.collectedAt, now)}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
