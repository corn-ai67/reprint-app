import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import {
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Lock,
  LockOpen,
  MapPin,
  QrCode,
  Radio,
  RefreshCw,
  Sparkles,
  Zap,
} from 'lucide-react'
import { useStore } from '../store'
import { cx } from '../lib/format'
import Sheet from './Sheet'
import { PrimaryButton } from './ui'

export default function UnlockLockerModal() {
  const { state, closeModal, collect, refreshPin, pushToast } = useStore()
  const open = state.modal?.type === 'unlock'
  const orderId = state.modal?.payload?.orderId

  const order = state.orders.find((o) => o.id === orderId)
  const kiosk = order ? state.kiosks.find((k) => k.id === order.kioskId) : null

  const [doorOpen, setDoorOpen] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  if (!open || !order || !kiosk) return null

  const handleUnlock = () => {
    setDoorOpen(true)
    setTimeout(() => {
      setUnlocked(true)
      collect(order.id)
      pushToast({
        tone: 'eco',
        icon: 'locker',
        title: `Locker ${order.locker} Unlocked!`,
        body: `Please retrieve your ${order.name} and close the locker door.`,
      })
    }, 900)
  }

  const handleClose = () => {
    setDoorOpen(false)
    setUnlocked(false)
    closeModal()
  }

  return (
    <Sheet
      open={open}
      onClose={handleClose}
      title={unlocked ? undefined : `Unlock Locker ${order.locker}`}
      subtitle={unlocked ? undefined : `${kiosk.code} · ${kiosk.name}`}
    >
      {!unlocked ? (
        <div className="space-y-4 pt-1">
          {/* Locker 3D visual preview box */}
          <div className="relative mx-auto flex h-36 w-44 items-center justify-center [perspective:800px]">
            {/* Locker frame */}
            <div className="relative h-full w-full rounded-2xl border-2 border-white/20 bg-ink-950 p-3 shadow-2xl">
              {/* Inside cavity when door swings open */}
              <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-ink-900 border border-white/10 p-2">
                <img src={order.image} alt="" className="size-14 object-cover rounded-lg" />
                <span className="text-[10px] font-mono font-bold text-eco mt-1">Slot {order.locker}</span>
              </div>

              {/* Locker physical door with swing transform */}
              <div
                data-open={doorOpen}
                className="locker-door absolute inset-0 flex flex-col items-center justify-between rounded-2xl border-2 border-eco/40 bg-gradient-to-br from-ink-800 to-ink-900 p-3 shadow-xl"
              >
                <div className="flex w-full items-center justify-between text-mist-400">
                  <span className="font-mono text-[10px] font-bold">SUPER RECYCLE</span>
                  <Radio className="size-3 text-volt" />
                </div>
                <div className="text-center">
                  <div className="mx-auto grid size-10 place-items-center rounded-xl bg-eco/20 text-eco ring-1 ring-eco/30">
                    <Lock className="size-5" />
                  </div>
                  <span className="mt-1 block font-mono text-[16px] font-bold text-white">{order.locker}</span>
                </div>
                <div className="h-1 w-8 rounded-full bg-white/20" />
              </div>
            </div>
          </div>

          {/* Dynamic Optical QR Code */}
          <div className="rounded-3xl border border-white/[0.08] bg-ink-850 p-4 text-center space-y-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-mist-400">
              Hold to Machine Optical Scanner
            </span>
            <div className="mx-auto grid size-44 place-items-center rounded-2xl bg-white p-3 shadow-lg">
              <QRCodeSVG
                value={`reprint://unlock?kiosk=${kiosk.id}&slot=${order.locker}&pin=${order.pin}&order=${order.id}`}
                size={148}
                bgColor="#ffffff"
                fgColor="#061214"
                level="Q"
              />
            </div>

            {/* Manual PIN Code */}
            <div className="flex items-center justify-center gap-3 pt-1">
              <div>
                <span className="text-[10px] uppercase text-mist-400 block">Or enter 6-digit PIN</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="font-mono text-[22px] font-bold tracking-[0.2em] text-volt">
                    {order.pin}
                  </span>
                  <button
                    onClick={() => refreshPin(order.id)}
                    className="p-1 text-mist-400 hover:text-white"
                    title="Refresh PIN"
                  >
                    <RefreshCw className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Instant Wireless Unlock Button */}
          <PrimaryButton id="btn-unlock-locker-instant" onClick={handleUnlock}>
            <LockOpen className="size-4" />
            Wireless Unlock Locker {order.locker}
          </PrimaryButton>
        </div>
      ) : (
        /* Confirmed unlocked pickup state */
        <div className="py-6 text-center space-y-5 animate-fade">
          <div className="mx-auto grid size-20 place-items-center rounded-full bg-gradient-to-br from-eco to-volt shadow-[0_0_40px_rgba(52,211,153,0.5)] animate-pop">
            <Check className="size-10 text-ink-950" strokeWidth={3} />
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-eco">Locker Door Open</p>
            <h3 className="mt-1 font-display text-[26px] font-bold text-white">Locker {order.locker} Unlocked!</h3>
            <p className="mt-1 text-[13px] text-mist-300">
              Please take your <strong className="text-white">{order.name}</strong> from Slot {order.locker} and push the door shut.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-left space-y-2">
            <div className="flex justify-between text-[12.5px]">
              <span className="text-mist-400">Item</span>
              <span className="font-medium text-white">{order.name}</span>
            </div>
            <div className="flex justify-between text-[12.5px]">
              <span className="text-mist-400">Material</span>
              <span className="text-eco font-mono">100% rPET Upcycled</span>
            </div>
            <div className="flex justify-between text-[12.5px]">
              <span className="text-mist-400">Location</span>
              <span className="text-mist-200">{kiosk.name}</span>
            </div>
          </div>

          <PrimaryButton id="btn-collected-done" onClick={handleClose}>
            Done & Return to My Prints
          </PrimaryButton>
        </div>
      )}
    </Sheet>
  )
}
