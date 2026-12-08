import { useState, useEffect, useRef } from 'react'
import {
  Activity,
  ArrowRight,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Cpu,
  FastForward,
  Flame,
  Layers,
  Lock,
  Pause,
  Play,
  Recycle,
  RotateCcw,
  Sparkles,
  Unlock,
  Volume2,
  Zap,
} from 'lucide-react'
import { MATERIAL_FLOW_STAGES } from './blueprintData'
import { sound } from './AudioFeedback'

export default function MaterialFlowView({ onZoneClick, initialStageIndex = 0 }) {
  const [currentStageIdx, setCurrentStageIdx] = useState(initialStageIndex)
  const [isPlaying, setIsPlaying] = useState(true)
  const [speed, setSpeed] = useState(1) // 0.5x, 1x, 2x, 4x
  const [progress, setProgress] = useState(0) // 0 to 100 within current stage

  const stage = MATERIAL_FLOW_STAGES[currentStageIdx] || MATERIAL_FLOW_STAGES[0]

  useEffect(() => {
    if (!isPlaying) return

    const intervalTime = 50
    const stepIncrement = (intervalTime / (stage.durationSec * 1000)) * 100 * speed

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + stepIncrement >= 100) {
          // Advance to next stage or loop
          sound.playScan()
          if (currentStageIdx < MATERIAL_FLOW_STAGES.length - 1) {
            setCurrentStageIdx((idx) => idx + 1)
            return 0
          } else {
            // Reached Locker B2!
            sound.playUnlock()
            setCurrentStageIdx(0)
            return 0
          }
        }
        return prev + stepIncrement
      })
    }, intervalTime)

    return () => clearInterval(timer)
  }, [isPlaying, currentStageIdx, speed, stage])

  const jumpToStage = (idx) => {
    sound.playClick()
    setCurrentStageIdx(idx)
    setProgress(0)
  }

  const restartFlow = () => {
    sound.playSuccess()
    setCurrentStageIdx(0)
    setProgress(0)
    setIsPlaying(true)
  }

  // Calculate overall total pipeline progress (0 to 100%)
  const totalStages = MATERIAL_FLOW_STAGES.length
  const overallPercent = Math.min(
    100,
    Math.round(((currentStageIdx + progress / 100) / totalStages) * 100)
  )

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[840px] py-4 select-none">
      {/* Top Simulation Telemetry HUD */}
      <div className="w-full max-w-5xl mb-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-xl border border-white/10 backdrop-blur">
          <span className="size-2 rounded-full bg-volt animate-ping" />
          <span className="text-white font-bold">CIRCULAR ECONOMY MATERIAL PIPELINE</span>
          <span className="text-white/20">|</span>
          <span className="text-volt">STAGE {stage.step} OF 6</span>
        </div>

        {/* Speed Controls & Restart */}
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-white/10 bg-black/40 p-0.5">
            {[0.5, 1, 2, 4].map((s) => (
              <button
                key={s}
                onClick={() => {
                  sound.playClick()
                  setSpeed(s)
                }}
                className={`rounded px-2 py-0.5 text-[11px] font-mono transition ${
                  speed === s ? 'bg-volt text-ink-950 font-bold' : 'text-mist-400 hover:text-white'
                }`}
              >
                {s}×
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              sound.playClick()
              setIsPlaying(!isPlaying)
            }}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-white hover:bg-white/10 transition"
          >
            {isPlaying ? <Pause className="size-3.5 fill-current" /> : <Play className="size-3.5 fill-current" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            onClick={restartFlow}
            className="flex items-center gap-1.5 rounded-lg bg-eco px-3 py-1 text-xs font-bold text-ink-950 hover:bg-eco-deep hover:text-white transition shadow-md shadow-eco/20"
          >
            <RotateCcw className="size-3.5" />
            <span>Drop New Bottle</span>
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MAIN ANIMATED MATERIAL FLOW SCHEMATIC BOARD
      ───────────────────────────────────────────────────────────── */}
      <div className="relative w-full max-w-5xl rounded-3xl border-2 border-white/15 bg-[#050a0d] p-6 shadow-2xl overflow-hidden ring-1 ring-white/5">
        {/* Subtle grid backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" />

        {/* TIMELINE PROGRESS SCRUBBER BAR */}
        <div className="relative mb-6 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-white font-semibold flex items-center gap-2">
              <span className="size-2 rounded-full bg-eco animate-pulse" />
              <span>Current Phase: {stage.title}</span>
            </span>
            <span className="text-eco font-bold">{overallPercent}% Complete</span>
          </div>

          {/* Stepper Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            {MATERIAL_FLOW_STAGES.map((s, idx) => {
              const isPast = idx < currentStageIdx
              const isCurrent = idx === currentStageIdx

              return (
                <button
                  key={s.id}
                  onClick={() => jumpToStage(idx)}
                  className={`group relative flex flex-col rounded-xl border p-2 text-left transition-all ${
                    isCurrent
                      ? 'border-volt bg-volt/20 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                      : isPast
                      ? 'border-eco/40 bg-eco/5 hover:border-eco'
                      : 'border-white/10 bg-black/40 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-mist-400">
                      0{s.step}
                    </span>
                    {isPast && <CheckCircle2 className="size-3 text-eco" />}
                    {isCurrent && <span className="size-1.5 rounded-full bg-volt animate-ping" />}
                  </div>
                  <span className="font-mono text-[11px] font-bold text-white truncate mt-1">
                    {s.id.toUpperCase()}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Progress fill bar */}
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-eco via-volt to-emerald-400 transition-all duration-100 ease-linear"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            ACTIVE STAGE CARD & DYNAMIC TELEMETRY HUD
        ───────────────────────────────────────────────────────────── */}
        <div className="mb-6 rounded-2xl border-2 border-volt/30 bg-volt/[0.04] p-5 shadow-lg space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-volt/20 px-2 py-0.5 font-mono text-[10px] font-bold text-volt">
                  PHASE {stage.step} / 06
                </span>
                <span className="font-mono text-[11px] text-mist-400">
                  Target: {stage.tower.toUpperCase()} TOWER · {stage.zone.toUpperCase()}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white tracking-tight">
                {stage.title}
              </h3>
            </div>

            <button
              onClick={() => {
                sound.playClick()
                onZoneClick(stage.zone)
              }}
              className="self-start sm:self-auto flex items-center gap-1.5 rounded-xl border border-volt/40 bg-volt/10 px-3 py-1.5 font-mono text-xs text-volt hover:bg-volt hover:text-ink-950 transition"
            >
              <Cpu className="size-3.5" />
              <span>Inspect Hardware Specs →</span>
            </button>
          </div>

          <p className="text-xs text-mist-200 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/[0.06]">
            {stage.summary}
          </p>

          {/* Live Dynamic Telemetry Stream */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
            {Object.entries(stage.telemetry).map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/10 bg-black/60 p-2.5 space-y-0.5">
                <span className="text-[10px] uppercase text-mist-400 block truncate">
                  {k.replace(/([A-Z])/g, ' $1')}
                </span>
                <span className="font-bold text-white truncate block">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            VECTOR MATERIAL FLOW PATH VISUALIZATION CANVAS
        ───────────────────────────────────────────────────────────── */}
        <div className="relative min-h-[380px] rounded-2xl border border-white/10 bg-black/70 p-5 overflow-hidden">
          {/* Schematic Tower Boundaries */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
            {/* LEFT TOWER (550 mm): RECYCLING */}
            <div className="relative rounded-2xl border border-eco/30 bg-eco/[0.02] p-4 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between border-b border-eco/20 pb-2">
                <span className="font-mono text-xs font-bold text-eco">LEFT TOWER (550 mm): RECYCLING</span>
                <span className="font-mono text-[10px] text-mist-400">Stages 1 → 2 → 3</span>
              </div>

              {/* Stage 1: Intake Box */}
              <div
                className={`rounded-xl border p-3 transition-all ${
                  currentStageIdx === 0
                    ? 'border-eco bg-eco/20 shadow-[0_0_20px_rgba(52,211,153,0.35)] scale-[1.02]'
                    : 'border-white/10 bg-black/40 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-white">Zone 1: Bottle Intake</span>
                  <span className="text-eco">NIR 1600nm</span>
                </div>
                {currentStageIdx === 0 && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="size-4 rounded-full bg-eco animate-ping" />
                    <span className="text-[11px] font-mono text-eco">Scanning resin: PET #1 verified</span>
                  </div>
                )}
              </div>

              {/* Stage 2: Prep Box */}
              <div
                className={`rounded-xl border p-3 transition-all ${
                  currentStageIdx === 1
                    ? 'border-amber-400 bg-amber-400/20 shadow-[0_0_20px_rgba(251,191,36,0.35)] scale-[1.02]'
                    : 'border-white/10 bg-black/40 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-white">Zone 2: Guillotine & 85°C Dry</span>
                  <span className="text-amber-300">Shearing 9.2mm Ribbon</span>
                </div>
                {currentStageIdx === 1 && (
                  <div className="mt-2 flex items-center gap-2">
                    <Flame className="size-4 text-amber-400 animate-bounce" />
                    <span className="text-[11px] font-mono text-amber-200">Flash-drying moisture &lt; 0.02%</span>
                  </div>
                )}
              </div>

              {/* Stage 3: Pullstruder Box */}
              <div
                className={`rounded-xl border p-3 transition-all ${
                  currentStageIdx === 2
                    ? 'border-volt bg-volt/20 shadow-[0_0_20px_rgba(34,211,238,0.35)] scale-[1.02]'
                    : 'border-white/10 bg-black/40 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-white">Zone 3: Pullstruder Extrusion</span>
                  <span className="text-volt">245°C Die → 1.75mm</span>
                </div>
                {currentStageIdx === 2 && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="size-4 rounded-full border-2 border-dashed border-volt animate-spin" />
                    <span className="text-[11px] font-mono text-volt">Laser micrometer: 1.751 mm calibrated</span>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT TOWER (650 mm): PRINT FARM & LOCKERS */}
            <div className="relative rounded-2xl border border-volt/30 bg-volt/[0.02] p-4 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between border-b border-volt/20 pb-2">
                <span className="font-mono text-xs font-bold text-volt">RIGHT TOWER (650 mm): PRINT FARM</span>
                <span className="font-mono text-[10px] text-mist-400">Stages 4 → 5 → 6</span>
              </div>

              {/* Stage 4: PTFE Umbilical Conduit */}
              <div
                className={`rounded-xl border p-3 transition-all ${
                  currentStageIdx === 3
                    ? 'border-volt bg-volt/20 shadow-[0_0_20px_rgba(34,211,238,0.35)] scale-[1.02]'
                    : 'border-white/10 bg-black/40 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-white">Bridge: PTFE Umbilical Conduit</span>
                  <span className="text-volt">Left → Right Transfer</span>
                </div>
                {currentStageIdx === 3 && (
                  <div className="mt-2 flex items-center gap-2">
                    <ArrowRight className="size-4 text-volt animate-pulse" />
                    <span className="text-[11px] font-mono text-volt">Feeding filament into Printer #2</span>
                  </div>
                )}
              </div>

              {/* Stage 5: 3D Print Farm */}
              <div
                className={`rounded-xl border p-3 transition-all ${
                  currentStageIdx === 4
                    ? 'border-eco bg-eco/20 shadow-[0_0_20px_rgba(52,211,153,0.35)] scale-[1.02]'
                    : 'border-white/10 bg-black/40 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-white">Zone 4: 45° Belt 3D Printer Farm</span>
                  <span className="text-eco">CoreXY Depositing</span>
                </div>
                {currentStageIdx === 4 && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full bg-eco animate-shimmer" style={{ width: '85%' }} />
                    </div>
                    <span className="text-[11px] font-mono text-eco">Ejecting Stand</span>
                  </div>
                )}
              </div>

              {/* Stage 6: Smart Locker B2 */}
              <div
                className={`rounded-xl border p-3 transition-all ${
                  currentStageIdx === 5
                    ? 'border-eco bg-eco/30 shadow-[0_0_25px_rgba(52,211,153,0.45)] scale-[1.02]'
                    : 'border-white/10 bg-black/40 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-white">Zone 5: Smart Locker B2</span>
                  <span className="text-eco font-bold">SOLENOID UNLOCKED</span>
                </div>
                {currentStageIdx === 5 && (
                  <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-eco">
                    <span className="flex items-center gap-1.5">
                      <Unlock className="size-4" />
                      <span>Phone Stand Ready for Customer Pickup!</span>
                    </span>
                    <span className="bg-eco text-ink-950 font-bold px-2 py-0.5 rounded">
                      SUCCESS
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
