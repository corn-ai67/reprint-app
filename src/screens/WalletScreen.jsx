import { useMemo, useState } from 'react'
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Bell,
  Box,
  Banknote,
  CheckCircle2,
  ChevronRight,
  Leaf,
  PackageCheck,
  QrCode,
  Recycle,
  Sparkles,
} from 'lucide-react'
import { useStore } from '../store'
import { PT_TO_THB, PRODUCTS } from '../data'
import { cx, greeting, thb, timeAgo, useAnimatedNumber, useNow } from '../lib/format'
import { Card, SectionTitle } from '../components/ui'

const ACT_META = {
  deposit: { Icon: Recycle, cls: 'bg-eco/12 text-eco' },
  order: { Icon: Box, cls: 'bg-volt/12 text-volt' },
  ready: { Icon: CheckCircle2, cls: 'bg-eco/12 text-eco' },
  cashout: { Icon: Banknote, cls: 'bg-amber-400/12 text-amber-300' },
  pickup: { Icon: PackageCheck, cls: 'bg-white/[0.07] text-mist-300' },
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function WalletScreen() {
  const { state, openModal, setTab } = useStore()
  const now = useNow(20_000)
  const [showAll, setShowAll] = useState(false)

  const pts = useAnimatedNumber(state.points)
  const bottles = useAnimatedNumber(state.bottles)
  const co2 = useAnimatedNumber(state.co2)

  const nextLevelAt = Math.ceil((state.bottles + 1) / 25) * 25
  const levelProgress = ((state.bottles % 25) / 25) * 100
  const stands = Math.floor(state.points / PRODUCTS[0].grams)

  // order week bars so today is last
  const todayIdx = (new Date().getDay() + 6) % 7
  const labels = useMemo(() => Array.from({ length: 7 }, (_, i) => DAYS[(todayIdx - 6 + i + 7) % 7]), [todayIdx])
  const weekMax = Math.max(...state.week, 1)
  const weekTotal = state.week.reduce((a, b) => a + b, 0)

  const activity = showAll ? state.activity : state.activity.slice(0, 5)

  return (
    <div className="space-y-5 px-5">
      {/* Header */}
      <header className="flex animate-rise items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-eco to-volt font-display text-[15px] font-bold text-ink-950 shadow-lg shadow-eco/30">
            PK
            <span className="absolute -bottom-1 -right-1 grid size-5 place-items-center rounded-full bg-ink-950 ring-2 ring-ink-950">
              <Leaf className="size-3 text-eco" strokeWidth={2.6} />
            </span>
          </div>
          <div>
            <p className="text-[12px] text-mist-400">{greeting()},</p>
            <h1 className="font-display text-[21px] font-semibold leading-tight tracking-tight text-white">{state.user.name}</h1>
          </div>
        </div>
        <button id="btn-notifications" aria-label="Notifications" className="relative grid size-10 place-items-center rounded-full border border-white/[0.08] bg-white/[0.04] text-mist-200 transition hover:bg-white/10">
          <Bell className="size-[18px] text-mist-100" />
          <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-eco ring-2 ring-ink-950" />
        </button>
      </header>

      {/* Impact badge */}
      <div className="animate-rise rounded-2xl border border-eco/20 bg-gradient-to-r from-eco/[0.12] via-eco/[0.05] to-volt/[0.1] p-3 [animation-delay:60ms]">
        <div className="flex items-center gap-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-eco/15 ring-1 ring-eco/30">
            <Recycle className="size-[18px] text-eco" strokeWidth={2.4} />
          </div>
          <p className="flex-1 font-display text-[13.5px] font-semibold tabular text-white">
            <span className="text-eco">{Math.round(bottles)}</span> Bottles Recycled
            <span className="mx-1.5 text-white/25">|</span>
            <span className="text-volt">{co2.toFixed(1)} kg</span> CO₂ Saved
          </p>
        </div>
        <div className="mt-2.5 flex items-center gap-2.5">
          <span className="shrink-0 text-[10.5px] font-semibold uppercase tracking-wider text-eco">Lv {state.user.level}</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full rounded-full bg-gradient-to-r from-eco to-volt transition-[width] duration-700" style={{ width: `${levelProgress}%` }} />
          </div>
          <span className="shrink-0 text-[10.5px] text-mist-400">{nextLevelAt - state.bottles} to Lv {state.user.level + 1}</span>
        </div>
      </div>

      {/* Dual balance card */}
      <section aria-label="Eco-Wallet balance" className="relative animate-rise overflow-hidden rounded-[28px] p-[1px] [animation-delay:120ms]">
        <div className="absolute inset-0 bg-gradient-to-br from-eco/70 via-white/10 to-volt/70" />
        <div className="relative overflow-hidden rounded-[27px] bg-[radial-gradient(120%_90%_at_0%_0%,#0d3b2e_0%,#071a1c_45%,#061016_100%)] p-5">
          {/* filament swirl decoration */}
          <svg className="pointer-events-none absolute -right-10 -top-12 size-56 opacity-[0.22]" viewBox="0 0 200 200" fill="none" aria-hidden>
            {Array.from({ length: 9 }, (_, i) => (
              <circle key={i} cx="100" cy="100" r={28 + i * 8} stroke="url(#sw)" strokeWidth="1.2" />
            ))}
            <defs>
              <linearGradient id="sw" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#34d399" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-eco/90">
              <Sparkles className="size-3.5" /> Eco-Wallet
            </span>
            <span className="font-mono text-[10.5px] text-mist-400">RP •••• 4821</span>
          </div>

          <div className="relative mt-4 grid grid-cols-[1fr_auto_1fr] items-start gap-3">
            <div>
              <p className="text-[11px] font-medium text-mist-300">rPET Filament Credits</p>
              <p className="mt-1 font-display text-[34px] font-bold leading-none tracking-tight text-white tabular">
                {Math.round(pts)}
                <span className="ml-0.5 text-[18px] font-semibold text-eco">g</span>
              </p>
              <p className="mt-1.5 inline-flex items-center rounded-full bg-eco/15 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-eco">
                {Math.round(pts)} Pts
              </p>
            </div>
            <div className="mt-6 grid size-8 place-items-center rounded-full border border-white/10 bg-white/[0.05]">
              <ArrowLeftRight className="size-3.5 text-mist-300" />
            </div>
            <div className="text-right">
              <p className="text-[11px] font-medium text-mist-300">Cash Rebate Value</p>
              <p className="mt-1 font-display text-[30px] font-bold leading-none tracking-tight text-white tabular">{thb(pts * PT_TO_THB)}</p>
              <p className="mt-1.5 inline-flex items-center rounded-full bg-volt/15 px-2 py-0.5 text-[10.5px] font-semibold text-volt">PromptPay ready</p>
            </div>
          </div>

          <div className="relative mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3 text-[11px]">
            <span className="font-mono text-mist-400">1 pt = 1 g rPET = ฿0.20</span>
            <span className="text-mist-300">
              ≈ <span className="font-semibold text-white">{stands}</span> phone stands
            </span>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <div className="grid animate-rise grid-cols-2 gap-3 [animation-delay:180ms]">
        <button
          id="btn-scan-kiosk"
          onClick={() => openModal('scanner', { kioskId: 'k04' })}
          className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-eco to-volt p-4 text-left text-ink-950 shadow-xl shadow-eco/25 transition active:scale-[0.97]"
        >
          <div className="absolute -right-6 -top-6 size-24 rounded-full bg-white/25 blur-2xl transition group-hover:scale-125" />
          <div className="relative grid size-10 place-items-center rounded-2xl bg-ink-950/90">
            <QrCode className="size-5 text-eco" />
          </div>
          <p className="relative mt-3 font-display text-[14.5px] font-bold leading-tight">Scan Machine QR</p>
          <p className="relative text-[11.5px] font-medium text-ink-950/70">to Deposit Bottles</p>
        </button>
        <button
          id="btn-cash-out"
          onClick={() => openModal('cashout')}
          className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-800 p-4 text-left transition hover:border-white/20 active:scale-[0.97]"
        >
          <div className="absolute -right-6 -top-6 size-24 rounded-full bg-volt/15 blur-2xl transition group-hover:scale-125" />
          <div className="relative grid size-10 place-items-center rounded-2xl bg-volt/15 ring-1 ring-volt/30">
            <Banknote className="size-5 text-volt" />
          </div>
          <p className="relative mt-3 font-display text-[14.5px] font-bold leading-tight text-white">Cash Out</p>
          <p className="relative text-[11.5px] font-medium text-mist-400">E-Wallet / PromptPay</p>
        </button>
      </div>

      {/* Weekly chart */}
      <Card className="animate-rise p-4 [animation-delay:240ms]">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-mist-400">This week</p>
            <p className="mt-0.5 font-display text-[18px] font-semibold text-white">
              {weekTotal} bottles <span className="text-[12px] font-medium text-eco">+28% vs last</span>
            </p>
          </div>
          <button onClick={() => setTab('kiosks')} className="flex items-center gap-0.5 text-[11.5px] font-semibold text-volt hover:text-white">
            Nearest machine <ChevronRight className="size-3.5" />
          </button>
        </div>
        <div className="mt-4 flex h-20 items-end gap-2">
          {state.week.map((v, i) => {
            const today = i === 6
            return (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="relative flex h-16 w-full items-end">
                  <div
                    className={cx(
                      'w-full rounded-lg transition-[height] duration-700 ease-ios',
                      today ? 'bg-gradient-to-t from-eco to-volt shadow-[0_0_16px_-2px_rgba(52,211,153,0.6)]' : 'bg-white/[0.09]',
                    )}
                    style={{ height: `${Math.max(6, (v / weekMax) * 100)}%` }}
                  />
                  {today && v > 0 && <span className="absolute -top-4 left-1/2 -translate-x-1/2 font-mono text-[10px] font-semibold text-eco">{v}</span>}
                </div>
                <span className={cx('text-[10px] font-medium', today ? 'text-white' : 'text-mist-400')}>{labels[i]}</span>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Recent activity */}
      <section className="animate-rise [animation-delay:300ms]">
        <SectionTitle
          action={
            <button id="btn-activity-toggle" onClick={() => setShowAll((s) => !s)} className="text-[12px] font-semibold text-volt hover:text-white">
              {showAll ? 'Show less' : 'See all'}
            </button>
          }
        >
          Recent Activity
        </SectionTitle>
        <Card className="divide-y divide-white/[0.05] overflow-hidden">
          {activity.map((a) => {
            const { Icon, cls } = ACT_META[a.type]
            const positive = a.pts > 0
            return (
              <div key={a.id} className="flex animate-fade items-center gap-3 px-4 py-3">
                <div className={cx('grid size-10 shrink-0 place-items-center rounded-2xl', cls)}>
                  <Icon className="size-[18px]" strokeWidth={2.2} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-white">{a.title}</p>
                  <p className="truncate text-[11.5px] text-mist-400">{a.sub}</p>
                </div>
                <div className="shrink-0 text-right">
                  {a.pts !== 0 ? (
                    <p className={cx('flex items-center justify-end gap-0.5 font-mono text-[12.5px] font-semibold tabular', positive ? 'text-eco' : 'text-mist-200')}>
                      {positive ? <ArrowDownLeft className="size-3" /> : <ArrowUpRight className="size-3" />}
                      {positive ? '+' : '−'}
                      {Math.abs(a.pts)} pts
                    </p>
                  ) : (
                    <p className="text-[11.5px] font-semibold text-eco">{a.type === 'ready' ? 'Ready' : 'Done'}</p>
                  )}
                  <p className="text-[10.5px] text-mist-400">{timeAgo(a.time, now)}</p>
                </div>
              </div>
            )
          })}
        </Card>
      </section>
    </div>
  )
}
