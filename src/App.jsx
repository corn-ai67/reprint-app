import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  Box,
  Boxes,
  Cpu,
  Globe,
  Info,
  Layers,
  MapPin,
  Maximize2,
  Monitor,
  Phone,
  Printer,
  QrCode,
  Recycle,
  RotateCcw,
  Sparkles,
  Wallet,
  Wrench,
  Zap,
} from 'lucide-react'
import { StoreProvider, useStore } from './store'
import PhoneFrame from './components/PhoneFrame'
import BottomNav from './components/BottomNav'
import Toasts from './components/Toasts'
import ScannerModal from './components/ScannerModal'
import CashOutModal from './components/CashOutModal'
import OrderPrintModal from './components/OrderPrintModal'
import UnlockLockerModal from './components/UnlockLockerModal'

import WalletScreen from './screens/WalletScreen'
import CreateScreen from './screens/CreateScreen'
import KiosksScreen from './screens/KiosksScreen'
import MyPrintsScreen from './screens/MyPrintsScreen'
import BlueprintViewer from './components/blueprint/BlueprintViewer'
import KioskRoot from './components/kiosk/KioskRoot'
import ConnectIOSModal from './components/ConnectIOSModal'
import { cx, thb } from './lib/format'
import { sound } from './components/blueprint/AudioFeedback'

