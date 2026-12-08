import { useState } from 'react'
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Boxes,
  Cpu,
  Eye,
  Fan,
  Flame,
  Gauge,
  Layers,
  Lock,
  Maximize2,
  Printer,
  Radio,
  Recycle,
  Sparkles,
  Thermometer,
  Wrench,
  Zap,
} from 'lucide-react'
import { sound } from './AudioFeedback'

export default function InternalXRayView({
  onZoneClick,
  activeZoneId,
  showDimensions = true,
  showSensors = true,
  showPowerBus = false,
  isDeckSlideOut = false,
  onToggleDeckSlide,
}) {
  const [hoveredZone, setHoveredZone] = useState(null)
  const [mobileTower, setMobileTower] = useState('all') // 'all' | 'left' | 'right'

  const handleZoneSelect = (zoneId) => {
    sound.playClick()
    onZoneClick(zoneId)
  }

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[820px] py-4 select-none">
      {/* CAD Overlay Controls & Caliper Badges */}
      <div className="w-full max-w-5xl mb-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur">
          <span className="size-2 rounded-full bg-eco animate-pulse" />
          <span className="text-white font-semibold">CAD X-RAY INTERNAL CUTAWAY</span>
          <span className="text-white/20">|</span>
          <span className="text-mist-400">SCALE 1:12 · DUAL-TOWER CHASSIS</span>
        </div>

        {/* Slide-out Pullstruder Deck Action */}
        <button
          onClick={() => {
            sound.playClick()
            onToggleDeckSlide && onToggleDeckSlide()
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
            isDeckSlideOut
              ? 'bg-amber-400/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.3)]'
              : 'bg-white/5 border-white/10 text-mist-300 hover:border-volt/40 hover:text-white'
          }`}
        >
          <Layers className="size-3.5" />
          <span>{isDeckSlideOut ? 'Deck Extended (450mm Rails)' : 'Extend Pullstruder Deck (Rails)'}</span>
        </button>
      </div>

      {/* Mobile Tower Focus Switcher (Visible on iPhone / Mobile viewports) */}
      <div className="flex md:hidden w-full max-w-5xl items-center justify-between rounded-2xl border border-white/10 bg-black/60 p-1 mb-3 text-xs font-mono">
        <button
          onClick={() => {
            sound.playClick()
            setMobileTower('all')
          }}
          className={`flex-1 py-1.5 rounded-xl text-center transition font-semibold ${
            mobileTower === 'all'
              ? 'bg-white/20 text-white shadow'
              : 'text-mist-400 hover:text-white'
          }`}
        >
          Both Towers (1200mm)
        </button>
        <button
          onClick={() => {
            sound.playClick()
            setMobileTower('left')
          }}
          className={`flex-1 py-1.5 rounded-xl text-center transition font-semibold ${
            mobileTower === 'left'
              ? 'bg-eco text-ink-950 shadow'
              : 'text-mist-400 hover:text-white'
          }`}
        >
          Left: Recycling (550mm)
        </button>
        <button
          onClick={() => {
            sound.playClick()
            setMobileTower('right')
          }}
          className={`flex-1 py-1.5 rounded-xl text-center transition font-semibold ${
            mobileTower === 'right'
              ? 'bg-volt text-ink-950 shadow'
              : 'text-mist-400 hover:text-white'
          }`}
        >
          Right: Print Farm (650mm)
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MAIN CAD BLUEPRINT SCHEMATIC CANVAS
      ───────────────────────────────────────────────────────────── */}
      <div className="relative w-full max-w-5xl rounded-3xl border-2 border-white/15 bg-[#050a0d] p-4 sm:p-6 shadow-2xl overflow-hidden ring-1 ring-white/5">
        {/* Subtle Engineering Grid Backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" />

        {/* TOP CALIPER DIMENSION (1200 mm TOTAL WIDTH) */}
        {showDimensions && (
          <div className="relative mb-4 flex items-center justify-between text-[11px] font-mono text-mist-400 border-b border-dashed border-white/20 pb-2">
            <span className="text-white/40">|← 0 mm</span>
            <div className="flex-1 flex items-center justify-center gap-2">
              <div className="h-px flex-1 bg-white/20" />
              <span className="text-eco font-bold bg-black/80 px-2 py-0.5 rounded border border-eco/30">
                TOTAL WIDTH: 1200 mm
              </span>
              <div className="h-px flex-1 bg-white/20" />
            </div>
            <span className="text-white/40">1200 mm →|</span>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            HEADER GANTRY: EXHAUST AIR SCRUBBER & 5G CLOUD ROUTER
        ───────────────────────────────────────────────────────────── */}
        <div
          onClick={() => handleZoneSelect('zone-header')}
          onMouseEnter={() => setHoveredZone('zone-header')}
          onMouseLeave={() => setHoveredZone(null)}
          className={`relative mb-4 cursor-pointer rounded-2xl border-2 p-3 transition-all duration-300 ${
            hoveredZone === 'zone-header' || activeZoneId === 'zone-header'
              ? 'border-volt bg-volt/[0.08] shadow-[0_0_25px_rgba(34,211,238,0.25)]'
              : 'border-white/10 bg-white/[0.02]'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="rounded bg-volt/20 px-2 py-0.5 font-mono text-[10px] font-bold text-volt">
                TOP HEADER
              </span>
              <span className="font-display font-bold text-sm text-white">
                IoT & Dual Exhaust Air Scrubber
              </span>
              <span className="font-mono text-[10px] text-mist-400">SYS-Z00-EXHAUST</span>
            </div>

            {/* Live Telemetry Pill */}
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="flex items-center gap-1 text-volt">
                <Fan className="size-3 animate-spin" /> 420 m³/h
              </span>
              <span className="flex items-center gap-1 text-eco">
                <Radio className="size-3" /> 5G MIMO · 18ms
              </span>
            </div>
          </div>

          {/* Sub-assembly Hardware Icons Bar */}
          <div className="mt-2 grid grid-cols-4 gap-2 text-[10px] font-mono text-mist-300">
            <div className="flex items-center gap-1.5 rounded-lg bg-black/50 p-1.5 border border-white/[0.06]">
              <Fan className="size-3 text-volt" />
              <span>Dual EBM-Papst Centrifugal Blowers</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-black/50 p-1.5 border border-white/[0.06]">
              <Activity className="size-3 text-eco" />
              <span>H14 HEPA (99.975% @ 0.3µm)</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-black/50 p-1.5 border border-white/[0.06]">
              <Layers className="size-3 text-amber-400" />
              <span>1.8 kg Virgin Carbon Pellets</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-black/50 p-1.5 border border-white/[0.06]">
              <Radio className="size-3 text-volt" />
              <span>Teltonika RUTX14 5G Router</span>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            DUAL-TOWER MAIN BODY
            LEFT TOWER (550 mm) | RIGHT TOWER (650 mm)
        ───────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* =========================================================
              LEFT TOWER: RECYCLING SUBSYSTEM (550 mm)
              Zone 1 (Intake) -> Zone 2 (Prep) -> Zone 3 (Pullstruder) -> Zone 6 (Waste)
          ========================================================= */}
          <div className={`md:col-span-5 ${mobileTower === 'right' ? 'hidden md:flex' : 'flex'} flex-col gap-4`}>
            {/* Tower Width Caliper Header */}
            {showDimensions && (
              <div className="flex items-center justify-between text-[11px] font-mono text-eco border-b border-eco/30 pb-1">
                <span>LEFT TOWER: RECYCLING</span>
                <span className="font-bold">WIDTH: 550 mm</span>
              </div>
            )}

            {/* ────────── ZONE 1: SMART INTAKE ────────── */}
            <div
              onClick={() => handleZoneSelect('zone-1')}
              onMouseEnter={() => setHoveredZone('zone-1')}
              onMouseLeave={() => setHoveredZone(null)}
              className={`relative cursor-pointer rounded-2xl border-2 p-3.5 transition-all duration-300 ${
                hoveredZone === 'zone-1' || activeZoneId === 'zone-1'
                  ? 'border-eco bg-eco/[0.08] shadow-[0_0_20px_rgba(52,211,153,0.25)]'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-eco/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-eco">
                    ZONE 1
                  </span>
                  <span className="font-display font-bold text-sm text-white">Smart Intake</span>
                </div>
                <span className="font-mono text-[10px] text-eco">NIR 1600nm · ±0.1g</span>
              </div>

              {/* Vector Graphic: Intake Barrel & Optical Sensors */}
              <div className="rounded-xl border border-white/[0.08] bg-black/60 p-2.5 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <div className="flex items-center gap-1.5 text-mist-300">
                    <Recycle className="size-3.5 text-eco" />
                    <span>Motorized Drop Port</span>
                  </div>
                  <span className="text-eco">Status: Ready</span>
                </div>

                {/* Laser & NIR scan line simulation */}
                <div className="relative h-6 w-full rounded-lg bg-ink-900 border border-white/10 flex items-center px-3 overflow-hidden">
                  <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-eco to-transparent animate-pulse" />
                  <span className="absolute right-2 font-mono text-[9px] text-eco/80">Hamamatsu NIR Array</span>
                </div>

                {showSensors && (
                  <div className="flex justify-between text-[9px] font-mono text-mist-400">
                    <span>4x 5kg Load Cells</span>
                    <span>Omron Laser Curtain</span>
                  </div>
                )}
              </div>
            </div>

            {/* Gravity Connector Arrow */}
            <div className="flex justify-center -my-2">
              <ArrowDown className="size-4 text-white/30 animate-pulse" />
            </div>

            {/* ────────── ZONE 2: PREP & FLASH DRY ────────── */}
            <div
              onClick={() => handleZoneSelect('zone-2')}
              onMouseEnter={() => setHoveredZone('zone-2')}
              onMouseLeave={() => setHoveredZone(null)}
              className={`relative cursor-pointer rounded-2xl border-2 p-3.5 transition-all duration-300 ${
                hoveredZone === 'zone-2' || activeZoneId === 'zone-2'
                  ? 'border-amber-400 bg-amber-400/[0.08] shadow-[0_0_20px_rgba(251,191,36,0.25)]'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-amber-400/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-300">
                    ZONE 2
                  </span>
                  <span className="font-display font-bold text-sm text-white">Prep & Flash Dry</span>
                </div>
                <span className="font-mono text-[10px] text-amber-300">85°C Tunnel</span>
              </div>

              {/* Rotary Guillotine & Hot Air graphic */}
              <div className="rounded-xl border border-white/[0.08] bg-black/60 p-2.5 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-mist-300">Rotary Guillotine (Cuts Cap & Base)</span>
                  <span className="text-white/60">360 RPM</span>
                </div>

                {/* Heat tunnel visual */}
                <div className="relative h-6 w-full rounded-lg bg-amber-950/30 border border-amber-400/30 flex items-center justify-between px-3">
                  <div className="flex items-center gap-1 text-[9px] font-mono text-amber-300">
                    <Flame className="size-3" />
                    <span>85°C PTC Vortex Air Flow</span>
                  </div>
                  <span className="font-mono text-[9px] text-amber-200">&lt; 0.02% H₂O</span>
                </div>

                <div className="text-[9px] font-mono text-mist-400 flex justify-between">
                  <span>9.2mm Slitting Arbor</span>
                  <span className="text-rose-400">Scrap ↓ to Zone 6</span>
                </div>
              </div>
            </div>

            {/* Gravity Connector Arrow */}
            <div className="flex justify-center -my-2">
              <ArrowDown className="size-4 text-white/30 animate-pulse" />
            </div>

            {/* ────────── ZONE 3: PULLSTRUDER DECK (SLIDES OUT ON RAILS) ────────── */}
            <div
              onClick={() => handleZoneSelect('zone-3')}
              onMouseEnter={() => setHoveredZone('zone-3')}
              onMouseLeave={() => setHoveredZone(null)}
              className={`relative cursor-pointer rounded-2xl border-2 p-3.5 transition-all duration-300 ${
                isDeckSlideOut
                  ? 'translate-x-3 border-volt bg-volt/[0.12] shadow-[0_0_25px_rgba(34,211,238,0.35)]'
                  : hoveredZone === 'zone-3' || activeZoneId === 'zone-3'
                  ? 'border-volt bg-volt/[0.08] shadow-[0_0_20px_rgba(34,211,238,0.25)]'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-volt/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-volt">
                    ZONE 3
                  </span>
                  <span className="font-display font-bold text-sm text-white">Pullstruder Deck</span>
                </div>
                <span className="font-mono text-[10px] text-volt">Accuride Rails (450mm)</span>
              </div>

              {/* Extruder & Splicer Mechanics Box */}
              <div className="rounded-xl border border-white/[0.08] bg-black/60 p-2.5 space-y-2">
                {/* Die & Spooler */}
                <div className="flex items-center justify-between bg-black/50 p-2 rounded-lg border border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <div className="size-6 rounded-full border-2 border-dashed border-volt animate-spin-slow" />
                    <div>
                      <span className="font-mono text-[10px] font-bold text-white block">Tension Spooler</span>
                      <span className="text-[9px] font-mono text-mist-400">NEMA 23 Capstan</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[10px] font-bold text-amber-300 block">246.5 °C Die</span>
                    <span className="text-[9px] font-mono text-eco">1.75mm ±0.03</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono text-mist-300">
                  <div className="rounded bg-black/40 p-1 border border-white/[0.04]">
                    <span>35kHz Ultrasonic Splicer</span>
                  </div>
                  <div className="rounded bg-black/40 p-1 border border-white/[0.04] text-right">
                    <span>Keyence Laser Micrometer</span>
                  </div>
                </div>

                {/* Bowden Umbilical Lead out banner */}
                <div className="flex items-center justify-between rounded-lg bg-volt/10 border border-volt/30 px-2 py-1 text-[9px] font-mono text-volt">
                  <span>PTFE Bowden Guide Tube</span>
                  <span>Routes to Right Tower →</span>
                </div>
              </div>
            </div>

            {/* Gravity Connector Arrow */}
            <div className="flex justify-center -my-2">
              <ArrowDown className="size-4 text-white/30 animate-pulse" />
            </div>

            {/* ────────── ZONE 6 (LEFT): WASTE & MAINTENANCE ────────── */}
            <div
              onClick={() => handleZoneSelect('zone-6-waste')}
              onMouseEnter={() => setHoveredZone('zone-6-waste')}
              onMouseLeave={() => setHoveredZone(null)}
              className={`relative cursor-pointer rounded-2xl border-2 p-3 transition-all duration-300 ${
                hoveredZone === 'zone-6-waste' || activeZoneId === 'zone-6-waste'
                  ? 'border-eco bg-eco/[0.08] shadow-[0_0_20px_rgba(52,211,153,0.25)]'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-mist-300">
                    ZONE 6
                  </span>
                  <span className="font-display font-bold text-sm text-white">Waste & Maintenance</span>
                </div>
                <span className="font-mono text-[10px] text-eco">45L Hopper</span>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-mist-400 bg-black/50 p-2 rounded-xl border border-white/[0.06]">
                <span>HDPE Caps & Scrap Bottoms</span>
                <span className="text-white font-bold">38% Full (228 caps)</span>
              </div>
            </div>
          </div>

          {/* =========================================================
              RIGHT TOWER: PRINT FARM (650 mm)
              Zone 4 (4x 3D Printers) -> Gravity Chutes -> Zone 5 (Lockers) -> Zone 6 (Power)
          ========================================================= */}
          <div className={`md:col-span-7 ${mobileTower === 'left' ? 'hidden md:flex' : 'flex'} flex-col gap-4`}>
            {/* Tower Width Caliper Header */}
            {showDimensions && (
              <div className="flex items-center justify-between text-[11px] font-mono text-volt border-b border-volt/30 pb-1">
                <span>RIGHT TOWER: PRINT FARM</span>
                <span className="font-bold">WIDTH: 650 mm</span>
              </div>
            )}

            {/* ────────── ZONE 4: 4x 3D PRINTER ARRAY (45° BELT) ────────── */}
            <div
              onClick={() => handleZoneSelect('zone-4')}
              onMouseEnter={() => setHoveredZone('zone-4')}
              onMouseLeave={() => setHoveredZone(null)}
              className={`relative cursor-pointer rounded-2xl border-2 p-4 transition-all duration-300 ${
                hoveredZone === 'zone-4' || activeZoneId === 'zone-4'
                  ? 'border-volt bg-volt/[0.08] shadow-[0_0_25px_rgba(34,211,238,0.25)]'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-volt/20 px-2 py-0.5 font-mono text-[9px] font-bold text-volt">
                    ZONE 4
                  </span>
                  <span className="font-display font-bold text-base text-white">
                    4x CoreXY 45° Belt 3D Printer Farm
                  </span>
                </div>
                <span className="font-mono text-[10px] text-volt">Continuous Ejection</span>
              </div>

              {/* 2x2 Grid of Printers */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: '1', name: 'Printer #1', status: '82%', job: 'Hex Coaster', color: 'text-volt', tag: 'PRINTING' },
                  { id: '2', name: 'Printer #2', status: '64%', job: 'Phone Stand', color: 'text-eco', tag: 'ACTIVE (Target B2)' },
                  { id: '3', name: 'Printer #3', status: '100%', job: 'Cooling / Eject', color: 'text-amber-400', tag: 'EJECTING' },
                  { id: '4', name: 'Printer #4', status: '0%', job: 'Idle / Ready', color: 'text-mist-400', tag: 'AVAILABLE' },
                ].map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-white/10 bg-black/60 p-2.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-white">{p.name}</span>
                      <span className={`font-mono text-[9px] font-bold ${p.color}`}>{p.tag}</span>
                    </div>

                    {/* Animated 45° Belt Conveyor Graphic */}
                    <div className="relative h-12 w-full rounded-lg bg-[#070f14] border border-white/[0.06] overflow-hidden flex items-center justify-between px-2">
                      {/* Moving Toolhead */}
                      <div className="absolute top-1 left-2 h-2 w-5 rounded bg-volt animate-nozzle" />
                      {/* 45° belt stripes */}
                      <div className="absolute inset-0 bg-stripes opacity-15" />
                      <div className="relative z-10 text-[9px] font-mono text-mist-300">
                        <span>{p.job}</span>
                      </div>
                      <span className="relative z-10 font-mono text-xs font-bold text-white">{p.status}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Gravity Drop Path Indicators */}
              <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-mist-400 border-t border-white/10 pt-2">
                <span>Stainless PEI Belt Conveyor</span>
                <span className="text-eco flex items-center gap-1">
                  <ArrowDown className="size-3" /> Auto Gravity Drop Chutes
                </span>
              </div>
            </div>

            {/* Gravity Connector Arrow */}
            <div className="flex justify-center -my-2">
              <ArrowDown className="size-4 text-white/30 animate-pulse" />
            </div>

            {/* ────────── ZONE 5: SMART PICKUP LOCKERS (B1–B6) ────────── */}
            <div
              onClick={() => handleZoneSelect('zone-5')}
              onMouseEnter={() => setHoveredZone('zone-5')}
              onMouseLeave={() => setHoveredZone(null)}
              className={`relative cursor-pointer rounded-2xl border-2 p-3.5 transition-all duration-300 ${
                hoveredZone === 'zone-5' || activeZoneId === 'zone-5'
                  ? 'border-eco bg-eco/[0.08] shadow-[0_0_20px_rgba(52,211,153,0.25)]'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-eco/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-eco">
                    ZONE 5
                  </span>
                  <span className="font-display font-bold text-sm text-white">
                    Smart Pickup Lockers (Slots B1–B6)
                  </span>
                </div>
                <span className="font-mono text-[10px] text-eco">Solenoid & IR Beam</span>
              </div>

              {/* 2x3 Grid of CAD Lockers */}
              <div className="grid grid-cols-3 gap-2">
                {['B1', 'B2', 'B3', 'B4', 'B5', 'B6'].map((slot) => {
                  const isB2 = slot === 'B2'
                  return (
                    <div
                      key={slot}
                      className={`rounded-xl border p-2 flex items-center justify-between font-mono text-xs ${
                        isB2
                          ? 'border-eco bg-eco/20 text-eco font-bold'
                          : 'border-white/10 bg-black/50 text-mist-400'
                      }`}
                    >
                      <span>{slot}</span>
                      <span className="text-[9px] font-normal">
                        {isB2 ? 'READY (Stand)' : slot === 'B1' ? 'Reserved' : 'Empty'}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Gravity Connector Arrow */}
            <div className="flex justify-center -my-2">
              <ArrowDown className="size-4 text-white/30 animate-pulse" />
            </div>

            {/* ────────── ZONE 6 (RIGHT): POWER & ELECTRONICS ────────── */}
            <div
              onClick={() => handleZoneSelect('zone-6-power')}
              onMouseEnter={() => setHoveredZone('zone-6-power')}
              onMouseLeave={() => setHoveredZone(null)}
              className={`relative cursor-pointer rounded-2xl border-2 p-3.5 transition-all duration-300 ${
                hoveredZone === 'zone-6-power' || activeZoneId === 'zone-6-power'
                  ? 'border-volt bg-volt/[0.08] shadow-[0_0_20px_rgba(34,211,238,0.25)]'
                  : 'border-white/10 bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-mist-300">
                    ZONE 6
                  </span>
                  <span className="font-display font-bold text-sm text-white">Power & Electronics</span>
                </div>
                <span className="font-mono text-[10px] text-volt">Mean Well 24V 960W PSU</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
                <div className="rounded-lg bg-black/60 p-2 border border-white/[0.06]">
                  <span className="text-mist-400 block text-[9px]">UPS Backup</span>
                  <span className="text-white font-semibold">1500VA LiFePO4</span>
                </div>
                <div className="rounded-lg bg-black/60 p-2 border border-white/[0.06]">
                  <span className="text-mist-400 block text-[9px]">Main PLC</span>
                  <span className="text-eco font-semibold">STM32H7 Dual-Core</span>
                </div>
                <div className="rounded-lg bg-black/60 p-2 border border-white/[0.06]">
                  <span className="text-mist-400 block text-[9px]">Host Computer</span>
                  <span className="text-volt font-semibold">RPi CM4 8GB</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            PTFE UMBILICAL TUBE CONNECTOR (SVG OVERLAY BRIDGING TOWERS)
        ───────────────────────────────────────────────────────────── */}
        <div className="relative my-4 rounded-xl border border-dashed border-volt/40 bg-volt/[0.03] p-2 flex items-center justify-between font-mono text-[11px] text-volt">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-volt animate-ping" />
            <span>LOW-FRICTION PTFE BOWDEN UMBILICAL (ID 2.0 mm / OD 4.0 mm)</span>
          </span>
          <span className="text-white/60">Feeds 1.75mm rPET Filament from Left Zone 3 to Right Zone 4 Printers</span>
        </div>

        {/* BOTTOM CALIPER FOOTER */}
        {showDimensions && (
          <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-mist-400 border-t border-dashed border-white/20 pt-2">
            <span>TOTAL HEIGHT: 1950 mm</span>
            <span className="text-eco">CLICK ANY ZONE TO INSPECT FULL ENGINEERING SPEC SHEET</span>
            <span>DEPTH: 750 mm</span>
          </div>
        )}
      </div>
    </div>
  )
}
