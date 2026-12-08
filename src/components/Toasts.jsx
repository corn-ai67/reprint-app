import { CheckCircle2, Lock, Printer, Wallet, Recycle } from 'lucide-react'
import { useStore } from '../store'
import { cx } from '../lib/format'

const ICONS = { locker: Lock, printer: Printer, wallet: Wallet, recycle: Recycle, check: CheckCircle2 }
const TONES = {
  eco: 'from-eco to-emerald-600 text-ink-950',
  volt: 'from-volt to-cyan-600 text-ink-950',
  amber: 'from-amber-300 to-amber-500 text-ink-950',
}

/** iOS-style notification banners that drop from the Dynamic Island. */
export default function Toasts() {
  const { toasts, dismissToast, setTab, closeModal } = useStore()
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[52px] z-[90] flex flex-col items-center gap-2 px-3" aria-live="polite">
      {toasts.map((t) => {
        const Icon = ICONS[t.icon] ?? CheckCircle2
        return (
          <button
            key={t.id}
            onClick={() => {
              dismissToast(t.id)
              if (t.tab) {
                closeModal()
                setTab(t.tab)
              }
            }}
            className="pointer-events-auto flex w-full animate-drop items-center gap-3 rounded-[22px] border border-white/10 bg-ink-800/90 p-3 text-left shadow-2xl shadow-black/60 backdrop-blur-xl"
          >
            <span className={cx('grid size-10 shrink-0 place-items-center rounded-[12px] bg-gradient-to-br', TONES[t.tone ?? 'eco'])}>
              <Icon className="size-5" strokeWidth={2.4} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between">
                <span className="truncate text-[13px] font-semibold text-white">{t.title}</span>
                <span className="ml-2 shrink-0 text-[10.5px] text-mist-400">now</span>
              </span>
              <span className="mt-0.5 block truncate text-[12px] text-mist-300">{t.body}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
