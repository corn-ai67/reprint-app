import { useState } from 'react'
import {
  ArrowRight,
  Box,
  Globe,
  Lock,
  QrCode,
  Recycle,
  RotateCcw,
  ScanLine,
  Sparkles,
} from 'lucide-react'
import { StoreProvider, useStore } from './store'
import PhoneFrame from './components/PhoneFrame'
import BottomNav from './components/BottomNav'
import Toasts from './components/Toasts'
import ScannerModal from './components/ScannerModal'
import CashOutModal from './components/CashOutModal'
import OrderPrintModal from './components/OrderPrintModal'
import UnlockLockerModal from './components/UnlockLockerModal'
import ConnectIOSModal from './components/ConnectIOSModal'

import WalletScreen from './screens/WalletScreen'
import CreateScreen from './screens/CreateScreen'
import KiosksScreen from './screens/KiosksScreen'
import MyPrintsScreen from './screens/MyPrintsScreen'

function MainApp() {
  const { state, setTab, openModal, reset } = useStore()
  const [showPhoneModal, setShowPhoneModal] = useState(false)
  const activeTab = state.tab

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#030708] font-sans text-mist-100 selection:bg-eco selection:text-ink-950">
      {/* Ambient background lighting */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="absolute -top-[18%] left-[18%] h-[640px] w-[640px] rounded-full bg-eco/12 blur-[140px]" />
        <div className="absolute top-[42%] -right-[12%] h-[580px] w-[580px] rounded-full bg-volt/12 blur-[150px]" />
        <div className="absolute -bottom-[18%] left-[32%] h-[480px] w-[480px] rounded-full bg-emerald-700/12 blur-[130px]" />
      </div>

      {/* Minimal Top Brand Bar */}
      <header className="relative z-30 flex items-center justify-between border-b border-white/[0.08] bg-[#070d10]/75 px-4 py-3 backdrop-blur-xl lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-xl border border-eco/30 bg-eco/10 shadow-[0_0_24px_-6px_rgba(52,211,153,0.5)]">
            <Recycle className="size-5 text-eco animate-spin-slow motion-safe-loop" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                Super <span className="text-gradient">Recycle</span>
              </span>
              <span className="hidden rounded-full border border-eco/30 bg-eco/10 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-eco sm:inline-flex">
                INTERACTIVE PROTOTYPE
              </span>
            </div>
            <span className="-mt-0.5 block text-[11px] text-mist-400">
              A Bottle to 3D Recycling Plastic Printing Machine
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-mist-300 md:flex">
            <span className="size-1.5 rounded-full bg-eco animate-ping" />
            <span>Bangkok Network · 5 Machines Live</span>
          </div>

          <button
            onClick={() => setShowPhoneModal(true)}
            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-volt/40 bg-volt/10 px-3 py-1.5 text-xs font-semibold text-volt shadow-sm shadow-volt/20 transition hover:bg-volt hover:text-ink-950"
            title="Scan QR code to open on your phone"
          >
            <QrCode className="size-3.5" />
            <span className="hidden sm:inline">Open on Phone</span>
            <span className="sm:hidden">QR</span>
          </button>
        </div>
      </header>

      {/* Main Showcase: Presentation & Explanation + Interactive Phone App */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-6 lg:px-10 lg:py-10">
        <div className="flex w-full max-w-6xl flex-col items-center justify-center gap-10 lg:flex-row lg:items-center lg:gap-16">
          {/* LEFT COLUMN: EXPLANATION, HOW IT WORKS, TELEMETRY & DEMO JOURNEY */}
          <aside className="order-2 w-full max-w-[500px] space-y-5 text-left lg:order-1 lg:w-[460px] xl:w-[490px]">
            {/* Hero Story */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-eco/30 bg-eco/10 px-3 py-1 text-[12px] font-semibold text-eco backdrop-blur">
                <Recycle className="size-3.5 animate-spin-slow motion-safe-loop" />
                <span>Smart City Circular Economy · Bangkok</span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl">
                Turn PET bottles into{' '}
                <span className="text-gradient">3D-printed goods.</span>
              </h1>

              <p className="text-[14px] leading-relaxed text-mist-300">
                The <strong className="font-semibold text-white">Super Recycle</strong> companion app connects bottle-to-3D recycling plastic printing machines directly to your pocket. Deposit plastic bottles to earn instant rPET credits (<span className="font-mono text-eco">1g = 1 pt = ฿0.20</span>), slice custom <span className="font-mono text-mist-100">.STL</span> models or choose ready-made designs, and collect prints contact-free from smart lockers.
              </p>
            </div>

            {/* 3-Step Visual Flow */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-white/[0.08] bg-ink-850/60 p-3 backdrop-blur-xl">
                <div className="mb-1.5 flex items-center justify-between">
                  <ScanLine className="size-4 text-eco" />
                  <span className="font-mono text-[10px] text-mist-400">01</span>
                </div>
                <p className="text-[12px] font-semibold text-white">Deposit</p>
                <p className="mt-0.5 text-[10.5px] leading-snug text-mist-400">
                  Scan machine QR &amp; earn rPET points
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-ink-850/60 p-3 backdrop-blur-xl">
                <div className="mb-1.5 flex items-center justify-between">
                  <Box className="size-4 text-volt" />
                  <span className="font-mono text-[10px] text-mist-400">02</span>
                </div>
                <p className="text-[12px] font-semibold text-white">3D Print</p>
                <p className="mt-0.5 text-[10.5px] leading-snug text-mist-400">
                  Pick catalog items or slice .STL
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-ink-850/60 p-3 backdrop-blur-xl">
                <div className="mb-1.5 flex items-center justify-between">
                  <Lock className="size-4 text-eco" />
                  <span className="font-mono text-[10px] text-mist-400">03</span>
                </div>
                <p className="text-[12px] font-semibold text-white">Collect</p>
                <p className="mt-0.5 text-[10.5px] leading-snug text-mist-400">
                  Unlock locker via PIN or QR
                </p>
              </div>
            </div>

            {/* Bangkok Live Network Stats */}
            <div className="space-y-3 rounded-3xl border border-white/10 bg-ink-850/70 p-4 shadow-lg shadow-black/30 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-mist-400">
                  <Globe className="size-3.5 text-volt" /> Bangkok Live Fleet IoT
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-eco">
                  <span className="size-1.5 rounded-full bg-eco animate-ping" /> 5 Machines Live
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-2.5 text-center">
                  <span className="block text-[10px] uppercase tracking-wide text-mist-400">
                    Bottles Today
                  </span>
                  <span className="font-mono text-[16px] font-bold text-white tabular">
                    {state.network.bottlesToday.toLocaleString()}
                  </span>
                </div>
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-2.5 text-center">
                  <span className="block text-[10px] uppercase tracking-wide text-mist-400">
                    rPET Made
                  </span>
                  <span className="font-mono text-[16px] font-bold text-eco tabular">
                    {state.network.kgToday} kg
                  </span>
                </div>
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-2.5 text-center">
                  <span className="block text-[10px] uppercase tracking-wide text-mist-400">
                    Parts Printed
                  </span>
                  <span className="font-mono text-[16px] font-bold text-volt tabular">
                    {state.network.printsToday}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Guided Walkthrough */}
            <div className="space-y-3 rounded-3xl border border-white/10 bg-ink-850/70 p-4 shadow-lg shadow-black/30 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[12px] font-semibold text-white">
                  <Sparkles className="size-4 text-eco" /> Interactive Demo Journey
                </span>
                <button
                  onClick={() => reset()}
                  className="flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-mist-400 transition hover:bg-white/5 hover:text-white"
                  title="Reset simulation to initial state"
                >
                  <RotateCcw className="size-3" /> Reset
                </button>
              </div>

              <div className="space-y-2 text-[12px]">
                <button
                  onClick={() => {
                    setTab('wallet')
                    openModal('scanner', { kioskId: 'k04' })
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-2.5 text-left transition ${
                    activeTab === 'wallet'
                      ? 'border-eco/40 bg-eco/[0.08] text-white'
                      : 'border-white/[0.06] bg-white/[0.02] text-mist-200 hover:border-eco/40 hover:bg-eco/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-eco/20 text-[10px] font-bold text-eco">
                      1
                    </span>
                    <span>Deposit bottles &amp; earn rPET points</span>
                  </span>
                  <ArrowRight className="size-3.5 text-mist-400" />
                </button>

                <button
                  onClick={() => setTab('create')}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-2.5 text-left transition ${
                    activeTab === 'create'
                      ? 'border-volt/40 bg-volt/[0.08] text-white'
                      : 'border-white/[0.06] bg-white/[0.02] text-mist-200 hover:border-volt/40 hover:bg-volt/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-volt/20 text-[10px] font-bold text-volt">
                      2
                    </span>
                    <span>Browse 3D catalog or upload custom .STL</span>
                  </span>
                  <ArrowRight className="size-3.5 text-mist-400" />
                </button>

                <button
                  onClick={() => setTab('kiosks')}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-2.5 text-left transition ${
                    activeTab === 'kiosks'
                      ? 'border-eco/40 bg-eco/[0.08] text-white'
                      : 'border-white/[0.06] bg-white/[0.02] text-mist-200 hover:border-eco/40 hover:bg-eco/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-eco/20 text-[10px] font-bold text-eco">
                      3
                    </span>
                    <span>Inspect live Bangkok machines &amp; printer telemetry</span>
                  </span>
                  <ArrowRight className="size-3.5 text-mist-400" />
                </button>

                <button
                  onClick={() => setTab('prints')}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-2.5 text-left transition ${
                    activeTab === 'prints'
                      ? 'border-volt/40 bg-volt/[0.08] text-white'
                      : 'border-white/[0.06] bg-white/[0.02] text-mist-200 hover:border-volt/40 hover:bg-volt/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-volt/20 text-[10px] font-bold text-volt">
                      4
                    </span>
                    <span>Track live print &amp; unlock smart locker B2</span>
                  </span>
                  <ArrowRight className="size-3.5 text-mist-400" />
                </button>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: CENTERPIECE REALISTIC SMARTPHONE APPLICATION */}
          <div className="order-1 flex flex-col items-center gap-3 lg:order-2">
            <div className="relative flex justify-center">
              {/* Soft behind-device halo */}
              <div className="pointer-events-none absolute -inset-6 rounded-[72px] bg-gradient-to-tr from-eco/20 via-transparent to-volt/20 blur-3xl" />

              <PhoneFrame>
                {/* Dynamic Island drop toasts */}
                <Toasts />

                {/* In-device modals */}
                <ScannerModal />
                <CashOutModal />
                <OrderPrintModal />
                <UnlockLockerModal />

                {/* Scrollable screen viewports */}
                <div className="no-scrollbar h-full w-full overflow-y-auto overscroll-contain pt-[20px] pb-[86px] min-[520px]:pt-[58px]">
                  {activeTab === 'wallet' && <WalletScreen />}
                  {activeTab === 'create' && <CreateScreen />}
                  {activeTab === 'kiosks' && <KiosksScreen />}
                  {activeTab === 'prints' && <MyPrintsScreen />}
                </div>

                {/* In-device Bottom Navigation Bar */}
                <BottomNav />
              </PhoneFrame>
            </div>

            <p className="hidden text-center font-mono text-[11px] text-mist-400 lg:block">
              Live interactive app · Tap inside the screen or click any step on the left
            </p>
          </div>
        </div>
      </main>

      {/* Open on Phone QR & PWA Guide Modal */}
      <ConnectIOSModal isOpen={showPhoneModal} onClose={() => setShowPhoneModal(false)} />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <MainApp />
    </StoreProvider>
  )
}
