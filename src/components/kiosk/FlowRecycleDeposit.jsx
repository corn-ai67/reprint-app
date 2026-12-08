import { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Coins,
  Cpu,
  Droplets,
  Layers,
  Pause,
  Play,
  QrCode,
  Recycle,
  RotateCcw,
  Scale,
  Sparkles,
  Wallet,
  Zap,
} from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { sound } from '../blueprint/AudioFeedback'
import { SAMPLE_BOTTLES, TRANSLATIONS } from './kioskI18n'

// Step enum
const STEP = {
  INSTRUCTIONS: 'INSTRUCTIONS',
  SCANNING: 'SCANNING',
  REWARD: 'REWARD',
  SUCCESS: 'SUCCESS',
}

export default function FlowRecycleDeposit({ lang = 'en', onReturnHome }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en

  // Session state
  const [currentStep, setCurrentStep] = useState(STEP.INSTRUCTIONS)
  const [bottlesCount, setBottlesCount] = useState(3) // Defaults to 3 as requested in prompt, but fully dynamic!
  const [rpetGrams, setRpetGrams] = useState(75) // 3 * 25g
  const [pointsEarned, setPointsEarned] = useState(150) // 3 * 50 pts
  
  // Active scanning telemetry
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [activeBottle, setActiveBottle] = useState(SAMPLE_BOTTLES[0])
  const [scanStatusText, setScanStatusText] = useState('Polymer Match: PET-1 (99.4%)')
  const [rejectionNotice, setRejectionNotice] = useState(null)
  const [shredderActive, setShredderActive] = useState(false)
  
  // Reward choice: 'wallet' or 'cash' or 'donate'
  const [selectedReward, setSelectedReward] = useState('wallet')

  // Auto-return countdown timer on success screen
  const [autoReturnSeconds, setAutoReturnSeconds] = useState(15)
  const [isTimerPaused, setIsTimerPaused] = useState(false)

  // Sound and auto transitions
  useEffect(() => {
    let interval = null
    if (currentStep === STEP.SUCCESS && !isTimerPaused) {
      interval = setInterval(() => {
        setAutoReturnSeconds((sec) => {
          if (sec <= 1) {
            clearInterval(interval)
            onReturnHome()
            return 0
          }
          return sec - 1
        })
      }, 1000)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [currentStep, isTimerPaused, onReturnHome])

  // Simulate bottle deposit action
  const handleDepositBottle = (bottleSpec) => {
    sound.playClick()
    setActiveBottle(bottleSpec)
    setRejectionNotice(null)
    setCurrentStep(STEP.SCANNING)
    setIsAnalyzing(true)

    // Stage 1: Optical scan
    sound.playScan()
    setScanStatusText(`Scanning Optical Signature: ${bottleSpec.name}...`)

    setTimeout(() => {
      if (!bottleSpec.valid) {
        // Rejected item simulation
        sound.playBuzzer()
        setIsAnalyzing(false)
        setRejectionNotice(bottleSpec.rejectReason)
        return
      }

      // Valid bottle: proceed to shredder & granulator
      sound.playSuccess()
      setScanStatusText(`Verified ${bottleSpec.type} · Weight: ${bottleSpec.grams}g`)

      // Trigger shredder after 600ms
      setTimeout(() => {
        setShredderActive(true)
        sound.playShredder()

        setTimeout(() => {
          setShredderActive(false)
          setIsAnalyzing(false)
          setBottlesCount((prev) => prev + 1)
          setRpetGrams((prev) => Math.round(prev + bottleSpec.grams))
          setPointsEarned((prev) => prev + bottleSpec.points)
        }, 1200)
      }, 700)
    }, 1000)
  }

  // Add another bottle from the scanning screen
  const handleAddAnother = () => {
    handleDepositBottle(SAMPLE_BOTTLES[0])
  }

  return (
    <div className="relative flex-1 flex flex-col justify-between p-6 md:p-8 lg:p-10 select-none overflow-y-auto">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/3 size-[500px] rounded-full bg-eco/10 blur-[150px]" />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          FLOW NAVIGATION BREADCRUMB HEADER
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              if (currentStep === STEP.INSTRUCTIONS) {
                onReturnHome()
              } else if (currentStep === STEP.SCANNING) {
                setCurrentStep(STEP.INSTRUCTIONS)
              } else if (currentStep === STEP.REWARD) {
                setCurrentStep(STEP.SCANNING)
              } else {
                onReturnHome()
              }
            }}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-mist-300 hover:text-white hover:border-white/25 transition cursor-pointer"
          >
            <ArrowLeft className="size-4" />
            <span>{currentStep === STEP.SUCCESS ? 'Back to Kiosk' : 'Back'}</span>
          </button>

          {/* Stepper tracker */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
            <span
              className={`rounded-lg px-2.5 py-1 ${
                currentStep === STEP.INSTRUCTIONS
                  ? 'bg-eco text-ink-950 font-bold'
                  : 'text-mist-400 bg-white/5'
              }`}
            >
              1. Instructions
            </span>
            <span className="text-white/20">→</span>
            <span
              className={`rounded-lg px-2.5 py-1 ${
                currentStep === STEP.SCANNING
                  ? 'bg-eco text-ink-950 font-bold'
                  : 'text-mist-400 bg-white/5'
              }`}
            >
              2. Live Scan & Shred
            </span>
            <span className="text-white/20">→</span>
            <span
              className={`rounded-lg px-2.5 py-1 ${
                currentStep === STEP.REWARD
                  ? 'bg-eco text-ink-950 font-bold'
                  : 'text-mist-400 bg-white/5'
              }`}
            >
              3. Rewards
            </span>
            <span className="text-white/20">→</span>
            <span
              className={`rounded-lg px-2.5 py-1 ${
                currentStep === STEP.SUCCESS
                  ? 'bg-eco text-ink-950 font-bold'
                  : 'text-mist-400 bg-white/5'
              }`}
            >
              4. Complete
            </span>
          </div>
        </div>

        {/* Live session tally badge */}
        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="flex items-center gap-1.5 rounded-xl border border-eco/30 bg-eco/10 px-3 py-1 text-eco">
            <Recycle className="size-3.5" />
            <span className="font-bold">{bottlesCount} Bottles</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 rounded-xl border border-volt/30 bg-volt/10 px-3 py-1 text-volt">
            <Zap className="size-3.5" />
            <span className="font-bold">+{pointsEarned} Pts</span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          STEP 1: INSTRUCTIONS ("Place clean PET bottle into the intake slot")
      ───────────────────────────────────────────────────────────── */}
      {currentStep === STEP.INSTRUCTIONS && (
        <div className="relative z-10 max-w-4xl mx-auto w-full my-auto py-4 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-eco/30 bg-eco/10 px-3.5 py-1 text-xs font-mono font-bold text-eco">
              <span className="size-2 rounded-full bg-eco animate-ping" />
              <span>{t.intakeStatus}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
              {t.depositTitle}
            </h2>
            <p className="text-base text-mist-300 max-w-xl mx-auto">
              {t.depositSub}
            </p>
          </div>

          {/* Interactive Mechanical Intake Flap Graphic */}
          <div className="relative rounded-3xl border-2 border-dashed border-eco/40 bg-gradient-to-b from-[#091b14] via-[#06120e] to-[#040a08] p-6 sm:p-8 text-center shadow-[0_0_50px_rgba(52,211,153,0.12)]">
            <div className="max-w-md mx-auto flex flex-col items-center">
              {/* Animated Slot Visual */}
              <div className="relative w-full max-w-[320px] h-28 rounded-2xl border-4 border-eco/60 bg-black/80 flex items-center justify-center overflow-hidden shadow-inner">
                {/* Laser scan line in slot */}
                <div className="absolute inset-x-0 h-1 bg-eco shadow-[0_0_12px_#34d399] animate-scan" />
                
                {/* Bottle floating into slot illustration */}
                <div className="flex flex-col items-center gap-1 text-eco">
                  <div className="size-10 border-2 border-eco/80 rounded-full flex items-center justify-center font-bold text-xs bg-eco/20">
                    PET-1
                  </div>
                  <span className="font-mono text-[11px] tracking-wider uppercase text-eco">
                    Optical Intake Aperture
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs font-mono text-eco">
                <span className="size-2 rounded-full bg-eco animate-pulse" />
                <span>Optical & Weight Sensors Calibrated (0.00g Tare)</span>
              </div>
            </div>
          </div>

          {/* Clean Checklist Guidelines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/40 p-3.5 backdrop-blur-sm">
              <CheckCircle2 className="size-4 text-eco shrink-0 mt-0.5" />
              <span className="text-mist-200">{t.rule1}</span>
            </div>
            <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/40 p-3.5 backdrop-blur-sm">
              <Droplets className="size-4 text-volt shrink-0 mt-0.5" />
              <span className="text-mist-200">{t.rule2}</span>
            </div>
            <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/40 p-3.5 backdrop-blur-sm">
              <CheckCircle2 className="size-4 text-eco shrink-0 mt-0.5" />
              <span className="text-mist-200">{t.rule3}</span>
            </div>
            <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/40 p-3.5 backdrop-blur-sm">
              <AlertTriangle className="size-4 text-amber-400 shrink-0 mt-0.5" />
              <span className="text-mist-200">{t.rule4}</span>
            </div>
          </div>

          {/* Simulated Physical Deposit Actions (Prototyping Shortcuts) */}
          <div className="rounded-2xl border border-white/10 bg-black/60 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-mist-400">
              <span className="font-bold uppercase text-white">Interactive Kiosk Simulation Controls:</span>
              <span>Tap an item below to simulate insertion into slot</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleDepositBottle(SAMPLE_BOTTLES[0])}
                className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-eco/30 bg-eco/10 p-3 text-center text-xs font-bold text-white hover:bg-eco/20 hover:border-eco transition cursor-pointer active:scale-95"
              >
                <span>🥤 550ml Water</span>
                <span className="text-[10px] text-eco font-mono">PET-1 · 24.8g (+50 Pts)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDepositBottle(SAMPLE_BOTTLES[1])}
                className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-eco/30 bg-eco/10 p-3 text-center text-xs font-bold text-white hover:bg-eco/20 hover:border-eco transition cursor-pointer active:scale-95"
              >
                <span>🍾 1.5L Big Soda</span>
                <span className="text-[10px] text-eco font-mono">PET-1 · 48.2g (+100 Pts)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDepositBottle(SAMPLE_BOTTLES[2])}
                className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-eco/30 bg-eco/10 p-3 text-center text-xs font-bold text-white hover:bg-eco/20 hover:border-eco transition cursor-pointer active:scale-95"
              >
                <span>🥤 Green Tea</span>
                <span className="text-[10px] text-eco font-mono">PET-1 Green (+50 Pts)</span>
              </button>

              <button
                type="button"
                onClick={() => handleDepositBottle(SAMPLE_BOTTLES[3])}
                className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-center text-xs font-bold text-amber-200 hover:bg-amber-500/20 hover:border-amber-400 transition cursor-pointer active:scale-95"
              >
                <span>🥫 Soda Can (Test Rejection)</span>
                <span className="text-[10px] text-amber-400 font-mono">Aluminum · Non-PET</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 2: LIVE SCANNING & SHREDDING SIMULATION
          Counter: "Bottles Inserted: 3 | rPET Generated: 75g | Points Earned: +150 Pts"
      ───────────────────────────────────────────────────────────── */}
      {currentStep === STEP.SCANNING && (
        <div className="relative z-10 max-w-4xl mx-auto w-full my-auto py-2 space-y-5">
          {/* Header */}
          <div className="text-center space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              {t.scanTitle}
            </h2>
            <p className="text-sm text-mist-300">
              {t.scanningSub}
            </p>
          </div>

          {/* MAIN THREE COUNTERS REQUIRED IN PROMPT */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 font-mono">
            {/* 1. Bottles Inserted */}
            <div className="rounded-2xl border-2 border-eco/40 bg-gradient-to-b from-[#0a1e16] to-[#040d0a] p-4 text-center shadow-lg shadow-eco/10">
              <span className="text-xs font-bold uppercase text-mist-400">{t.bottlesInserted}</span>
              <div className="my-1 flex items-center justify-center gap-2">
                <Recycle className="size-6 text-eco" />
                <span className="font-display text-3xl sm:text-4xl font-black text-white">
                  {bottlesCount}
                </span>
              </div>
              <span className="text-[11px] text-eco font-medium">Clean PET Verified</span>
            </div>

            {/* 2. rPET Generated */}
            <div className="rounded-2xl border-2 border-volt/40 bg-gradient-to-b from-[#081b24] to-[#030c10] p-4 text-center shadow-lg shadow-volt/10">
              <span className="text-xs font-bold uppercase text-mist-400">{t.rpetGenerated}</span>
              <div className="my-1 flex items-center justify-center gap-2">
                <Layers className="size-6 text-volt" />
                <span className="font-display text-3xl sm:text-4xl font-black text-white">
                  {rpetGrams}g
                </span>
              </div>
              <span className="text-[11px] text-volt font-medium">≈ {(rpetGrams * 0.33).toFixed(1)}m 3D Filament</span>
            </div>

            {/* 3. Points Earned */}
            <div className="rounded-2xl border-2 border-emerald-400/40 bg-gradient-to-b from-[#091a13] to-[#030c08] p-4 text-center shadow-lg shadow-emerald-400/10">
              <span className="text-xs font-bold uppercase text-mist-400">{t.pointsEarned}</span>
              <div className="my-1 flex items-center justify-center gap-2">
                <Award className="size-6 text-emerald-400" />
                <span className="font-display text-3xl sm:text-4xl font-black text-emerald-400">
                  +{pointsEarned}
                </span>
              </div>
              <span className="text-[11px] text-mist-300 font-medium">฿{(pointsEarned * 0.1).toFixed(2)} Credit</span>
            </div>
          </div>

          {/* Live Spectrometer Camera HUD Feed Simulation */}
          <div className="relative rounded-3xl border border-white/20 bg-black/90 p-5 overflow-hidden shadow-2xl">
            {/* Camera Viewfinder Overlay Elements */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono text-mist-400">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-white font-bold">CAM-01 OPTICAL HUD [NIR SPECTROMETER]</span>
              </div>
              <span className="text-eco font-bold">FPS: 60 · ISO 200 · 850nm</span>
            </div>

            <div className="relative my-4 h-44 sm:h-52 rounded-2xl border border-white/10 bg-[#060c10] flex items-center justify-center overflow-hidden">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-grid opacity-30" />

              {/* Laser sweep line */}
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-eco to-transparent animate-scan" />

              {/* Center Target Box */}
              <div className="relative size-36 sm:size-40 rounded-2xl border-2 border-dashed border-eco/60 flex flex-col items-center justify-center p-3 text-center bg-black/40 backdrop-blur-xs">
                {/* Corner crosshairs */}
                <span className="absolute -top-1 -left-1 size-3 border-t-2 border-l-2 border-eco" />
                <span className="absolute -top-1 -right-1 size-3 border-t-2 border-r-2 border-eco" />
                <span className="absolute -bottom-1 -left-1 size-3 border-b-2 border-l-2 border-eco" />
                <span className="absolute -bottom-1 -right-1 size-3 border-b-2 border-r-2 border-eco" />

                {isAnalyzing ? (
                  <div className="space-y-1.5">
                    <Recycle className="size-8 text-eco mx-auto animate-spin" />
                    <span className="font-mono text-xs font-bold text-white block">
                      ANALYZING...
                    </span>
                    <span className="font-mono text-[10px] text-eco block">
                      SPECTRAL PEAK: 1720 cm⁻¹
                    </span>
                  </div>
                ) : rejectionNotice ? (
                  <div className="space-y-1 text-amber-400">
                    <AlertTriangle className="size-8 mx-auto" />
                    <span className="font-mono text-xs font-bold block">REJECTED</span>
                    <span className="text-[10px] block">Non-PET Item</span>
                  </div>
                ) : (
                  <div className="space-y-1 text-eco">
                    <CheckCircle2 className="size-8 mx-auto text-eco" />
                    <span className="font-mono text-xs font-bold text-white block">
                      PET-1 VERIFIED ✅
                    </span>
                    <span className="font-mono text-[10px] text-mist-300 block">
                      Tare: {activeBottle.grams}g · Liquid: 0mL
                    </span>
                  </div>
                )}
              </div>

              {/* Granulator Shredder Status Overlay */}
              {shredderActive && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/85 backdrop-blur-xs animate-fade">
                  <div className="flex items-center gap-3">
                    <Cpu className="size-7 text-eco animate-spin" />
                    <div className="text-left font-mono">
                      <span className="text-xs font-bold text-eco block">{t.shredderStatus}</span>
                      <span className="text-[11px] text-white">Crushing bottle into uniform 4mm rPET flakes...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Rejection Alert Box */}
            {rejectionNotice && (
              <div className="mb-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200 flex items-start gap-3">
                <AlertTriangle className="size-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-amber-300">Intake Auto-Rejection Triggered</p>
                  <p>{rejectionNotice}</p>
                  <p className="text-[11px] text-mist-300">The intake slot has opened. Please remove the rejected item.</p>
                </div>
              </div>
            )}

            {/* Telemetry Sensor Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-mist-300">
              <div className="flex items-center gap-2">
                <Check className="size-3.5 text-eco" />
                <span>Polymer: <strong className="text-white">PET-1 (99.4% Match)</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Scale className="size-3.5 text-volt" />
                <span>Load Cell: <strong className="text-white">24.8g Clean</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="size-3.5 text-emerald-400" />
                <span>Contamination: <strong className="text-white">&lt;0.2 mL (Pass)</strong></span>
              </div>
            </div>
          </div>

          {/* Action Buttons for Step 2 */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleAddAnother}
              disabled={isAnalyzing}
              className="flex-1 min-w-[200px] flex items-center justify-center gap-2 rounded-2xl border border-eco/40 bg-eco/10 py-4 px-6 text-sm font-bold text-eco hover:bg-eco/20 hover:border-eco transition cursor-pointer active:scale-98 disabled:opacity-50"
            >
              <Recycle className="size-5" />
              <span>{t.addAnother}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick()
                setCurrentStep(STEP.REWARD)
              }}
              disabled={bottlesCount === 0 || isAnalyzing}
              className="flex-1 min-w-[220px] flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-eco to-emerald-400 py-4 px-6 text-sm font-black text-ink-950 shadow-lg shadow-eco/25 hover:opacity-95 transition cursor-pointer active:scale-98 disabled:opacity-50"
            >
              <span>{t.finishRedeem}</span>
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 3: REWARD SELECTION MODAL
          User chooses how to redeem:
          - "Save to App Wallet (Eco-Points & Credits)"
          - "Convert to Cash Rebate (PromptPay / E-Wallet QR)"
      ───────────────────────────────────────────────────────────── */}
      {currentStep === STEP.REWARD && (
        <div className="relative z-10 max-w-3xl mx-auto w-full my-auto py-4 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-eco/30 bg-eco/10 px-3.5 py-1 text-xs font-mono font-bold text-eco">
              <span>{bottlesCount} Bottles Recycled · {rpetGrams}g rPET</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
              {t.rewardTitle}
            </h2>
            <p className="text-sm sm:text-base text-mist-300">
              {t.rewardSub}
            </p>
          </div>

          {/* Reward Option Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* OPTION 1: APP WALLET */}
            <div
              onClick={() => {
                sound.playClick()
                setSelectedReward('wallet')
              }}
              className={`relative flex flex-col justify-between rounded-3xl border-2 p-6 transition-all duration-200 cursor-pointer ${
                selectedReward === 'wallet'
                  ? 'border-eco bg-eco/10 shadow-[0_0_35px_rgba(52,211,153,0.25)] ring-2 ring-eco/50'
                  : 'border-white/10 bg-black/50 hover:border-white/25 hover:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="grid size-14 place-items-center rounded-2xl bg-eco/20 border border-eco/40 text-eco">
                  <Wallet className="size-7" />
                </div>
                <div className="rounded-full bg-eco/20 border border-eco/40 px-3 py-1 font-mono text-[10px] font-bold text-eco">
                  +20% BONUS
                </div>
              </div>

              <div className="my-5 space-y-2">
                <h3 className="font-display text-xl font-bold text-white">
                  {t.walletOption}
                </h3>
                <p className="text-xs text-mist-300 leading-relaxed">
                  {t.walletSub}
                </p>
                <div className="pt-2 font-mono text-sm text-eco font-bold">
                  Total: +{pointsEarned} Points & ฿{(pointsEarned * 0.1).toFixed(2)} Credit
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-eco">
                <div className={`size-5 rounded-full border-2 flex items-center justify-center ${selectedReward === 'wallet' ? 'border-eco bg-eco text-ink-950' : 'border-white/30'}`}>
                  {selectedReward === 'wallet' && <Check className="size-3.5 stroke-[3]" />}
                </div>
                <span>Select App Wallet</span>
              </div>
            </div>

            {/* OPTION 2: CASH REBATE (PROMPTPAY) */}
            <div
              onClick={() => {
                sound.playClick()
                setSelectedReward('cash')
              }}
              className={`relative flex flex-col justify-between rounded-3xl border-2 p-6 transition-all duration-200 cursor-pointer ${
                selectedReward === 'cash'
                  ? 'border-volt bg-volt/10 shadow-[0_0_35px_rgba(34,211,238,0.25)] ring-2 ring-volt/50'
                  : 'border-white/10 bg-black/50 hover:border-white/25 hover:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="grid size-14 place-items-center rounded-2xl bg-volt/20 border border-volt/40 text-volt">
                  <Coins className="size-7" />
                </div>
                <div className="rounded-full bg-volt/20 border border-volt/40 px-3 py-1 font-mono text-[10px] font-bold text-volt">
                  INSTANT THB
                </div>
              </div>

              <div className="my-5 space-y-2">
                <h3 className="font-display text-xl font-bold text-white">
                  {t.cashOption}
                </h3>
                <p className="text-xs text-mist-300 leading-relaxed">
                  {t.cashSub}
                </p>
                <div className="pt-2 font-mono text-sm text-volt font-bold">
                  Cash Payout: ฿{(bottlesCount * 5).toFixed(2)} THB PromptPay
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-volt">
                <div className={`size-5 rounded-full border-2 flex items-center justify-center ${selectedReward === 'cash' ? 'border-volt bg-volt text-ink-950' : 'border-white/30'}`}>
                  {selectedReward === 'cash' && <Check className="size-3.5 stroke-[3]" />}
                </div>
                <span>Select PromptPay Cash</span>
              </div>
            </div>
          </div>

          {/* Confirm Payout Button */}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                sound.playSuccess()
                setCurrentStep(STEP.SUCCESS)
                setAutoReturnSeconds(15)
              }}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-eco to-volt py-4 text-base font-black text-ink-950 shadow-xl shadow-eco/25 hover:opacity-95 transition cursor-pointer active:scale-98"
            >
              <span>Confirm & Generate Sync QR Code</span>
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 4: SUCCESS SCREEN
          Displays a thank-you message and QR code to sync credits
      ───────────────────────────────────────────────────────────── */}
      {currentStep === STEP.SUCCESS && (
        <div className="relative z-10 max-w-2xl mx-auto w-full my-auto py-4 space-y-6 text-center">
          {/* Animated Celebration Icon */}
          <div className="relative inline-flex mx-auto">
            <div className="grid size-20 place-items-center rounded-3xl border-2 border-eco bg-eco/20 text-eco shadow-[0_0_40px_rgba(52,211,153,0.35)] animate-bounce">
              <Check className="size-10 stroke-[3]" />
            </div>
            <Sparkles className="absolute -top-2 -right-2 size-7 text-volt animate-ping" />
          </div>

          {/* Headings */}
          <div className="space-y-1.5">
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
              {t.successTitle}
            </h2>
            <p className="text-sm sm:text-base text-mist-300 max-w-lg mx-auto">
              {t.successSub}
            </p>
          </div>

          {/* QR Code Container */}
          <div className="relative max-w-xs mx-auto rounded-3xl border-2 border-eco/40 bg-black/80 p-6 shadow-2xl backdrop-blur-md">
            <div className="bg-white p-4 rounded-2xl mx-auto inline-block shadow-inner">
              <QRCodeSVG
                value={`reprint://reward?bottles=${bottlesCount}&pts=${pointsEarned}&reward=${selectedReward}&ts=${Date.now()}`}
                size={180}
                level="H"
                includeMargin={false}
              />
            </div>

            <div className="mt-4 font-mono text-xs text-eco font-bold">
              {selectedReward === 'wallet'
                ? `Scan with RePrint App: +${pointsEarned} Pts (฿${(pointsEarned * 0.1).toFixed(2)})`
                : `Scan with Mobile Banking: ฿${(bottlesCount * 5).toFixed(2)} PromptPay`}
            </div>
            <p className="text-[11px] text-mist-400 mt-1">
              Auth Token: <span className="font-mono text-white">#RP-TX-{Math.floor(100000 + Math.random() * 900000)}</span>
            </p>
          </div>

          {/* Eco Contribution Summary */}
          <div className="grid grid-cols-3 gap-2 text-xs font-mono max-w-md mx-auto">
            <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
              <span className="text-mist-400 block text-[10px]">Bottles</span>
              <span className="font-bold text-white text-sm">{bottlesCount} PET</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
              <span className="text-mist-400 block text-[10px]">rPET Flakes</span>
              <span className="font-bold text-volt text-sm">{rpetGrams}g</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
              <span className="text-mist-400 block text-[10px]">CO₂ Offset</span>
              <span className="font-bold text-emerald-400 text-sm">{(bottlesCount * 0.026).toFixed(2)} kg</span>
            </div>
          </div>

          {/* Auto Return Countdown & Finish Button */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-center gap-3 font-mono text-xs text-mist-400">
              <Clock className="size-3.5 text-eco" />
              <span>
                {t.autoReturn} <strong className="text-white text-sm">{autoReturnSeconds}</strong> {t.seconds}
              </span>
              <button
                type="button"
                onClick={() => setIsTimerPaused(!isTimerPaused)}
                className="rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] hover:text-white transition"
              >
                {isTimerPaused ? 'Resume' : 'Pause'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                sound.playClick()
                onReturnHome()
              }}
              className="w-full max-w-md mx-auto flex items-center justify-center gap-2 rounded-2xl bg-eco py-4 text-base font-black text-ink-950 shadow-lg shadow-eco/25 hover:bg-emerald-300 transition cursor-pointer active:scale-98"
            >
              <span>{t.returnHome}</span>
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
