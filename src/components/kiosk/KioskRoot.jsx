import { useState } from 'react'
import {
  Camera,
  CheckCircle2,
  Cpu,
  Layers,
  Lock,
  Maximize2,
  Minimize2,
  Package,
  Radio,
  Recycle,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react'
import { sound } from '../blueprint/AudioFeedback'
import FlowPickupLocker from './FlowPickupLocker'
import FlowRecycleDeposit from './FlowRecycleDeposit'
import KioskHeader from './KioskHeader'
import KioskHomeScreen from './KioskHomeScreen'
import KioskStatusTicker from './KioskStatusTicker'

// Kiosk active screen view
export const KIOSK_VIEW = {
  IDLE_HOME: 'IDLE_HOME',
  FLOW_RECYCLE: 'FLOW_RECYCLE',
  FLOW_PICKUP: 'FLOW_PICKUP',
}

export default function KioskRoot() {
  const [currentView, setCurrentView] = useState(KIOSK_VIEW.IDLE_HOME)
  const [lang, setLang] = useState('en')
  const [isMuted, setIsMuted] = useState(false)
  const [frameMode, setFrameMode] = useState('bezel') // 'bezel' (15" industrial machine frame) or 'fullscreen' (display only)

  return (
    <div className="relative min-h-[calc(100vh-60px)] w-full flex flex-col bg-[#020507] text-white overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          TOP PROTOTYPE SIMULATION CONTROL BAR
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-40 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#060b0e] px-4 py-2 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="flex size-2 rounded-full bg-eco animate-pulse" />
          <span className="font-bold text-white uppercase tracking-wider">
            15-INCH TOUCHSCREEN KIOSK PROTOTYPE
          </span>
          <span className="hidden sm:inline-block rounded-md border border-eco/30 bg-eco/10 px-2 py-0.5 text-[10px] text-eco font-bold">
            RVM-04 EMBEDDED
          </span>
        </div>

        {/* Quick Jump Buttons for Reviewing/Testing */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden md:inline text-mist-400 text-[11px]">Quick Flow Jump:</span>
          
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              setCurrentView(KIOSK_VIEW.IDLE_HOME)
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
              currentView === KIOSK_VIEW.IDLE_HOME
                ? 'bg-white text-ink-950 shadow-sm'
                : 'border border-white/10 bg-white/5 text-mist-300 hover:text-white'
            }`}
          >
            1. Idle Home
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick()
              setCurrentView(KIOSK_VIEW.FLOW_RECYCLE)
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
              currentView === KIOSK_VIEW.FLOW_RECYCLE
                ? 'bg-eco text-ink-950 shadow-sm'
                : 'border border-eco/30 bg-eco/10 text-eco hover:bg-eco/20'
            }`}
          >
            2. Flow A: Recycle
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick()
              setCurrentView(KIOSK_VIEW.FLOW_PICKUP)
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
              currentView === KIOSK_VIEW.FLOW_PICKUP
                ? 'bg-volt text-ink-950 shadow-sm'
                : 'border border-volt/30 bg-volt/10 text-volt hover:bg-volt/20'
            }`}
          >
            3. Flow B: Pickup
          </button>

          <span className="text-white/20">|</span>

          {/* Toggle Bezel vs Display only */}
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              setFrameMode(frameMode === 'bezel' ? 'fullscreen' : 'bezel')
            }}
            className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-mist-300 hover:text-white transition cursor-pointer"
            title="Toggle Machine Chassis Bezel Frame"
          >
            {frameMode === 'bezel' ? (
              <>
                <Maximize2 className="size-3.5 text-volt" />
                <span>Full Display</span>
              </>
            ) : (
              <>
                <Minimize2 className="size-3.5 text-eco" />
                <span>15" Machine Frame</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MAIN KIOSK VIEWPORT CONTAINER
      ───────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto">
        {frameMode === 'bezel' ? (
          /* 15-INCH INDUSTRIAL MACHINE BEZEL FRAME */
          <div className="relative w-full max-w-[1100px] rounded-[32px] border-4 border-[#24353d] bg-gradient-to-b from-[#142027] via-[#0c1419] to-[#070c0f] p-4 sm:p-6 shadow-[0_25px_80px_rgba(0,0,0,0.95)] ring-1 ring-white/10 flex flex-col my-auto">
            {/* Top Chassis Crown: Machine Emblem, Sensor Aperture & Status LED */}
            <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/50 px-5 py-2.5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="size-3 rounded-full bg-eco shadow-[0_0_10px_#34d399] animate-pulse" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-mist-300">
                  REPRINT AUTONOMOUS RVM-04 · CHASSIS HOUSING
                </span>
              </div>

              {/* Integrated Kiosk Web-Camera Lens & Ambient Light Sensor */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 border border-white/10">
                  <div className="size-2 rounded-full bg-blue-500 ring-2 ring-blue-500/30" />
                  <span className="font-mono text-[10px] text-mist-400">NIR OPTICAL CAM</span>
                </div>
                <div className="size-2 rounded-full bg-red-500/80 ring-1 ring-red-500/40" title="Microphone array" />
              </div>

              <div className="font-mono text-[11px] text-mist-400">
                15.0" IPS CAPACITIVE TOUCH (1024×768 / 4:3 ANTI-GLARE)
              </div>
            </div>

            {/* THE 15-INCH TOUCHSCREEN INNER DISPLAY SCREEN */}
            <div className="relative aspect-[4/3] w-full min-h-[580px] max-h-[720px] rounded-2xl border-2 border-white/20 bg-[#04080a] shadow-[inset_0_0_30px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col justify-between">
              {/* Glass subtle light reflection sheen */}
              <div className="pointer-events-none absolute -inset-full bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent rotate-45" />

              {/* Header */}
              <KioskHeader
                lang={lang}
                setLang={setLang}
                isMuted={isMuted}
                setIsMuted={setIsMuted}
                onHomeClick={() => setCurrentView(KIOSK_VIEW.IDLE_HOME)}
              />

              {/* Active Screen View */}
              {currentView === KIOSK_VIEW.IDLE_HOME && (
                <KioskHomeScreen
                  lang={lang}
                  onStartRecycle={() => setCurrentView(KIOSK_VIEW.FLOW_RECYCLE)}
                  onStartPickup={() => setCurrentView(KIOSK_VIEW.FLOW_PICKUP)}
                />
              )}

              {currentView === KIOSK_VIEW.FLOW_RECYCLE && (
                <FlowRecycleDeposit
                  lang={lang}
                  onReturnHome={() => setCurrentView(KIOSK_VIEW.IDLE_HOME)}
                />
              )}

              {currentView === KIOSK_VIEW.FLOW_PICKUP && (
                <FlowPickupLocker
                  lang={lang}
                  onReturnHome={() => setCurrentView(KIOSK_VIEW.IDLE_HOME)}
                />
              )}

              {/* Bottom Status Ticker */}
              <KioskStatusTicker lang={lang} />
            </div>

            {/* Bottom Machine Hardware Components (Intake Slot & Locker Hint) */}
            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-mist-400">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-eco" />
                <span>Physical Bottle Deposit Slot (Below Screen): <strong className="text-white">Active Sensor Ready</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="size-3.5 text-volt" />
                <span>8-Compartment Smart Locker Bank: <strong className="text-volt">Locker B2 Ready for Pickup</strong></span>
              </div>
            </div>
          </div>
        ) : (
          /* BORDER-TO-BORDER 15-INCH TOUCHSCREEN DISPLAY ONLY */
          <div className="relative w-full max-w-5xl rounded-3xl border border-white/20 bg-[#04080a] shadow-[0_20px_70px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col justify-between min-h-[660px]">
            {/* Header */}
            <KioskHeader
              lang={lang}
              setLang={setLang}
              isMuted={isMuted}
              setIsMuted={setIsMuted}
              onHomeClick={() => setCurrentView(KIOSK_VIEW.IDLE_HOME)}
            />

            {/* Active Screen View */}
            {currentView === KIOSK_VIEW.IDLE_HOME && (
              <KioskHomeScreen
                lang={lang}
                onStartRecycle={() => setCurrentView(KIOSK_VIEW.FLOW_RECYCLE)}
                onStartPickup={() => setCurrentView(KIOSK_VIEW.FLOW_PICKUP)}
              />
            )}

            {currentView === KIOSK_VIEW.FLOW_RECYCLE && (
              <FlowRecycleDeposit
                lang={lang}
                onReturnHome={() => setCurrentView(KIOSK_VIEW.IDLE_HOME)}
              />
            )}

            {currentView === KIOSK_VIEW.FLOW_PICKUP && (
              <FlowPickupLocker
                lang={lang}
                onReturnHome={() => setCurrentView(KIOSK_VIEW.IDLE_HOME)}
              />
            )}

            {/* Bottom Status Ticker */}
            <KioskStatusTicker lang={lang} />
          </div>
        )}
      </div>
    </div>
  )
}
