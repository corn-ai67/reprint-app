import { Box, MapPin, Printer, Wallet } from 'lucide-react'
import { useStore } from '../store'
import { cx } from '../lib/format'

const TABS = [
  { id: 'wallet', label: 'Wallet', Icon: Wallet },
  { id: 'create', label: 'Create', Icon: Box },
  { id: 'kiosks', label: 'Machines', Icon: MapPin },
  { id: 'prints', label: 'My Prints', Icon: Printer },
]

export default function BottomNav() {
  const { state, setTab } = useStore()
  const ready = state.orders.filter((o) => o.status === 'ready').length
  const active = state.orders.some((o) => ['queued', 'heating', 'printing', 'cooling', 'spooling'].includes(o.status))

  return (
    <nav
      aria-label="Primary"
      className="absolute inset-x-0 bottom-0 z-30 border-t border-white/[0.06] bg-ink-950/80 px-3 pb-[26px] pt-2 backdrop-blur-xl"
    >
      <ul className="grid grid-cols-4">
        {TABS.map(({ id, label, Icon }) => {
          const on = state.tab === id
          return (
            <li key={id}>
              <button
                id={`nav-${id}`}
                onClick={() => setTab(id)}
                aria-current={on ? 'page' : undefined}
                className="group relative flex w-full flex-col items-center gap-1 py-1.5"
              >
                <span
                  className={cx(
                    'relative grid h-8 w-14 place-items-center rounded-full transition-all duration-300 ease-ios',
                    on ? 'bg-gradient-to-r from-eco/20 to-volt/20 shadow-[0_0_20px_-4px_rgba(52,211,153,0.6)]' : 'group-hover:bg-white/[0.05]',
                  )}
                >
                  <Icon
                    className={cx('size-[21px] transition-all duration-300', on ? 'scale-110 text-eco' : 'text-mist-400 group-hover:text-mist-100')}
                    strokeWidth={on ? 2.4 : 2}
                  />
                  {id === 'prints' && ready > 0 && (
                    <span className="absolute -right-0.5 -top-1 grid h-[18px] min-w-[18px] animate-pop place-items-center rounded-full bg-eco px-1 text-[10px] font-bold text-ink-950 ring-2 ring-ink-950">
                      {ready}
                    </span>
                  )}
                  {id === 'prints' && !ready && active && (
                    <span className="absolute right-2 top-0.5 size-2 rounded-full bg-volt ring-2 ring-ink-950" />
                  )}
                </span>
                <span className={cx('text-[10.5px] font-semibold transition-colors', on ? 'text-white' : 'text-mist-400')}>{label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