function MainApp() {
  const { state, setTab, openModal, reset } = useStore()
  // Primary application mode: 'kiosk' (Embedded 15" Display), 'blueprint' (Hardware X-Ray CAD), or 'mobile' (Companion App)
  const [primaryMode, setPrimaryMode] = useState('kiosk')
  const [showIOSModal, setShowIOSModal] = useState(false)

  const activeTab = state.tab

  return (
    <div className="relative min-h-screen w-full bg-[#030708] font-sans text-mist-100 overflow-x-hidden selection:bg-eco selection:text-ink-950 flex flex-col">
      {/* Background ambient lighting */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="absolute -top-[20%] left-1/4 h-[650px] w-[650px] rounded-full bg-eco/10 blur-[140px]" />
        <div className="absolute top-1/2 -right-[15%] h-[600px] w-[600px] rounded-full bg-volt/10 blur-[150px]" />
        <div className="absolute -bottom-[20%] left-1/3 h-[500px] w-[500px] rounded-full bg-emerald-700/10 blur-[130px]" />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          TOP GLOBAL NAVIGATION HEADER: BRAND & MODE SWITCHER
      ───────────────────────────────────────────────────────────── */}
      <header className="relative z-30 flex items-center justify-between border-b border-white/10 bg-[#070d10]/80 px-4 lg:px-8 py-3.5 backdrop-blur-xl">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-xl bg-eco/10 border border-eco/30">
            <Recycle className="size-5 text-eco animate-spin-slow motion-safe-loop" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                RePrint <span className="text-gradient">Hardware Architecture</span>
              </span>
              <span className="hidden sm:inline-flex rounded-full border border-eco/30 bg-eco/10 px-2 py-0.5 font-mono text-[9px] font-bold text-eco">
                PORTFOLIO CAD
              </span>
            </div>
            <span className="text-[11px] text-mist-400 block -mt-0.5">
              Bottle-to-3D-Print Reverse Vending Machine (RVM) Micro-Factory
            </span>
          </div>
        </div>

        {/* Primary View Toggle: Kiosk Touchscreen vs Blueprint vs Mobile */}
        <div className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-black/60 p-1">
          <button
            onClick={() => {
              sound.playClick()
              setPrimaryMode('kiosk')
            }}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              primaryMode === 'kiosk'
                ? 'bg-gradient-to-r from-eco to-volt text-ink-950 font-black shadow-md shadow-eco/25'
                : 'text-mist-400 hover:text-white'
            }`}
          >
            <Monitor className="size-4" />
            <span>15" Embedded Kiosk</span>
            <span className="rounded-full bg-eco/20 px-1.5 py-0.2 text-[9px] font-bold text-eco">
              LIVE
            </span>
          </button>

          <button
            onClick={() => {
              sound.playClick()
              setPrimaryMode('blueprint')
            }}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              primaryMode === 'blueprint'
                ? 'bg-gradient-to-r from-eco to-volt text-ink-950 font-bold shadow-md shadow-eco/20'
                : 'text-mist-400 hover:text-white'
            }`}
          >
            <Cpu className="size-4" />
            <span>Hardware Blueprint</span>
          </button>

          <button
            onClick={() => {
              sound.playClick()
              setPrimaryMode('mobile')
            }}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              primaryMode === 'mobile'
                ? 'bg-gradient-to-r from-eco to-volt text-ink-950 font-bold shadow-md shadow-eco/20'
                : 'text-mist-400 hover:text-white'
            }`}
          >
            <Phone className="size-4" />
            <span>Mobile App</span>
          </button>
        </div>

        {/* Actions & Global Quick Telemetry */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              sound.playClick()
              setShowIOSModal(true)
            }}
            className="flex items-center gap-1.5 rounded-xl border border-volt/40 bg-volt/10 px-3 py-1.5 text-xs font-semibold text-volt hover:bg-volt hover:text-ink-950 transition cursor-pointer shadow-sm shadow-volt/20"
            title="Open on iPhone or iPad via Wi-Fi QR Code"
          >
            <QrCode className="size-3.5" />
            <span className="hidden sm:inline">View on iOS (QR)</span>
            <span className="sm:hidden">iOS</span>
          </button>

          <div className="hidden xl:flex items-center gap-4 text-xs font-mono text-mist-300">
            <div className="flex items-center gap-1.5">
              <Globe className="size-3.5 text-volt" />
              <span>Bangkok Fleet: 5 Live</span>
            </div>
            <span className="text-white/20">|</span>
            <div className="flex items-center gap-1.5 text-eco">
              <span className="size-1.5 rounded-full bg-eco animate-ping" />
              <span>24V PLC Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          PRIMARY APPLICATION VIEWPORTS
      ───────────────────────────────────────────────────────────── */}
      <main className="relative z-10 flex-1 flex flex-col">
        {/* MODE 1: 15-INCH EMBEDDED KIOSK TOUCHSCREEN (PRIMARY DEFAULT) */}
        {primaryMode === 'kiosk' && (
          <div className="w-full flex-1">
            <KioskRoot />
          </div>
        )}

        {/* MODE 2: HARDWARE BLUEPRINT & X-RAY CAD VIEWER */}
        {primaryMode === 'blueprint' && (
          <div className="w-full flex-1">
            <BlueprintViewer />
          </div>
        )}

        {/* MODE 2: MOBILE COMPANION APP SIMULATION */}
        {primaryMode === 'mobile' && (
          <div className="flex flex-1 items-center justify-center p-4 lg:p-8">
            <div className="flex w-full max-w-7xl flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14">
              {/* LEFT PANEL: FLEET TELEMETRY & GUIDE */}
              <aside className="w-full lg:w-[380px] xl:w-[420px] space-y-5 text-left order-2 lg:order-1">
                {/* Brand header */}
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-eco/30 bg-eco/10 px-3 py-1 text-[12px] font-semibold text-eco backdrop-blur">
                    <Recycle className="size-3.5 animate-spin-slow motion-safe-loop" />
                    <span>Smart City Circular Economy</span>
                  </div>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    RePrint <span className="text-gradient">Ecosystem</span>
                  </h1>
                  <p className="text-[14px] text-mist-300 leading-relaxed">
                    Customer smartphone interface for depositing PET bottles, tracking filament credits, custom 3D model slicing, and contact-free locker collection.
                  </p>
                </div>

                {/* Bangkok Live Network Stats */}
                <div className="rounded-3xl border border-white/10 bg-ink-850/70 p-4 space-y-3 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-mist-400">
                      <Globe className="size-3.5 text-volt" /> Bangkok Live Fleet IoT
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-eco">
                      <span className="size-1.5 rounded-full bg-eco animate-ping" /> 5 Kiosks Live
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                      <span className="text-[10px] uppercase text-mist-400 block">Bottles Today</span>
                      <span className="font-mono text-[16px] font-bold text-white tabular">
                        {state.network.bottlesToday.toLocaleString()}
                      </span>
                    </div>
                    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                      <span className="text-[10px] uppercase text-mist-400 block">rPET Made</span>
                      <span className="font-mono text-[16px] font-bold text-eco tabular">
                        {state.network.kgToday} kg
                      </span>
                    </div>
                    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-center">
                      <span className="text-[10px] uppercase text-mist-400 block">Parts Printed</span>
                      <span className="font-mono text-[16px] font-bold text-volt tabular">
                        {state.network.printsToday}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Guided Portfolio Interactive Walkthrough */}
                <div className="rounded-3xl border border-white/10 bg-ink-850/70 p-4 space-y-3 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[12px] font-semibold text-white">
                      <Sparkles className="size-4 text-eco" /> Interactive Demo Journey
                    </span>
                    <button
                      onClick={() => reset()}
                      className="flex items-center gap-1 text-[11px] font-medium text-mist-400 hover:text-white"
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
                      className="flex w-full items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-left hover:border-eco/40 hover:bg-eco/[0.06] transition"
                    >
                      <span className="flex items-center gap-2">
                        <span className="grid size-5 place-items-center rounded-full bg-eco/20 text-eco text-[10px] font-bold">1</span>
                        <span>Deposit bottles & earn rPET points</span>
                      </span>
                      <ArrowRight className="size-3.5 text-mist-400" />
                    </button>

                    <button
                      onClick={() => setTab('create')}
                      className="flex w-full items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-left hover:border-volt/40 hover:bg-volt/[0.06] transition"
                    >
                      <span className="flex items-center gap-2">
                        <span className="grid size-5 place-items-center rounded-full bg-volt/20 text-volt text-[10px] font-bold">2</span>
                        <span>Browse catalog or upload custom .STL</span>
                      </span>
                      <ArrowRight className="size-3.5 text-mist-400" />
                    </button>

                    <button
                      onClick={() => setTab('kiosks')}
                      className="flex w-full items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-left hover:border-eco/40 hover:bg-eco/[0.06] transition"
                    >
                      <span className="flex items-center gap-2">
                        <span className="grid size-5 place-items-center rounded-full bg-eco/20 text-eco text-[10px] font-bold">3</span>
                        <span>View live Pullstruder & 4-printer telemetry</span>
                      </span>
                      <ArrowRight className="size-3.5 text-mist-400" />
                    </button>

                    <button
                      onClick={() => setTab('prints')}
                      className="flex w-full items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-left hover:border-volt/40 hover:bg-volt/[0.06] transition"
                    >
                      <span className="flex items-center gap-2">
                        <span className="grid size-5 place-items-center rounded-full bg-volt/20 text-volt text-[10px] font-bold">4</span>
                        <span>Track live print & unlock smart locker B2</span>
                      </span>
                      <ArrowRight className="size-3.5 text-mist-400" />
                    </button>
                  </div>
                </div>

                {/* Switch back to Hardware Blueprint */}
                <button
                  onClick={() => setPrimaryMode('blueprint')}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-volt/30 bg-volt/10 p-3 text-xs font-semibold text-volt hover:bg-volt hover:text-ink-950 transition"
                >
                  <Cpu className="size-4" />
                  <span>Switch back to Hardware Blueprint CAD</span>
                </button>
              </aside>

              {/* CENTER PIECE: REALISTIC SMARTPHONE FRAME */}
              <div className="relative flex justify-center order-1 lg:order-2">
                <PhoneFrame>
                  {/* Dynamic Island drop toasts */}
                  <Toasts />

                  {/* In-device modals */}
                  <ScannerModal />
                  <CashOutModal />
                  <OrderPrintModal />
                  <UnlockLockerModal />

                  {/* Scrollable screen viewports */}
                  <div className="no-scrollbar h-full w-full overflow-y-auto overscroll-contain pt-[58px] pb-[86px]">
                    {activeTab === 'wallet' && <WalletScreen />}
                    {activeTab === 'create' && <CreateScreen />}
                    {activeTab === 'kiosks' && <KiosksScreen />}
                    {activeTab === 'prints' && <MyPrintsScreen />}
                  </div>

                  {/* In-device Bottom Navigation Bar */}
                  <BottomNav />
                </PhoneFrame>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Connect to iOS QR & PWA Modal */}
      <ConnectIOSModal isOpen={showIOSModal} onClose={() => setShowIOSModal(false)} />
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
