import { useCallback, useEffect, useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Check, CheckCircle2, ChevronLeft, Flashlight, Leaf, Loader2, Recycle, ScanLine, X, XCircle, Zap } from 'lucide-react'
import { useStore } from '../store'
import { BOTTLE_TYPES, CO2_PER_BOTTLE_KG, COLORS, PT_TO_THB } from '../data'
import { cx, thb } from '../lib/format'
import { ColorDot, GhostButton, LiveDot, PrimaryButton } from './ui'

const REJECTS = ['Cap still attached — remove cap & retry', 'HDPE #2 detected — PET #1 only', 'Liquid detected — please empty bottle']

/**
 * Full-screen deposit flow: camera QR scan → kiosk pairing → live bottle
 * intake session with AI-vision verdicts → credit summary.
 */
export default function ScannerModal() {
  const { state, closeModal, deposit, pushToast, setTab } = useStore()
  const open = state.modal?.type === 'scanner'
  const kioskId = state.modal?.payload?.kioskId ?? 'k04'
  const kiosk = state.kiosks.find((k) => k.id === kioskId)

  const [phase, setPhase] = useState('scanning') // scanning | detected | connecting | session | done
  const [feed, setFeed] = useState([])
  const [dropKey, setDropKey] = useState(0)
  const [auto, setAuto] = useState(0)
  const [credited, setCredited] = useState(null)
  const timers = useRef([])

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  // reset when opened
  useEffect(() => {
    if (!open) return
    setPhase('scanning')
    setFeed([])
    setAuto(0)
    setCredited(null)
    later(() => setPhase((p) => (p === 'scanning' ? 'detected' : p)), 2300)
    return () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
  }, [open])

  useEffect(() => {
    if (phase === 'detected') later(() => setPhase((p) => (p === 'detected' ? 'connecting' : p)), 700)
    if (phase === 'connecting') later(() => setPhase((p) => (p === 'connecting' ? 'session' : p)), 1500)
  }, [phase])

  const insertBottle = useCallback(() => {
    const t = BOTTLE_TYPES[Math.floor(Math.random() * BOTTLE_TYPES.length)]
    const rejected = Math.random() < 0.14
    setDropKey((k) => k + 1)
    setFeed((f) => [
      {
        id: Math.random().toString(36).slice(2),
        ...t,
        grams: +(t.grams + (Math.random() - 0.5) * 1.6).toFixed(1),
        rejected,
        reason: rejected ? REJECTS[Math.floor(Math.random() * REJECTS.length)] : null,
        conf: (96 + Math.random() * 3.8).toFixed(1),
      },
      ...f,
    ])
  }, [])

  // auto-feed 3 bottles for a lively demo
  useEffect(() => {
    if (phase !== 'session' || auto >= 3) return
    const t = setTimeout(() => {
      insertBottle()
      setAuto((a) => a + 1)
    }, auto === 0 ? 700 : 1500)
    return () => clearTimeout(t)
  }, [phase, auto, insertBottle])

  const accepted = feed.filter((b) => !b.rejected)
  const pts = Math.round(accepted.reduce((s, b) => s + b.grams, 0))

  const finish = () => {
    const bottles = accepted.map((b) => ({ ...b, grams: Math.round(b.grams) }))
    const total = bottles.reduce((s, b) => s + b.grams, 0)
    deposit(bottles, kioskId)
    setCredited({ pts: total, count: bottles.length })
    setPhase('done')
    pushToast({ tone: 'eco', icon: 'recycle', title: `+${total} pts credited`, body: `${bottles.length} bottles · ${kiosk.code} ${kiosk.name}`, duration: 3500 })
  }

  if (!open) return null

  return (
    <div className="absolute inset-0 z-[85] flex animate-fade flex-col bg-black" role="dialog" aria-modal="true" aria-label="Deposit bottles">
      {/* ---------- Camera phases ---------- */}
      {(phase === 'scanning' || phase === 'detected' || phase === 'connecting') && (
        <div className="relative flex-1 overflow-hidden">
          {/* faux camera feed */}
          <img src={`${import.meta.env.BASE_URL}kiosk.jpg`} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover blur-[2px] brightness-[0.45]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80" />

          <div className="relative flex items-center justify-between px-5 pt-[60px]">
            <button onClick={closeModal} aria-label="Close scanner" className="grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur">
              <X className="size-5" />
            </button>
            <span className="rounded-full bg-black/50 px-3 py-1.5 text-[12px] font-semibold text-white backdrop-blur">Scan Machine QR</span>
            <button aria-label="Toggle flashlight" className="grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur">
              <Flashlight className="size-[18px]" />
            </button>
          </div>

          <div className="absolute left-1/2 top-[190px] -translate-x-1/2">
            <div className="relative size-[232px]">
              {/* QR as seen on kiosk screen */}
              <div className={cx('absolute inset-[22px] grid place-items-center rounded-xl bg-white/90 p-3 transition-all duration-500', phase !== 'scanning' ? 'scale-100 opacity-100' : 'scale-[0.96] opacity-80 blur-[0.6px]')}>
                <QRCodeSVG value={`reprint://kiosk/${kiosk.id}?session=deposit`} size={164} bgColor="transparent" fgColor="#06201a" level="M" />
              </div>
              {/* corner brackets */}
              {['left-0 top-0 border-l-4 border-t-4 rounded-tl-3xl', 'right-0 top-0 border-r-4 border-t-4 rounded-tr-3xl', 'left-0 bottom-0 border-l-4 border-b-4 rounded-bl-3xl', 'right-0 bottom-0 border-r-4 border-b-4 rounded-br-3xl'].map((c) => (
                <span key={c} className={cx('absolute size-12 transition-colors duration-300', c, phase === 'scanning' ? 'border-white' : 'border-eco')} />
              ))}
              {phase === 'scanning' && (
                <div className="absolute inset-x-3 top-2 h-[3px] animate-scan rounded-full bg-gradient-to-r from-transparent via-eco to-transparent shadow-[0_0_18px_4px_rgba(52,211,153,0.55)] motion-safe-loop" />
              )}
              {phase !== 'scanning' && (
                <div className="absolute inset-0 grid animate-pop place-items-center">
                  <div className="grid size-16 place-items-center rounded-full bg-eco shadow-[0_0_40px_rgba(52,211,153,0.8)]">
                    <Check className="size-8 text-ink-950" strokeWidth={3.2} />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-[60px] px-6 text-center">
            {phase === 'scanning' && (
              <>
                <p className="font-display text-[17px] font-semibold text-white">Point at the QR on the machine screen</p>
                <p className="mt-1 text-[12.5px] text-mist-300">Found on every Super Recycle machine above the bottle intake port</p>
                <button
                  id="btn-simulate-scan"
                  onClick={() => setPhase('detected')}
                  className="mx-auto mt-5 flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <ScanLine className="size-4" /> Simulate scan
                </button>
              </>
            )}
            {(phase === 'detected' || phase === 'connecting') && (
              <div className="mx-auto max-w-[300px] animate-rise rounded-3xl border border-white/10 bg-ink-900/85 p-4 text-left backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded-2xl bg-eco/15 ring-1 ring-eco/30">
                    {phase === 'connecting' ? <Loader2 className="size-5 animate-spin text-eco" /> : <CheckCircle2 className="size-5 text-eco" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-eco">{phase === 'connecting' ? 'Pairing securely…' : 'Machine found'}</p>
                    <p className="truncate font-display text-[15px] font-semibold text-white">
                      {kiosk.code} · {kiosk.name}
                    </p>
                  </div>
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className={cx('h-full rounded-full bg-gradient-to-r from-eco to-volt transition-[width] ease-out', phase === 'connecting' ? 'w-full duration-[1400ms]' : 'w-1/4 duration-300')} />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ---------- Live deposit session ---------- */}
      {phase === 'session' && (
        <div className="relative flex flex-1 flex-col overflow-hidden bg-ink-950">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -top-24 left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-eco/15 blur-3xl" />
          <div className="relative flex items-center justify-between px-5 pt-[60px]">
            <button onClick={closeModal} aria-label="Cancel session" className="grid size-10 place-items-center rounded-full bg-white/[0.06] text-white">
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex items-center gap-2 rounded-full border border-eco/25 bg-eco/10 px-3 py-1.5">
              <LiveDot />
              <span className="text-[11.5px] font-semibold text-eco">Connected · {kiosk.code}</span>
            </div>
            <div className="size-10" />
          </div>

          <div className="relative mt-4 px-5 text-center">
            <p className="text-[12px] text-mist-400">{kiosk.name}</p>
            {/* intake port */}
            <div className="relative mx-auto mt-3 grid size-[150px] place-items-center">
              <div className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#34d399,#22d3ee,transparent_60%,#34d399)] p-[3px] opacity-80 motion-safe-loop">
                <div className="h-full w-full rounded-full bg-ink-950" />
              </div>
              <div className="absolute inset-[14px] rounded-full bg-[radial-gradient(circle,#0b2a22_0%,#05110f_70%)] shadow-[inset_0_0_30px_rgba(52,211,153,0.35)]" />
              {dropKey > 0 && (
                <div key={dropKey} className="absolute top-6 animate-drop">
                  <BottleGlyph color={feed[0]?.color ?? 'clear'} rejected={feed[0]?.rejected} />
                </div>
              )}
              <div className="relative mt-[88px] text-center">
                <p className="font-display text-[26px] font-bold leading-none text-white tabular">{accepted.length}</p>
                <p className="text-[10px] uppercase tracking-wider text-mist-400">bottles</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-6">
              <div>
                <p className="font-display text-[22px] font-bold text-eco tabular">+{pts}</p>
                <p className="text-[10.5px] text-mist-400">pts / g rPET</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <p className="font-display text-[22px] font-bold text-volt tabular">{thb(pts * PT_TO_THB)}</p>
                <p className="text-[10.5px] text-mist-400">rebate value</p>
              </div>
            </div>
          </div>

          {/* AI vision feed */}
          <div className="relative mt-4 flex min-h-0 flex-1 flex-col px-5">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-mist-400">
              <Zap className="size-3.5 text-volt" /> AI vision intake log
            </p>
            <div className="no-scrollbar min-h-0 flex-1 space-y-2 overflow-y-auto pb-2">
              {feed.length === 0 && (
                <div className="rounded-2xl border border-dashed border-white/10 p-4 text-center text-[12.5px] text-mist-400">Insert a bottle into the glowing port…</div>
              )}
              {feed.map((b) => (
                <div
                  key={b.id}
                  className={cx(
                    'flex animate-rise items-center gap-3 rounded-2xl border p-3',
                    b.rejected ? 'border-rose-400/25 bg-rose-400/[0.06]' : 'border-white/[0.07] bg-white/[0.03]',
                  )}
                >
                  {b.rejected ? <XCircle className="size-5 shrink-0 text-rose-300" /> : <ColorDot color={b.color} size="size-5" />}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12.5px] font-semibold text-white">
                      {b.label} · {COLORS[b.color].short}
                    </p>
                    <p className={cx('truncate text-[11px]', b.rejected ? 'text-rose-300' : 'text-mist-400')}>
                      {b.rejected ? b.reason : `PET #1 verified · ${b.conf}% conf · ${b.grams} g`}
                    </p>
                  </div>
                  {!b.rejected && <span className="font-mono text-[12px] font-semibold text-eco">+{Math.round(b.grams)}</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="relative grid grid-cols-[1fr_1.25fr] gap-2.5 px-5 pb-[34px] pt-2">
            <GhostButton id="btn-insert-bottle" onClick={insertBottle}>
              <Recycle className="size-4" /> Insert bottle
            </GhostButton>
            <PrimaryButton id="btn-finish-deposit" onClick={finish} disabled={accepted.length === 0}>
              Finish & credit
            </PrimaryButton>
          </div>
        </div>
      )}

      {/* ---------- Done ---------- */}
      {phase === 'done' && credited && (
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-ink-950 px-6 text-center">
          <div className="pointer-events-none absolute left-1/2 top-1/3 size-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-eco/20 blur-3xl" />
          <div className="relative grid size-28 animate-pop place-items-center rounded-full bg-gradient-to-br from-eco to-volt shadow-[0_0_60px_rgba(52,211,153,0.55)]">
            <Check className="size-14 text-ink-950" strokeWidth={3} />
            <span className="absolute inset-0 animate-ping rounded-full border-2 border-eco/60 motion-reduce:animate-none" />
          </div>
          <p className="relative mt-7 text-[12px] font-semibold uppercase tracking-[0.18em] text-eco">Deposit complete</p>
          <h3 className="relative mt-1 font-display text-[40px] font-bold leading-none text-white tabular">+{credited.pts} pts</h3>
          <p className="relative mt-2 text-[13px] text-mist-300">
            Credited to your Eco-Wallet · worth {thb(credited.pts * PT_TO_THB)}
          </p>
          <div className="relative mt-6 grid w-full grid-cols-3 gap-2">
            {[
              { k: 'Bottles', v: credited.count, I: Recycle },
              { k: 'CO₂ saved', v: `${Math.round(credited.count * CO2_PER_BOTTLE_KG * 1000)} g`, I: Leaf },
              { k: 'rPET', v: `${credited.pts} g`, I: Zap },
            ].map(({ k, v, I }) => (
              <div key={k} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3">
                <I className="mx-auto size-4 text-eco" />
                <p className="mt-1.5 font-display text-[16px] font-semibold text-white tabular">{v}</p>
                <p className="text-[10.5px] text-mist-400">{k}</p>
              </div>
            ))}
          </div>
          <div className="relative mt-6 w-full space-y-2.5">
            <PrimaryButton
              id="btn-deposit-print"
              onClick={() => {
                closeModal()
                setTab('create')
              }}
            >
              Turn it into a print
            </PrimaryButton>
            <GhostButton id="btn-deposit-done" onClick={closeModal}>
              Back to Wallet
            </GhostButton>
          </div>
        </div>
      )}
    </div>
  )
}

function BottleGlyph({ color, rejected }) {
  const c = COLORS[color]
  return (
    <svg width="34" height="64" viewBox="0 0 34 64" aria-hidden className={rejected ? 'opacity-60 grayscale' : ''}>
      <defs>
        <linearGradient id={`bg-${color}`} x1="0" x2="1">
          <stop offset="0" stopColor={c.hex} stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor={c.hex} stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <rect x="12" y="1" width="10" height="7" rx="2" fill={rejected ? '#fb7185' : '#e2e8f0'} />
      <path d="M12 8h10v5c0 3 8 6 8 13v32a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V26c0-7 8-10 8-13z" fill={`url(#bg-${color})`} stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
      <rect x="4" y="32" width="26" height="10" fill="rgba(255,255,255,0.35)" />
    </svg>
  )
}
