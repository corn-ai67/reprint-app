import { useState } from 'react'
import {
  ArrowRight,
  Award,
  Box,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Info,
  Layers,
  Package,
  QrCode,
  Recycle,
  Sparkles,
  Zap,
} from 'lucide-react'
import { sound } from '../blueprint/AudioFeedback'
import { TRANSLATIONS } from './kioskI18n'

export default function KioskHomeScreen({ lang = 'en', onStartRecycle, onStartPickup }) {
  const [showHelpModal, setShowHelpModal] = useState(false)
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en

  return (
    <div className="relative flex-1 flex flex-col justify-between p-6 md:p-8 lg:p-10 select-none overflow-y-auto">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 size-[400px] rounded-full bg-eco/10 blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 size-[400px] rounded-full bg-volt/10 blur-[130px]" />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          HERO TITLE & TODAY'S COMMUNITY STATS BANNER
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto w-full text-center space-y-4">
        {/* Machine Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-eco/30 bg-eco/10 px-4 py-1.5 backdrop-blur-md shadow-[0_0_15px_rgba(52,211,153,0.15)]">
          <Sparkles className="size-4 text-eco animate-pulse" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-eco">
            {t.tagline}
          </span>
        </div>

        {/* Big Touchscreen Welcome Headline */}
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
          {t.welcome}
        </h2>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-mist-300 font-normal">
          {t.heroSub}
        </p>

        {/* Live Daily Impact Pills Bar */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 font-mono text-xs">
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-2 backdrop-blur-md">
            <span className="size-2 rounded-full bg-eco animate-pulse" />
            <span className="text-mist-400">{t.divertedToday}:</span>
            <span className="font-bold text-white">418 {t.bottlesUnit}</span>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-2 backdrop-blur-md">
            <Layers className="size-3.5 text-volt" />
            <span className="text-mist-400">{t.filamentProduced}:</span>
            <span className="font-bold text-volt">10.45 kg</span>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-2 backdrop-blur-md">
            <Award className="size-3.5 text-emerald-400" />
            <span className="text-mist-400">{t.co2Saved}:</span>
            <span className="font-bold text-emerald-400">34.2 kg</span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          TWO GIANT TOUCH CALL-TO-ACTION BUTTONS (THE CORE FOCAL POINT)
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-5xl mx-auto w-full py-6 md:py-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {/* 1. PRIMARY CTA: BOTTLE RECYCLING */}
        <button
          type="button"
          onClick={() => {
            sound.playClick()
            onStartRecycle()
          }}
          className="group relative flex flex-col justify-between rounded-3xl border-2 border-eco/50 bg-gradient-to-b from-[#0a1e16] via-[#091712] to-[#040c09] p-7 md:p-8 text-left shadow-[0_15px_40px_rgba(52,211,153,0.18)] transition-all duration-200 hover:border-eco hover:shadow-[0_20px_60px_rgba(52,211,153,0.32)] active:scale-[0.98] cursor-pointer"
        >
          {/* Top Edge Glow */}
          <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-r from-eco/20 via-emerald-400/10 to-transparent opacity-0 transition group-hover:opacity-100" />

          {/* Header & Badges */}
          <div className="flex items-start justify-between gap-4">
            <div className="grid size-16 place-items-center rounded-2xl border border-eco/40 bg-eco/20 text-eco shadow-[0_0_25px_rgba(52,211,153,0.3)] transition group-hover:scale-105">
              <Recycle className="size-9 animate-spin-slow" />
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-eco/40 bg-eco/20 px-3.5 py-1 text-xs font-mono font-bold text-eco shadow-sm">
              <Zap className="size-3.5 text-eco" />
              <span>+50 PTS / BOTTLE</span>
            </div>
          </div>

          {/* Button Text */}
          <div className="my-6 space-y-2">
            <div className="flex items-center gap-2">
              <span className="size-3.5 rounded-full bg-eco animate-ping" />
              <h3 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white group-hover:text-eco transition">
                {t.recycleCta}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-mist-300 font-medium leading-relaxed">
              {t.recycleSub}
            </p>
          </div>

          {/* Bottom Action Prompt */}
          <div className="flex items-center justify-between border-t border-eco/20 pt-4 text-xs font-mono font-bold text-eco">
            <span className="uppercase tracking-wider">TAP HERE TO START DEPOSIT</span>
            <div className="grid size-9 place-items-center rounded-xl bg-eco text-ink-950 transition group-hover:translate-x-1">
              <ArrowRight className="size-5" />
            </div>
          </div>
        </button>

        {/* 2. SECONDARY CTA: PICK UP 3D PRINT */}
        <button
          type="button"
          onClick={() => {
            sound.playClick()
            onStartPickup()
          }}
          className="group relative flex flex-col justify-between rounded-3xl border-2 border-volt/50 bg-gradient-to-b from-[#081a24] via-[#06141c] to-[#03090e] p-7 md:p-8 text-left shadow-[0_15px_40px_rgba(34,211,238,0.18)] transition-all duration-200 hover:border-volt hover:shadow-[0_20px_60px_rgba(34,211,238,0.32)] active:scale-[0.98] cursor-pointer"
        >
          {/* Top Edge Glow */}
          <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-r from-volt/20 via-cyan-400/10 to-transparent opacity-0 transition group-hover:opacity-100" />

          {/* Header & Badges */}
          <div className="flex items-start justify-between gap-4">
            <div className="grid size-16 place-items-center rounded-2xl border border-volt/40 bg-volt/20 text-volt shadow-[0_0_25px_rgba(34,211,238,0.3)] transition group-hover:scale-105">
              <Package className="size-9" />
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-volt/40 bg-volt/20 px-3.5 py-1 text-xs font-mono font-bold text-volt shadow-sm">
              <QrCode className="size-3.5 text-volt" />
              <span>SMART LOCKER</span>
            </div>
          </div>

          {/* Button Text */}
          <div className="my-6 space-y-2">
            <div className="flex items-center gap-2">
              <span className="size-3.5 rounded-full bg-volt" />
              <h3 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white group-hover:text-volt transition">
                {t.pickupCta}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-mist-300 font-medium leading-relaxed">
              {t.pickupSub}
            </p>
          </div>

          {/* Bottom Action Prompt */}
          <div className="flex items-center justify-between border-t border-volt/20 pt-4 text-xs font-mono font-bold text-volt">
            <span className="uppercase tracking-wider">TAP HERE TO UNLOCK LOCKER</span>
            <div className="grid size-9 place-items-center rounded-xl bg-volt text-ink-950 transition group-hover:translate-x-1">
              <ArrowRight className="size-5" />
            </div>
          </div>
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          HOW IT WORKS 3-STEP VISUAL FOOTER & HELP BUTTON
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto w-full pt-2 flex flex-wrap items-center justify-between gap-4">
        {/* 3 Step Pill Explainer */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-mono text-mist-400">
          <span className="font-bold text-white uppercase tracking-wider">How it works:</span>
          <div className="flex items-center gap-1.5 text-mist-300">
            <span className="grid size-5 place-items-center rounded-full bg-white/10 text-[10px] font-bold text-white">1</span>
            <span>Deposit PET Bottles</span>
          </div>
          <ChevronRight className="size-3.5 text-white/20" />
          <div className="flex items-center gap-1.5 text-mist-300">
            <span className="grid size-5 place-items-center rounded-full bg-white/10 text-[10px] font-bold text-white">2</span>
            <span>Granulate to Filament</span>
          </div>
          <ChevronRight className="size-3.5 text-white/20" />
          <div className="flex items-center gap-1.5 text-mist-300">
            <span className="grid size-5 place-items-center rounded-full bg-white/10 text-[10px] font-bold text-white">3</span>
            <span>Print or Redeem</span>
          </div>
        </div>

        {/* Need Help Button */}
        <button
          type="button"
          onClick={() => {
            sound.playClick()
            setShowHelpModal(true)
          }}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-mist-300 hover:border-white/20 hover:text-white transition"
        >
          <HelpCircle className="size-3.5 text-mist-400" />
          <span>Need Assistance?</span>
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          HELP / ASSISTANCE MODAL
      ───────────────────────────────────────────────────────────── */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#0a1216] p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="grid size-9 place-items-center rounded-xl bg-eco/10 border border-eco/30 text-eco">
                  <Info className="size-5" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold text-white">Kiosk Assistance & Guidelines</h4>
                  <p className="text-xs text-mist-400">RePrint RVM-04 · Siam Square One</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.playClick()
                  setShowHelpModal(false)
                }}
                className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-mist-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 py-4 text-xs text-mist-300">
              <div className="rounded-xl border border-eco/20 bg-eco/5 p-3 space-y-1">
                <span className="font-bold text-eco uppercase tracking-wider font-mono">Accepted Bottles</span>
                <p>Transparent or tinted PET drinking water, mineral water, and soda bottles (Code 1 - PET/PETE). Bottles can be deposited with plastic caps on.</p>
              </div>

              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 space-y-1">
                <span className="font-bold text-amber-400 uppercase tracking-wider font-mono">Items Not Accepted</span>
                <p>Glass bottles, metal cans, paper cups, milk jugs (HDPE-2), and bottles with food residues or oil. These will be automatically rejected by our spectrometer.</p>
              </div>

              <div className="rounded-xl border border-volt/20 bg-volt/5 p-3 space-y-1">
                <span className="font-bold text-volt uppercase tracking-wider font-mono">Pickup Lockers</span>
                <p>Lockers will open automatically when your QR code or 6-digit PIN is verified. If your item is larger than standard, ask nearby concierge staff.</p>
              </div>

              <div className="text-[11px] text-mist-400">
                Staff Hotline: <span className="text-white font-mono">+66 2 123 4567</span> (Mon-Sun 10:00 - 22:00)
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                sound.playClick()
                setShowHelpModal(false)
              }}
              className="w-full rounded-2xl bg-eco py-3 text-center text-sm font-bold text-ink-950 shadow-lg shadow-eco/20 hover:bg-emerald-300 transition"
            >
              Got it, Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
