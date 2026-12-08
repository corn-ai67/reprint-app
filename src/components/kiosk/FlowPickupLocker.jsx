import { useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  Delete,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Package,
  QrCode,
  Radio,
  RefreshCw,
  Sparkles,
  Unlock,
  Zap,
} from 'lucide-react'
import { sound } from '../blueprint/AudioFeedback'
import { SAMPLE_PICKUP_ORDERS, TRANSLATIONS } from './kioskI18n'

const STEP = {
  INPUT: 'INPUT',
  UNLOCKING: 'UNLOCKING',
  OPENED: 'OPENED',
}

export default function FlowPickupLocker({ lang = 'en', onReturnHome }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en

  const [currentStep, setCurrentStep] = useState(STEP.INPUT)
  const [pin, setPin] = useState('')
  const [showPin, setShowPin] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [activeOrder, setActiveOrder] = useState(SAMPLE_PICKUP_ORDERS[0]) // Order #RP-8492 in Locker B2
  
  // Unlocking hardware stage
  const [unlockStage, setUnlockStage] = useState(0)

  // Step 2 Unlocking Sequence Simulation
  useEffect(() => {
    if (currentStep === STEP.UNLOCKING) {
      setUnlockStage(1) // Token verified
      const timer1 = setTimeout(() => {
        setUnlockStage(2) // Energizing 24V solenoid
        sound.playUnlock() // Authentic mechanical click-clack sound!
      }, 900)

      const timer2 = setTimeout(() => {
        setUnlockStage(3) // Hatch released
      }, 1600)

      const timer3 = setTimeout(() => {
        sound.playSuccess()
        setCurrentStep(STEP.OPENED)
      }, 2300)

      return () => {
        clearTimeout(timer1)
        clearTimeout(timer2)
        clearTimeout(timer3)
      }
    }
  }, [currentStep])

  // Keypad Handlers
  const handleNumClick = (num) => {
    if (pin.length < 6) {
      sound.playClick()
      setErrorMsg('')
      setPin((prev) => prev + num)
    }
  }

  const handleBackspace = () => {
    sound.playClick()
    setPin((prev) => prev.slice(0, -1))
    setErrorMsg('')
  }

  const handleClear = () => {
    sound.playClick()
    setPin('')
    setErrorMsg('')
  }

  const handleSubmitPin = (pinToSubmit = pin) => {
    if (pinToSubmit.length !== 6) {
      sound.playBuzzer()
      setErrorMsg('Please enter all 6 digits of your PIN.')
      return
    }

    // Match with sample order or accept default PIN
    const match = SAMPLE_PICKUP_ORDERS.find((o) => o.pin === pinToSubmit)
    if (match) {
      setActiveOrder(match)
      sound.playClick()
      setCurrentStep(STEP.UNLOCKING)
    } else if (pinToSubmit === '849201' || pinToSubmit === '123456') {
      setActiveOrder(SAMPLE_PICKUP_ORDERS[0])
      sound.playClick()
      setCurrentStep(STEP.UNLOCKING)
    } else {
      sound.playBuzzer()
      setErrorMsg(`PIN "${pinToSubmit}" not found for this kiosk. Please try sample PIN "849201" (Locker B2).`)
    }
  }

  // Simulate QR Code scanning
  const handleSimulateQrScan = (order = SAMPLE_PICKUP_ORDERS[0]) => {
    sound.playScan()
    setActiveOrder(order)
    setPin(order.pin)
    setTimeout(() => {
      sound.playSuccess()
      setCurrentStep(STEP.UNLOCKING)
    }, 600)
  }

  return (
    <div className="relative flex-1 flex flex-col justify-between p-6 md:p-8 lg:p-10 select-none overflow-y-auto">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-1/3 size-[500px] rounded-full bg-volt/10 blur-[150px]" />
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
              if (currentStep === STEP.INPUT) {
                onReturnHome()
              } else if (currentStep === STEP.UNLOCKING) {
                setCurrentStep(STEP.INPUT)
              } else {
                onReturnHome()
              }
            }}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-mist-300 hover:text-white hover:border-white/25 transition cursor-pointer"
          >
            <ArrowLeft className="size-4" />
            <span>{currentStep === STEP.OPENED ? 'Back to Kiosk' : 'Back'}</span>
          </button>

          {/* Stepper tracker */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
            <span
              className={`rounded-lg px-2.5 py-1 ${
                currentStep === STEP.INPUT
                  ? 'bg-volt text-ink-950 font-bold'
                  : 'text-mist-400 bg-white/5'
              }`}
            >
              1. Scan QR or Enter PIN
            </span>
            <span className="text-white/20">→</span>
            <span
              className={`rounded-lg px-2.5 py-1 ${
                currentStep === STEP.UNLOCKING
                  ? 'bg-volt text-ink-950 font-bold'
                  : 'text-mist-400 bg-white/5'
              }`}
            >
              2. Unlocking Locker...
            </span>
            <span className="text-white/20">→</span>
            <span
              className={`rounded-lg px-2.5 py-1 ${
                currentStep === STEP.OPENED
                  ? 'bg-volt text-ink-950 font-bold'
                  : 'text-mist-400 bg-white/5'
              }`}
            >
              3. Retrieve 3D Print
            </span>
          </div>
        </div>

        {/* Machine Locker Array Badge */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <div className="flex items-center gap-1.5 rounded-xl border border-volt/30 bg-volt/10 px-3 py-1 text-volt">
            <Lock className="size-3.5" />
            <span className="font-bold">Locker Bank 24V Active</span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          STEP 1: SCAN QR CODE OR ENTER 6-DIGIT PIN
      ───────────────────────────────────────────────────────────── */}
      {currentStep === STEP.INPUT && (
        <div className="relative z-10 max-w-5xl mx-auto w-full my-auto py-2 space-y-6">
          <div className="text-center space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              {t.pickupTitle}
            </h2>
            <p className="text-sm text-mist-300 max-w-xl mx-auto">
              {t.pickupInstructions}
            </p>
          </div>

          {/* DUAL INTERACTIVE LAYOUT: CAMERA QR SCANNER (LEFT) & NUMERIC KEYPAD (RIGHT) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT 5 COLS: SIMULATED CAMERA SCANNER BOX */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border-2 border-volt/40 bg-gradient-to-b from-[#081a24] to-[#03090e] p-6 shadow-xl shadow-volt/10">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-volt">
                  <span className="font-bold uppercase flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-volt animate-ping" />
                    {t.qrScannerBox}
                  </span>
                  <span>OPTICAL LASER</span>
                </div>
                <p className="text-xs text-mist-400">
                  {t.qrHoldPrompt}
                </p>
              </div>

              {/* Viewfinder Graphic */}
              <div className="relative my-4 aspect-square max-w-[240px] mx-auto w-full rounded-2xl border-2 border-volt/60 bg-black/80 flex items-center justify-center overflow-hidden shadow-inner">
                {/* Crosshairs */}
                <span className="absolute top-2 left-2 size-4 border-t-2 border-l-2 border-volt" />
                <span className="absolute top-2 right-2 size-4 border-t-2 border-r-2 border-volt" />
                <span className="absolute bottom-2 left-2 size-4 border-b-2 border-l-2 border-volt" />
                <span className="absolute bottom-2 right-2 size-4 border-b-2 border-r-2 border-volt" />

                {/* Laser scan line */}
                <div className="absolute inset-x-0 h-1 bg-volt shadow-[0_0_15px_#22d3ee] animate-scan" />

                {/* Center QR Watermark Icon */}
                <div className="flex flex-col items-center gap-2 text-volt/60">
                  <QrCode className="size-16 stroke-[1.5]" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-volt">
                    Align QR Inside Frame
                  </span>
                </div>
              </div>

              {/* One-Click Simulator Buttons */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-mono font-bold uppercase text-mist-400 block">
                  Quick Simulation Triggers:
                </span>
                <button
                  type="button"
                  onClick={() => handleSimulateQrScan(SAMPLE_PICKUP_ORDERS[0])}
                  className="w-full flex items-center justify-between rounded-xl border border-volt/40 bg-volt/10 p-3 text-left text-xs font-bold text-volt hover:bg-volt/20 transition cursor-pointer active:scale-98"
                >
                  <span>📷 Scan App QR: Order #RP-8492</span>
                  <span className="rounded-md bg-volt/20 px-2 py-0.5 font-mono text-[10px]">
                    Locker B2
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSimulateQrScan(SAMPLE_PICKUP_ORDERS[1])}
                  className="w-full flex items-center justify-between rounded-xl border border-white/15 bg-white/5 p-3 text-left text-xs font-bold text-mist-300 hover:bg-white/10 hover:text-white transition cursor-pointer active:scale-98"
                >
                  <span>📷 Scan App QR: Order #RP-3310</span>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px]">
                    Locker A3
                  </span>
                </button>
              </div>
            </div>

            {/* RIGHT 7 COLS: INTERACTIVE 6-DIGIT TOUCH KEYPAD */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-white/15 bg-black/60 p-6 shadow-xl backdrop-blur-md">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase text-mist-300">
                    {t.enterPinPrompt}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPin(!showPin)}
                    className="flex items-center gap-1 text-[11px] font-mono text-mist-400 hover:text-white transition"
                  >
                    {showPin ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                    <span>{showPin ? 'Mask PIN' : 'Reveal PIN'}</span>
                  </button>
                </div>

                {/* 6 PIN Digit Display Boxes */}
                <div className="flex items-center justify-center gap-2.5 sm:gap-3 py-2">
                  {[0, 1, 2, 3, 4, 5].map((idx) => {
                    const digit = pin[idx]
                    const isActive = pin.length === idx
                    return (
                      <div
                        key={idx}
                        className={`size-12 sm:size-14 rounded-2xl border-2 flex items-center justify-center font-mono text-2xl font-black transition-all ${
                          digit
                            ? 'border-volt bg-volt/15 text-volt shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                            : isActive
                            ? 'border-white/50 bg-white/5 animate-pulse'
                            : 'border-white/15 bg-black/40 text-mist-400'
                        }`}
                      >
                        {digit ? (showPin ? digit : '●') : ''}
                      </div>
                    )
                  })}
                </div>

                {/* Error message */}
                {errorMsg && (
                  <p className="text-xs font-mono text-amber-400 text-center animate-fade">
                    {errorMsg}
                  </p>
                )}
              </div>

              {/* 10-Key Touch Keypad */}
              <div className="grid grid-cols-3 gap-2.5 pt-3 max-w-sm mx-auto w-full">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleNumClick(digit)}
                    className="h-14 rounded-2xl border border-white/15 bg-white/5 font-mono text-2xl font-bold text-white hover:bg-white/15 hover:border-volt/50 transition cursor-pointer active:scale-95 flex items-center justify-center shadow-sm"
                  >
                    {digit}
                  </button>
                ))}

                {/* Clear (C) */}
                <button
                  type="button"
                  onClick={handleClear}
                  className="h-14 rounded-2xl border border-white/10 bg-white/[0.02] font-mono text-sm font-bold text-mist-400 hover:bg-white/10 hover:text-white transition cursor-pointer active:scale-95 flex items-center justify-center"
                >
                  CLEAR
                </button>

                {/* Zero (0) */}
                <button
                  type="button"
                  onClick={() => handleNumClick('0')}
                  className="h-14 rounded-2xl border border-white/15 bg-white/5 font-mono text-2xl font-bold text-white hover:bg-white/15 hover:border-volt/50 transition cursor-pointer active:scale-95 flex items-center justify-center shadow-sm"
                >
                  0
                </button>

                {/* Backspace */}
                <button
                  type="button"
                  onClick={handleBackspace}
                  className="h-14 rounded-2xl border border-white/10 bg-white/[0.02] font-mono text-mist-400 hover:bg-white/10 hover:text-white transition cursor-pointer active:scale-95 flex items-center justify-center"
                  title="Backspace"
                >
                  <Delete className="size-6" />
                </button>
              </div>

              {/* Keypad Demo Shortcut & Submit */}
              <div className="pt-3 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-mist-400">
                  <span>Shortcut Demo PINs:</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPin('849201')
                        handleSubmitPin('849201')
                      }}
                      className="rounded-md border border-volt/30 bg-volt/10 px-2 py-0.5 text-volt hover:bg-volt/20"
                    >
                      Fill 849201 (Locker B2)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPin('331045')
                        handleSubmitPin('331045')
                      }}
                      className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-mist-300 hover:bg-white/10"
                    >
                      Fill 331045 (Locker A3)
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSubmitPin()}
                  disabled={pin.length !== 6}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-volt to-eco py-4 text-sm font-black text-ink-950 shadow-lg shadow-volt/20 hover:opacity-95 transition cursor-pointer active:scale-98 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Unlock className="size-5" />
                  <span>Verify PIN & Open Locker</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 2: "UNLOCKING LOCKER..." ANIMATION SIMULATING PHYSICAL HARDWARE
      ───────────────────────────────────────────────────────────── */}
      {currentStep === STEP.UNLOCKING && (
        <div className="relative z-10 max-w-3xl mx-auto w-full my-auto py-4 space-y-6 text-center">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/15 px-4 py-1 text-xs font-mono font-bold text-volt animate-pulse">
              <span className="size-2 rounded-full bg-volt" />
              <span>COMMUNICATING WITH 24V PLC CONTROLLER</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
              {t.unlockingTitle}
            </h2>
            <p className="text-sm text-mist-300 max-w-md mx-auto">
              {t.unlockingSub}
            </p>
          </div>

          {/* PHYSICAL 8-COMPARTMENT LOCKER MATRIX GRAPHIC */}
          <div className="relative max-w-lg mx-auto rounded-3xl border-2 border-white/15 bg-gradient-to-b from-[#101b22] to-[#080d12] p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono text-mist-400">
              <span className="font-bold text-white uppercase">SMART LOCKER MATRIX (RVM-04)</span>
              <span className="text-volt">TARGET: COMPARTMENT {activeOrder.locker}</span>
            </div>

            {/* 8 Locker grid: A1-A4 (Row 1), B1-B4 (Row 2) */}
            <div className="grid grid-cols-4 gap-3 my-5">
              {['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4'].map((loc) => {
                const isTarget = loc === activeOrder.locker
                return (
                  <div
                    key={loc}
                    className={`relative aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-2 transition-all duration-300 ${
                      isTarget
                        ? 'border-volt bg-volt/25 text-volt shadow-[0_0_30px_rgba(34,211,238,0.5)] scale-105 z-10 animate-pulse'
                        : 'border-white/10 bg-black/40 text-mist-400 opacity-60'
                    }`}
                  >
                    <span className="font-mono text-sm font-black">{loc}</span>
                    {isTarget ? (
                      <Unlock className="size-5 text-volt mt-1 animate-bounce" />
                    ) : (
                      <Lock className="size-3.5 text-white/40 mt-1" />
                    )}

                    {/* Status LED */}
                    <span
                      className={`absolute top-2 right-2 size-2 rounded-full ${
                        isTarget ? 'bg-volt shadow-[0_0_8px_#22d3ee]' : 'bg-white/20'
                      }`}
                    />
                  </div>
                )
              })}
            </div>

            {/* Hardware Telemetry Log with animated checkmarks */}
            <div className="rounded-xl border border-white/10 bg-black/70 p-3.5 text-left font-mono text-xs space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`size-4 ${unlockStage >= 1 ? 'text-eco' : 'text-white/20'}`} />
                <span className={unlockStage >= 1 ? 'text-white' : 'text-mist-400'}>
                  1. Token #RP-8492-AUTH verified with cloud fleet server.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`size-4 ${unlockStage >= 2 ? 'text-eco' : 'text-white/20'}`} />
                <span className={unlockStage >= 2 ? 'text-white' : 'text-mist-400'}>
                  2. 24V Solenoid driver pulsed (Compartment {activeOrder.locker}).
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`size-4 ${unlockStage >= 3 ? 'text-eco' : 'text-white/20'}`} />
                <span className={unlockStage >= 3 ? 'text-volt font-bold' : 'text-mist-400'}>
                  3. Magnetic latch spring released! Locker hatch ajar.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          STEP 3: SUCCESS SCREEN: "Locker B2 Opened! Please retrieve your item and close the door."
      ───────────────────────────────────────────────────────────── */}
      {currentStep === STEP.OPENED && (
        <div className="relative z-10 max-w-3xl mx-auto w-full my-auto py-2 space-y-6 text-center">
          {/* Header */}
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/15 px-4 py-1 text-xs font-mono font-bold text-volt">
              <span className="size-2 rounded-full bg-volt animate-ping" />
              <span>PHYSICAL HATCH OPEN</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white">
              Locker {activeOrder.locker} Opened!
            </h2>
            <p className="text-sm sm:text-base text-mist-300 max-w-lg mx-auto">
              Please retrieve your item and close the door.
            </p>
          </div>

          {/* PHYSICAL LOCKER INTERIOR & ITEM CARD */}
          <div className="relative max-w-lg mx-auto rounded-3xl border-2 border-volt/60 bg-gradient-to-b from-[#091a24] via-[#051119] to-[#02070b] p-6 shadow-[0_0_50px_rgba(34,211,238,0.2)]">
            {/* Interior Warm LED Light Simulation */}
            <div className="absolute inset-x-8 top-0 h-1 bg-volt shadow-[0_0_20px_#22d3ee]" />

            <div className="flex flex-col sm:flex-row items-center gap-5 text-left">
              {/* Product Visual */}
              <div className="relative size-32 sm:size-36 rounded-2xl border-2 border-volt/40 bg-black/60 p-2 flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                <img
                  src={activeOrder.image}
                  alt={activeOrder.name}
                  className="size-full object-contain drop-shadow-[0_10px_20px_rgba(34,211,238,0.3)]"
                  onError={(e) => {
                    // Fallback to high tech 3D model icon if image path differs
                    e.currentTarget.style.display = 'none'
                  }}
                />
                <Package className="size-16 text-volt/80" />
                <span className="absolute bottom-1 right-1 rounded-md bg-volt px-1.5 py-0.5 font-mono text-[9px] font-black text-ink-950">
                  READY
                </span>
              </div>

              {/* Order Metadata */}
              <div className="space-y-1.5 flex-1">
                <span className="font-mono text-xs font-bold text-volt">
                  ORDER #{activeOrder.orderId}
                </span>
                <h4 className="font-display text-xl font-bold text-white">
                  {activeOrder.name}
                </h4>
                <div className="space-y-1 text-xs text-mist-300 font-mono">
                  <p>Filament: <span className="text-eco font-bold">{activeOrder.color}</span></p>
                  <p>Weight: <span className="text-white">{activeOrder.weight}</span></p>
                  <p>Print Time: <span className="text-white">{activeOrder.printTime}</span></p>
                  <p className="text-[11px] text-emerald-400">Quality: {activeOrder.quality}</p>
                </div>
              </div>
            </div>

            {/* Real-time Hardware Sensor Feedback */}
            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2 text-volt">
                <span className="size-2 rounded-full bg-volt animate-ping" />
                <span>Door Sensor: <strong>OPEN (Hatch 38° Ajar)</strong></span>
              </div>
              <div className="flex items-center gap-2 text-eco">
                <Check className="size-3.5" />
                <span>Weight Plate: <strong>Item Removed</strong></span>
              </div>
            </div>
          </div>

          {/* Finish Button Returning to Home */}
          <div className="pt-2 max-w-md mx-auto w-full">
            <button
              type="button"
              onClick={() => {
                sound.playClick()
                onReturnHome()
              }}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-volt to-eco py-4 text-base font-black text-ink-950 shadow-xl shadow-volt/25 hover:opacity-95 transition cursor-pointer active:scale-98"
            >
              <span>{t.finishPickup}</span>
              <ArrowRight className="size-5" />
            </button>
            <p className="mt-2 text-[11px] font-mono text-mist-400">
              Push the locker door firmly until you hear the magnetic solenoid latch click shut.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
