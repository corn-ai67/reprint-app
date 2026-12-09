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

function MainApp() {
  const { state } = useStore()
  const activeTab = state.tab

  return (
    <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#030708] font-sans text-mist-100 selection:bg-eco selection:text-ink-950 min-[520px]:p-4">
      {/* Subtle ambient background on desktop */}
      <div className="pointer-events-none fixed inset-0 hidden overflow-hidden min-[520px]:block">
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div className="absolute -top-[20%] left-1/4 h-[650px] w-[650px] rounded-full bg-eco/10 blur-[140px]" />
        <div className="absolute top-1/2 -right-[15%] h-[600px] w-[600px] rounded-full bg-volt/10 blur-[150px]" />
        <div className="absolute -bottom-[20%] left-1/3 h-[500px] w-[500px] rounded-full bg-emerald-700/10 blur-[130px]" />
      </div>

      {/* Standalone RePrint Mobile Application */}
      <main className="relative z-10 flex w-full items-center justify-center min-[520px]:w-auto">
        <PhoneFrame>
          {/* Dynamic Island drop toasts */}
          <Toasts />

          {/* In-device modals */}
          <ScannerModal />
          <CashOutModal />
          <OrderPrintModal />
          <UnlockLockerModal />

          {/* Scrollable screen viewports */}
          <div className="no-scrollbar h-full w-full overflow-y-auto overscroll-contain pt-[max(16px,env(safe-area-inset-top))] pb-[86px] min-[520px]:pt-[58px]">
            {activeTab === 'wallet' && <WalletScreen />}
            {activeTab === 'create' && <CreateScreen />}
            {activeTab === 'kiosks' && <KiosksScreen />}
            {activeTab === 'prints' && <MyPrintsScreen />}
          </div>

          {/* In-device Bottom Navigation Bar */}
          <BottomNav />
        </PhoneFrame>
      </main>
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
