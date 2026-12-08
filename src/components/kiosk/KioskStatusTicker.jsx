import { Activity, Cpu, Gauge, Layers, Printer, Wind, Zap } from 'lucide-react'
import { TRANSLATIONS } from './kioskI18n'

export default function KioskStatusTicker({ lang = 'en' }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en

  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#060b0e]/95 px-6 py-2.5 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        {/* Main Required Live Ticker */}
        <div className="flex flex-wrap items-center gap-2.5 md:gap-4 text-mist-200">
          {/* Pullstruder */}
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-eco opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-eco" />
            </span>
            <div className="flex items-center gap-1.5 font-bold text-white">
              <Zap className="size-3.5 text-eco" />
              <span>{t.tickerPullstruder}</span>
            </div>
            <span className="hidden sm:inline text-[11px] text-eco/80">(218°C · 1.75mm)</span>
          </div>

          <span className="text-white/20">|</span>

          {/* 3D Printers */}
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="relative inline-flex size-2 rounded-full bg-volt" />
            </span>
            <div className="flex items-center gap-1.5 font-bold text-white">
              <Printer className="size-3.5 text-volt" />
              <span>{t.tickerPrinters}</span>
            </div>
            <span className="hidden sm:inline text-[11px] text-mist-400">
              (#1, #3, #4 Ready · #2 Printing)
            </span>
          </div>

          <span className="text-white/20">|</span>

          {/* Air Quality */}
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <div className="flex items-center gap-1.5 font-bold text-emerald-400">
              <Wind className="size-3.5 text-emerald-400" />
              <span>{t.tickerAir}</span>
            </div>
            <span className="hidden lg:inline text-[11px] text-mist-400">
              ({t.tickerHEPA})
            </span>
          </div>
        </div>

        {/* Right side telemetry tags */}
        <div className="hidden xl:flex items-center gap-3 text-[11px] text-mist-400">
          <div className="flex items-center gap-1.5">
            <Layers className="size-3 text-volt" />
            <span>Spool: 640g Cyan rPET</span>
          </div>
          <span className="text-white/15">•</span>
          <div className="flex items-center gap-1.5">
            <Cpu className="size-3 text-eco" />
            <span>Chamber: 24.2°C</span>
          </div>
          <span className="text-white/15">•</span>
          <div className="flex items-center gap-1.5">
            <Gauge className="size-3 text-mist-300" />
            <span>Lockers: 6/8 Free</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
