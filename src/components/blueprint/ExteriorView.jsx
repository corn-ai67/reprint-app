import { useState } from 'react'
import {
  Activity,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Fingerprint,
  Info,
  Layers,
  Lock,
  Maximize2,
  Play,
  QrCode,
  Recycle,
  Sparkles,
  Unlock,
  Volume2,
  Zap,
} from 'lucide-react'
import { sound } from './AudioFeedback'

export default function ExteriorView({ onZoneClick, onTriggerFlow }) {
  const [activeLocker, setActiveLocker] = useState('B2')
  const [lockerOpened, setLockerOpened] = useState(false)
  const [intakeHovered, setIntakeHovered] = useState(false)
  const [screenTab, setScreenTab] = useState('status')

  const lockers = [
    { id: 'B1', status: 'busy', label: 'Occupied', color: 'text-amber-400', border: 'border-amber-400/40', bg: 'bg-amber-400/10' },
    { id: 'B2', status: 'ready', label: 'READY FOR PICKUP', color: 'text-eco', border: 'border-eco/60', bg: 'bg-eco/20', item: 'Minimalist Phone Stand' },
    { id: 'B3', status: 'available', label: 'Available', color: 'text-mist-400', border: 'border-white/10', bg: 'bg-white/[0.02]' },
    { id: 'B4', status: 'busy', label: 'Printing (91%)', color: 'text-volt', border: 'border-volt/40', bg: 'bg-volt/10' },
    { id: 'B5', status: 'available', label: 'Available', color: 'text-mist-400', border: 'border-white/10', bg: 'bg-white/[0.02]' },
    { id: 'B6', status: 'available', label: 'Available', color: 'text-mist-400', border: 'border-white/10', bg: 'bg-white/[0.02]' },
  ]

  const handleLockerClick = (l) => {
    sound.playClick()
    setActiveLocker(l.id)
    if (l.id === 'B2') {
      sound.playUnlock()
      setLockerOpened(!lockerOpened)
    }
  }

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[760px] py-4 select-none">
      {/* Dimension Annotation Badges */}
      <div className="absolute top-2 left-6 hidden md:flex items-center gap-3 text-xs font-mono text-mist-400 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur">
        <span>DIMENSIONS: 1200 mm (W) × 1950 mm (H) × 750 mm (D)</span>
        <span className="text-white/20">|</span>
        <span className="text-eco">CHASSIS: 6061-T6 Anodized Aluminum</span>
      </div>

      <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* KIOSK MAIN OUTER CHASSIS */}
        <div className="relative w-full max-w-[780px] rounded-t-[36px] rounded-b-[24px] border-2 border-white/15 bg-gradient-to-b from-[#141e24] via-[#0c1418] to-[#070b0e] p-5 shadow-[0_25px_70px_rgba(0,0,0,0.85)] ring-1 ring-white/5">
          {/* Subtle neon edge highlights */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-1 bg-gradient-to-r from-transparent via-eco/80 to-transparent blur-[1px]" />
          <div className="pointer-events-none absolute -left-[1px] top-24 bottom-24 w-[2px] bg-gradient-to-b from-eco/40 via-volt/30 to-transparent" />
          <div className="pointer-events-none absolute -right-[1px] top-24 bottom-24 w-[2px] bg-gradient-to-b from-volt/40 via-eco/30 to-transparent" />

          {/* TOP EXHAUST & BEACON CROWN */}
          <div className="relative mb-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-5 py-3 backdrop-blur-md">
            {/* Status Beacon */}
            <div className="flex items-center gap-3">
              <div className="relative grid size-8 place-items-center rounded-xl bg-eco/10 border border-eco/30">
                <Recycle className="size-4 text-eco animate-spin-slow" />
                <span className="absolute -top-1 -right-1 size-2 rounded-full bg-eco animate-ping" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-white text-base tracking-tight">
                    RePrint <span className="text-gradient">RVM-04</span>
                  </span>
                  <span className="rounded-full bg-eco/20 border border-eco/40 px-2 py-0.2 font-mono text-[9px] font-bold text-eco">
                    ONLINE · 5G
                  </span>
                </div>
                <span className="text-[11px] text-mist-400">Autonomous Micro-Factory Reverse Vending Machine</span>
              </div>
            </div>

            {/* Top Air Louver & Exhaust Status */}
            <div
              onClick={() => onZoneClick('zone-header')}
              className="group flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-1.5 hover:border-volt/40 hover:bg-volt/10 transition"
              title="Click to view Exhaust & IoT spec"
            >
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase font-mono text-mist-400">H14 HEPA + Carbon</span>
                <span className="font-mono text-xs font-semibold text-volt">385 m³/h · Clean Air</span>
              </div>
              <div className="flex gap-0.5">
                {[1, 2, 3].map((b) => (
                  <span key={b} className="h-4 w-1 rounded-full bg-volt/60 animate-pulse" style={{ animationDelay: `${b * 180}ms` }} />
                ))}
              </div>
            </div>
          </div>

          {/* MAIN FACADE SPLIT: LEFT TRANSPARENT POLYCARBONATE WINDOW + RIGHT INTERACTIVE CONSOLE & LOCKERS */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* ────────────────────────────────────────────────────────
                LEFT COLUMN (md:col-span-6):
                TRANSPARENT POLYCARBONATE INSPECTION WINDOW
                Showcases internal dual-tower mechanics illuminated inside!
            ──────────────────────────────────────────────────────── */}
            <div className="md:col-span-6 flex flex-col gap-4">
              {/* Inspection Window */}
              <div className="relative group rounded-3xl border-2 border-white/15 bg-black/80 overflow-hidden shadow-inner min-h-[460px] flex flex-col justify-between p-4">
                {/* Polycarbonate Glass Reflections */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/[0.02] via-white/[0.08] to-transparent opacity-80" />
                <div className="pointer-events-none absolute -top-12 -left-12 h-44 w-72 rotate-12 bg-white/[0.04] blur-xl" />

                {/* Glass Inspection Header Tag */}
                <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-mist-400">
                  <span className="flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-md border border-white/10 backdrop-blur">
                    <span className="size-1.5 rounded-full bg-eco animate-pulse" />
                    <span>LAMINATED POLYCARBONATE (8mm)</span>
                  </span>
                  <span className="text-[10px] text-white/40">4000K LED CABIN LIGHT</span>
                </div>

                {/* Visible Internal Mechanics Silhouette Through Glass */}
                <div className="relative my-auto py-4 space-y-4">
                  {/* Zone 1 Intake Bay preview */}
                  <div
                    onClick={() => onZoneClick('zone-1')}
                    className="cursor-pointer rounded-2xl border border-white/10 bg-white/[0.02] p-3 hover:border-eco/50 hover:bg-eco/[0.05] transition space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-eco">ZONE 1: OPTICAL NIR SCANNER</span>
                      <span className="text-[9px] font-mono text-mist-400">1600nm</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-eco to-volt animate-shimmer" />
                      </div>
                      <span className="font-mono text-[10px] text-eco">READY</span>
                    </div>
                  </div>

                  {/* Zone 2 Cutter & Flash Dryer preview */}
                  <div
                    onClick={() => onZoneClick('zone-2')}
                    className="cursor-pointer rounded-2xl border border-white/10 bg-white/[0.02] p-3 hover:border-amber-400/50 hover:bg-amber-400/[0.05] transition space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-amber-300">ZONE 2: 85°C FLASH DRY TUNNEL</span>
                      <span className="font-mono text-[10px] text-amber-300">85.2 °C</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-mist-400">
                      <span>Rotary Guillotine Arbor</span>
                      <span className="text-white/60">360 RPM</span>
                    </div>
                  </div>

                  {/* Zone 3 Pullstruder Deck preview */}
                  <div
                    onClick={() => onZoneClick('zone-3')}
                    className="cursor-pointer rounded-2xl border border-white/10 bg-white/[0.02] p-3 hover:border-volt/50 hover:bg-volt/[0.05] transition space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-volt">ZONE 3: PULLSTRUDER DECK</span>
                      <span className="font-mono text-[10px] text-volt">1.75 mm ± 0.03</span>
                    </div>
                    {/* Heated nozzle & spool graphic */}
                    <div className="flex items-center justify-between bg-black/40 rounded-xl p-2 border border-white/[0.06]">
                      <div className="flex items-center gap-2">
                        <div className="size-6 rounded-full border-2 border-dashed border-eco animate-spin-slow" />
                        <span className="font-mono text-[11px] text-white">Spool: 412g</span>
                      </div>
                      <span className="font-mono text-[10px] text-amber-400">246.5 °C Die</span>
                    </div>
                  </div>
                </div>

                {/* Bottom of Window: Quick Action to Trigger Simulation */}
                <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-mist-400">Internal lighting active</span>
                  <button
                    onClick={() => {
                      sound.playClick()
                      onTriggerFlow()
                    }}
                    className="flex items-center gap-1.5 rounded-xl bg-eco/20 border border-eco/40 px-3 py-1.5 text-xs font-semibold text-eco hover:bg-eco hover:text-ink-950 transition"
                  >
                    <Play className="size-3 fill-current" />
                    <span>Watch Internal Flow</span>
                  </button>
                </div>
              </div>

              {/* ZONE 1 BOTTLE INTAKE PORT (Physical Exterior Hatch) */}
              <div
                onMouseEnter={() => setIntakeHovered(true)}
                onMouseLeave={() => setIntakeHovered(false)}
                onClick={() => {
                  sound.playScan()
                  onZoneClick('zone-1')
                }}
                className={`relative cursor-pointer rounded-3xl border-2 p-5 transition-all duration-300 ${
                  intakeHovered
                    ? 'border-eco bg-eco/[0.08] shadow-[0_0_30px_rgba(52,211,153,0.25)]'
                    : 'border-white/15 bg-white/[0.02]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-eco animate-ping" />
                    <span className="font-display font-bold text-white text-sm">BOTTLE DEPOSIT PORT</span>
                  </div>
                  <span className="font-mono text-[10px] text-eco bg-eco/10 border border-eco/30 px-2 py-0.5 rounded-full">
                    NIR AUTO-DETECT
                  </span>
                </div>

                {/* Motorized Iris Shutter Hole */}
                <div className="relative mx-auto flex size-28 items-center justify-center rounded-full border-4 border-eco/60 bg-gradient-to-b from-black to-ink-900 shadow-[inset_0_0_25px_rgba(0,0,0,0.9)]">
                  {/* Glowing neon halo ring */}
                  <div className="pointer-events-none absolute inset-0 rounded-full border-2 border-eco animate-pulse opacity-70" />

                  {/* Bottle Silhouette / Laser guide */}
                  <div className="flex flex-col items-center justify-center space-y-1 text-center">
                    <Recycle className="size-7 text-eco animate-pulse" />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-mist-300">
                      DROP HERE
                    </span>
                  </div>
                </div>

                <div className="mt-3 text-center">
                  <p className="text-[11px] text-mist-400">
                    Accepts clear & tinted PET bottles (350ml – 1.5L)
                  </p>
                  <span className="inline-block mt-1 text-[10px] font-mono text-eco hover:underline">
                    Click to view Zone 1 NIR Scanner Specs →
                  </span>
                </div>
              </div>
            </div>

            {/* ────────────────────────────────────────────────────────
                RIGHT COLUMN (md:col-span-6):
                15-INCH TOUCHSCREEN CONSOLE & 6 SMART PICKUP LOCKERS
            ──────────────────────────────────────────────────────── */}
            <div className="md:col-span-6 flex flex-col gap-4">
              {/* 15-INCH TOUCHSCREEN CONSOLE */}
              <div className="rounded-3xl border-2 border-white/20 bg-black p-4 shadow-xl">
                {/* Touchscreen Glass Bezel Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-eco" />
                    <span className="font-mono text-[10px] font-bold text-white tracking-wider">
                      15" ANTI-GLARE CAPACITIVE KIOSK TOUCHSCREEN
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-mist-400">1920 × 1080 @ 60Hz</span>
                </div>

                {/* Screen Interactive UI Simulation */}
                <div className="rounded-2xl border border-white/10 bg-[#070e12] p-4 space-y-3">
                  {/* Screen Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-display text-base font-bold text-white">Welcome to RePrint</h4>
                      <p className="text-[11px] text-mist-300">Deposit a bottle or collect your 3D print</p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          sound.playClick()
                          setScreenTab('status')
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                          screenTab === 'status' ? 'bg-eco text-ink-950 font-bold' : 'text-mist-400 hover:text-white'
                        }`}
                      >
                        Status
                      </button>
                      <button
                        onClick={() => {
                          sound.playClick()
                          setScreenTab('deposit')
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                          screenTab === 'deposit' ? 'bg-volt text-ink-950 font-bold' : 'text-mist-400 hover:text-white'
                        }`}
                      >
                        Deposit
                      </button>
                    </div>
                  </div>

                  {/* Screen Content Tabs */}
                  {screenTab === 'status' ? (
                    <div className="space-y-2.5">
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-xl border border-white/[0.08] bg-black/40 p-2">
                          <span className="text-[9px] uppercase text-mist-400 block">Bottles Today</span>
                          <span className="font-mono text-sm font-bold text-white">142</span>
                        </div>
                        <div className="rounded-xl border border-white/[0.08] bg-black/40 p-2">
                          <span className="text-[9px] uppercase text-mist-400 block">rPET Spooled</span>
                          <span className="font-mono text-sm font-bold text-eco">3.55 kg</span>
                        </div>
                        <div className="rounded-xl border border-white/[0.08] bg-black/40 p-2">
                          <span className="text-[9px] uppercase text-mist-400 block">Farm Status</span>
                          <span className="font-mono text-sm font-bold text-volt">3/4 Busy</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-eco/30 bg-eco/[0.06] p-2.5">
                        <div className="flex items-center gap-2">
                          <QrCode className="size-4 text-eco" />
                          <span className="text-xs text-white">Scan with RePrint App to start</span>
                        </div>
                        <span className="font-mono text-[10px] font-bold text-eco">OTP: 849-210</span>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-volt/30 bg-volt/[0.06] p-3 text-center space-y-2">
                      <Recycle className="size-6 text-volt mx-auto animate-bounce" />
                      <span className="text-xs font-bold text-white block">Insert Clear or Tinted PET Bottle</span>
                      <p className="text-[10px] text-mist-300">Intake iris opens automatically when bottle approaches sensor</p>
                    </div>
                  )}
                </div>
              </div>

              {/* ZONE 5: 6 ILLUMINATED SMART PICKUP LOCKERS (B1–B6) */}
              <div className="rounded-3xl border-2 border-white/15 bg-black/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="size-4 text-volt" />
                    <span className="font-display font-bold text-sm text-white">SMART PICKUP LOCKERS</span>
                  </div>
                  <span className="font-mono text-[10px] text-mist-400">SLOTS B1 – B6</span>
                </div>

                {/* 2x3 Grid of Lockers */}
                <div className="grid grid-cols-3 gap-2.5">
                  {lockers.map((l) => {
                    const isB2 = l.id === 'B2'
                    const isOpen = isB2 && lockerOpened

                    return (
                      <div
                        key={l.id}
                        onClick={() => handleLockerClick(l)}
                        className={`group relative cursor-pointer rounded-2xl border-2 p-3 min-h-[105px] flex flex-col justify-between transition-all duration-300 ${
                          isOpen
                            ? 'border-eco bg-eco/20 shadow-[0_0_20px_rgba(52,211,153,0.3)]'
                            : l.border + ' ' + l.bg
                        }`}
                      >
                        {/* Locker Door Simulation */}
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-sm font-bold text-white">{l.id}</span>
                          {isOpen ? (
                            <Unlock className="size-3.5 text-eco" />
                          ) : (
                            <Lock className="size-3.5 text-mist-400 group-hover:text-white" />
                          )}
                        </div>

                        {/* Locker Status / Content */}
                        <div className="space-y-1">
                          {isB2 ? (
                            <div>
                              <span className="font-mono text-[10px] font-bold text-eco block">
                                {isOpen ? 'OPEN' : 'READY'}
                              </span>
                              <span className="text-[9px] text-mist-200 line-clamp-1">
                                Phone Stand
                              </span>
                            </div>
                          ) : (
                            <span className={`font-mono text-[10px] ${l.color}`}>
                              {l.label}
                            </span>
                          )}
                        </div>

                        {/* Interactive Hint */}
                        {isB2 && (
                          <span className="text-[8px] font-mono uppercase text-eco/80">
                            {isOpen ? 'Click to close' : 'Click to unlock'}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>

                {/* Locker B2 Unlocked Drawer Notification */}
                {lockerOpened && (
                  <div className="rounded-2xl border border-eco/40 bg-eco/10 p-3 flex items-center justify-between animate-rise">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-5 text-eco shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-white block">Locker B2 Solenoid Released!</span>
                        <span className="text-[11px] text-mist-300">Grab your freshly printed Minimalist Phone Stand.</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onZoneClick('zone-5')}
                      className="text-xs font-mono text-eco hover:underline"
                    >
                      View Specs →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* KIOSK BASE & SERVICE ACCESS */}
          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] font-mono text-mist-400">
            <div className="flex items-center gap-4">
              <span
                onClick={() => onZoneClick('zone-6-waste')}
                className="cursor-pointer hover:text-eco transition"
              >
                LEFT BASE: Scrap Bin (38% full)
              </span>
              <span className="text-white/20">|</span>
              <span
                onClick={() => onZoneClick('zone-6-power')}
                className="cursor-pointer hover:text-volt transition"
              >
                RIGHT BASE: 24V PSU & PLC (Normal)
              </span>
            </div>
            <span className="text-white/40">IP54 WEATHER SEALED</span>
          </div>
        </div>
      </div>
    </div>
  )
}
