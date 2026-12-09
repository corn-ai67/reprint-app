import { useEffect, useState } from 'react'
import { Signal, Wifi } from 'lucide-react'

const SCREEN_W = 390
const SCREEN_H = 844
const BEZEL = 14

function useFitScale() {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const fit = () => {
      const h = SCREEN_H + BEZEL * 2 + 48
      const w = SCREEN_W + BEZEL * 2 + 32
      setScale(Math.min(1, window.innerHeight / h, window.innerWidth / w))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])
  return scale
}

function StatusBar() {
  const [time, setTime] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 15_000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-50 flex h-[54px] items-center justify-between px-8 pt-1 text-white">
      <span className="w-16 text-center font-display text-[16px] font-semibold tabular tracking-tight">
        {time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
      </span>
      <div className="flex w-20 items-center justify-end gap-1.5">
        <Signal className="size-[17px]" strokeWidth={2.6} />
        <Wifi className="size-[17px]" strokeWidth={2.6} />
        <div className="relative ml-0.5 flex h-[13px] w-[26px] items-center rounded-[4px] border border-white/50 p-[1.5px]">
          <div className="h-full w-[78%] rounded-[2px] bg-white" />
          <div className="absolute -right-[3.5px] top-1/2 h-[5px] w-[2px] -translate-y-1/2 rounded-r bg-white/50" />
        </div>
      </div>
    </div>
  )
}

/**
 * Realistic smartphone shell. Children render inside the screen, which is a
 * positioned container so in-app sheets/modals stay clipped to the device.
 */
export default function PhoneFrame({ children }) {
  const [isMobileScreen, setIsMobileScreen] = useState(false)
  const scale = useFitScale()

  useEffect(() => {
    const check = () => setIsMobileScreen(window.innerWidth < 520)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const outerW = SCREEN_W + BEZEL * 2
  const outerH = SCREEN_H + BEZEL * 2

  // On real phone screens, render sleek rounded container so presentation below remains accessible
  if (isMobileScreen) {
    return (
      <div
        id="phone-screen"
        className="relative h-[82dvh] w-full max-w-[420px] overflow-hidden rounded-3xl border border-white/10 bg-ink-950 shadow-2xl [container-type:inline-size]"
      >
        {children}
      </div>
    )
  }

  return (
    <div style={{ width: outerW * scale, height: outerH * scale }} className="relative shrink-0">
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: outerW, height: outerH, transform: `scale(${scale})` }}
      >
        {/* side buttons */}
        <div className="absolute -left-[3px] top-[120px] h-[32px] w-[4px] rounded-l-md bg-gradient-to-b from-[#3a4a50] to-[#1d272b]" />
        <div className="absolute -left-[3px] top-[178px] h-[62px] w-[4px] rounded-l-md bg-gradient-to-b from-[#3a4a50] to-[#1d272b]" />
        <div className="absolute -left-[3px] top-[252px] h-[62px] w-[4px] rounded-l-md bg-gradient-to-b from-[#3a4a50] to-[#1d272b]" />
        <div className="absolute -right-[3px] top-[200px] h-[96px] w-[4px] rounded-r-md bg-gradient-to-b from-[#3a4a50] to-[#1d272b]" />

        {/* titanium frame */}
        <div className="absolute inset-0 rounded-[64px] bg-gradient-to-br from-[#4b5c62] via-[#1a2428] to-[#3b4a50] p-[2px] shadow-[0_50px_120px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.06),0_0_90px_-10px_rgba(52,211,153,0.25)]">
          <div className="h-full w-full rounded-[62px] bg-black p-[12px]">
            {/* screen */}
            <div
              id="phone-screen"
              className="relative h-full w-full overflow-hidden rounded-[50px] bg-ink-950 [container-type:inline-size]"
              style={{ width: SCREEN_W, height: SCREEN_H }}
            >
              <StatusBar />
              {/* dynamic island */}
              <div className="absolute left-1/2 top-[11px] z-[60] flex h-[34px] w-[122px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-3">
                <div className="size-[10px] rounded-full bg-[#0b1a24] ring-1 ring-[#14303d]" />
              </div>
              {children}
              {/* home indicator */}
              <div className="pointer-events-none absolute bottom-[8px] left-1/2 z-[70] h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-white/80" />
            </div>
          </div>
        </div>
        {/* glass sheen */}
        <div className="pointer-events-none absolute inset-0 rounded-[64px] bg-[linear-gradient(115deg,rgba(255,255,255,0.07)_0%,transparent_28%,transparent_70%,rgba(255,255,255,0.03)_100%)]" />
      </div>
    </div>
  )
}
