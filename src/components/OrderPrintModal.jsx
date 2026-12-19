import { useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
  Sparkles,
  Zap,
} from 'lucide-react'
import { useStore } from '../store'
import { COLORS, PT_TO_THB } from '../data'
import { cx, fmtDuration, thb } from '../lib/format'
import Sheet from './Sheet'
import { Chip, ColorDot, PrimaryButton } from './ui'

export default function OrderPrintModal() {
  const { state, closeModal, placeOrder, pushToast, setTab } = useStore()
  const open = state.modal?.type === 'order'
  const payload = state.modal?.payload // { product, color, customMesh, customSpecs }

  const [selectedKioskId, setSelectedKioskId] = useState('k04')
  const [selectedColor, setSelectedColor] = useState(payload?.color || payload?.product?.defaultColor || 'green')
  const [payMethod, setPayMethod] = useState('credits') // 'credits' | 'cash'
  const [step, setStep] = useState('review') // 'review' | 'confirmed'
  const [confirmedOrder, setConfirmedOrder] = useState(null)

  if (!open || !payload) return null

  const product = payload.product
  const isCustom = payload.isCustom || false
  const grams = payload.grams || product?.grams || 25
  const minutes = payload.minutes || product?.minutes || 42
  const name = payload.name || product?.name || 'Custom 3D Print'
  const image = payload.image || product?.image || `${import.meta.env.BASE_URL}products/geometric_planter.jpg`
  const kind = product?.kind || 'print'

  const selectedKiosk = state.kiosks.find((k) => k.id === selectedKioskId) || state.kiosks[0]
  const availablePrinters = selectedKiosk.printers.filter((p) => p.state === 'available').length
  const stockForColor = selectedKiosk.stock[selectedColor] ?? 0
  const hasEnoughStock = stockForColor >= grams
  const hasEnoughPoints = state.points >= grams
  const cashPrice = grams * PT_TO_THB

  const handleOrder = () => {
    const orderData = {
      productId: product?.id || 'custom-stl',
      name,
      image,
      kind,
      grams,
      minutes,
      color: selectedColor,
      qty: 1,
      kioskId: selectedKioskId,
      heightMm: payload.heightMm || product?.heightMm || 50,
      customMesh: payload.customMesh || null,
    }

    const created = placeOrder(orderData)
    setConfirmedOrder(created)
    setStep('confirmed')
    pushToast({
      tone: 'volt',
      icon: 'printer',
      title: 'Job Queued for Printing',
      body: `Assigned to ${selectedKiosk.code} · ${selectedKiosk.name}`,
    })
  }

  const handleClose = () => {
    setStep('review')
    closeModal()
  }

  return (
    <Sheet
      open={open}
      onClose={handleClose}
      title={step === 'confirmed' ? undefined : 'Confirm Print Job'}
      subtitle={step === 'confirmed' ? undefined : 'Select machine and submit to the printer farm'}
    >
      {step === 'review' && (
        <div className="space-y-4 pt-1">
          {/* Item summary card */}
          <div className="flex gap-3 rounded-2xl border border-white/[0.08] bg-ink-850 p-3.5">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/40">
              <img src={image} alt={name} className="h-full w-full object-cover" />
              <div className="absolute bottom-1 right-1">
                <ColorDot color={selectedColor} size="size-3.5" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h4 className="truncate font-display text-[15px] font-semibold text-white">{name}</h4>
                {isCustom && <Chip tone="volt">Custom STL</Chip>}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-mist-400">
                <span className="flex items-center gap-1">
                  <Zap className="size-3 text-eco" />
                  <strong className="text-white">{grams}g</strong> rPET
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3 text-volt" />
                  ~{fmtDuration(minutes)}
                </span>
                <span className="text-mist-400 font-mono">
                  {COLORS[selectedColor]?.name}
                </span>
              </div>
            </div>
          </div>

          {/* Kiosk Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-mist-300">Select Printing Machine</span>
              <span className="text-[11px] text-mist-400">Closest with active slots</span>
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar pr-0.5">
              {state.kiosks
                .filter((k) => k.status !== 'maintenance')
                .map((k) => {
                  const active = selectedKioskId === k.id
                  const free = k.printers.filter((p) => p.state === 'available').length
                  const inStock = (k.stock[selectedColor] ?? 0) >= grams

                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => setSelectedKioskId(k.id)}
                      className={cx(
                        'flex w-full items-center justify-between rounded-2xl border p-3 text-left transition',
                        active
                          ? 'border-eco/70 bg-eco/10 shadow-[0_0_15px_rgba(52,211,153,0.15)]'
                          : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15',
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <MapPin className={cx('size-3.5 shrink-0', active ? 'text-eco' : 'text-mist-400')} />
                          <span className="truncate text-[13px] font-semibold text-white">
                            {k.code} · {k.name}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-3 text-[11px] text-mist-400">
                          <span>{k.distanceKm} km away</span>
                          <span>•</span>
                          <span className={free > 0 ? 'text-eco font-medium' : 'text-amber-400 font-medium'}>
                            {free > 0 ? `${free} printers free` : 'Queue busy (~18m)'}
                          </span>
                          <span>•</span>
                          <span className={inStock ? 'text-mist-300' : 'text-rose-400'}>
                            {inStock ? `${Math.round(k.stock[selectedColor])}g filament` : 'Low filament'}
                          </span>
                        </div>
                      </div>
                      {active ? (
                        <div className="grid size-6 shrink-0 place-items-center rounded-full bg-eco text-ink-950">
                          <Check className="size-4" strokeWidth={3} />
                        </div>
                      ) : (
                        <span className="text-[11px] font-semibold text-mist-400">Select</span>
                      )}
                    </button>
                  )
                })}
            </div>
          </div>

          {/* Payment Method Toggle */}
          <div className="space-y-2">
            <span className="text-[12px] font-semibold text-mist-300">Payment Method</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPayMethod('credits')}
                className={cx(
                  'rounded-2xl border p-3 text-left transition',
                  payMethod === 'credits'
                    ? 'border-eco bg-eco/10 shadow-sm'
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/15',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-eco">Eco-Credits</span>
                  <Zap className="size-3.5 text-eco" />
                </div>
                <p className="mt-1 font-mono text-[16px] font-bold text-white tabular">{grams} pts</p>
                <p className="text-[10px] text-mist-400">Bal: {state.points} pts</p>
              </button>

              <button
                type="button"
                onClick={() => setPayMethod('cash')}
                className={cx(
                  'rounded-2xl border p-3 text-left transition',
                  payMethod === 'cash'
                    ? 'border-volt bg-volt/10 shadow-sm'
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/15',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-volt">Cash / PromptPay</span>
                  <span className="text-[10.5px] font-mono text-mist-300">Scan QR</span>
                </div>
                <p className="mt-1 font-mono text-[16px] font-bold text-white tabular">{thb(cashPrice)}</p>
                <p className="text-[10px] text-mist-400">Standard rate</p>
              </button>
            </div>
          </div>

          {!hasEnoughPoints && payMethod === 'credits' && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 p-2.5 text-[11.5px] text-rose-300">
              <AlertCircle className="size-4 shrink-0" />
              <span>Not enough points ({state.points}/{grams} pts). Switch to Cash or deposit bottles first.</span>
            </div>
          )}

          {!hasEnoughStock && (
            <div className="flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 p-2.5 text-[11.5px] text-amber-300">
              <AlertCircle className="size-4 shrink-0" />
              <span>This machine has low stock for {COLORS[selectedColor]?.name}. An automatic spool swap may cause slight delay.</span>
            </div>
          )}

          <div className="pt-2">
            <PrimaryButton
              id="btn-confirm-print-order"
              disabled={payMethod === 'credits' && !hasEnoughPoints}
              onClick={handleOrder}
            >
              Confirm Print Job · {payMethod === 'credits' ? `${grams} Pts` : thb(cashPrice)}
            </PrimaryButton>
          </div>
        </div>
      )}

      {step === 'confirmed' && (
        <div className="py-6 text-center space-y-5">
          <div className="mx-auto grid size-20 place-items-center rounded-full bg-gradient-to-br from-eco to-volt shadow-[0_0_40px_rgba(52,211,153,0.5)] animate-pop">
            <CheckCircle2 className="size-10 text-ink-950" strokeWidth={2.5} />
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-eco">Transmission Received</p>
            <h3 className="mt-1 font-display text-[26px] font-bold text-white">{name}</h3>
            <p className="mt-1 text-[13px] text-mist-300">
              Assigned to <span className="font-semibold text-white">{selectedKiosk.code}</span> ({selectedKiosk.name})
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-left space-y-2">
            <div className="flex justify-between text-[12.5px]">
              <span className="text-mist-400">Order ID</span>
              <span className="font-mono font-medium text-white">{confirmedOrder?.id}</span>
            </div>
            <div className="flex justify-between text-[12.5px]">
              <span className="text-mist-400">Print Farm Status</span>
              <span className="font-medium text-volt">Pre-heating nozzle (245°C)</span>
            </div>
            <div className="flex justify-between text-[12.5px]">
              <span className="text-mist-400">Est. Completion</span>
              <span className="text-mist-200">~{fmtDuration(minutes)}</span>
            </div>
            <div className="flex justify-between text-[12.5px]">
              <span className="text-mist-400">Pickup Destination</span>
              <span className="text-eco font-medium">Smart Locker (Slot assigned on finish)</span>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <PrimaryButton
              id="btn-goto-tracker"
              onClick={() => {
                handleClose()
                setTab('prints')
              }}
            >
              Track Live Print <ArrowRight className="size-4" />
            </PrimaryButton>
            <button
              onClick={handleClose}
              className="w-full py-2.5 text-[13px] font-medium text-mist-400 hover:text-white"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      )}
    </Sheet>
  )
}
