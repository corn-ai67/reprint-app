import { useEffect, useState } from 'react'
import {
  Globe,
  Radio,
  Recycle,
  Sparkles,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react'
import { sound } from '../blueprint/AudioFeedback'
import { TRANSLATIONS } from './kioskI18n'

export default function KioskHeader({ lang, setLang, isMuted, setIsMuted, onHomeClick }) {
  const [timeStr, setTimeStr] = useState('')
  const [dateStr, setDateStr] = useState('')
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTimeStr(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      )
      setDateStr(
        now.toLocaleDateString(lang === 'th' ? 'th-TH' : lang === 'zh' ? 'zh-CN' : 'en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        })
      )
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [lang])

  return (
    <header className="relative z-20 flex flex-wrap items-center justify-between border-b border-white/10 bg-[#070d10]/95 px-6 py-3.5 backdrop-blur-xl">
      {/* Brand & Unit Info */}
      <div
        onClick={onHomeClick}
        className="flex cursor-pointer items-center gap-3.5 transition active:scale-98"
        title="Return to Idle Screen"
      >
        <div className="relative grid size-11 place-items-center rounded-2xl border border-eco/40 bg-eco/10 shadow-[0_0_20px_rgba(52,211,153,0.25)]">
          <Recycle className="size-6 text-eco animate-spin-slow" />
          <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-eco animate-ping" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-xl font-extrabold tracking-tight text-white">
              RePrint <span className="bg-gradient-to-r from-eco via-volt to-emerald-400 bg-clip-text text-transparent">Micro-Factory</span>
            </h1>
            <span className="rounded-full border border-eco/30 bg-eco/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-eco">
              15" EMBEDDED KIOSK
            </span>
          </div>
          <p className="flex items-center gap-2 text-xs font-medium text-mist-400">
            <span>{t.unit}</span>
            <span className="text-white/20">•</span>
            <span className="flex items-center gap-1 text-eco">
              <span className="size-1.5 rounded-full bg-eco" />
              {t.statusOnline}
            </span>
          </p>
        </div>
      </div>

      {/* Center Digital Clock & Date */}
      <div className="hidden md:flex flex-col items-center">
        <div className="flex items-center gap-2 font-mono text-2xl font-black tracking-widest text-white">
          <span>{timeStr}</span>
          <span className="text-xs font-normal text-mist-400">ICT</span>
        </div>
        <span className="text-[11px] font-mono uppercase tracking-wider text-mist-400">
          {dateStr}
        </span>
      </div>

      {/* Right Controls: Language Selector & Audio */}
      <div className="flex items-center gap-3">
        {/* Language switcher */}
        <div className="flex items-center rounded-xl border border-white/10 bg-black/60 p-1 shadow-inner">
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              setLang('en')
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              lang === 'en'
                ? 'bg-eco text-ink-950 shadow-sm'
                : 'text-mist-400 hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              setLang('th')
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              lang === 'th'
                ? 'bg-eco text-ink-950 shadow-sm'
                : 'text-mist-400 hover:text-white'
            }`}
          >
            ไทย
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick()
              setLang('zh')
            }}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              lang === 'zh'
                ? 'bg-eco text-ink-950 shadow-sm'
                : 'text-mist-400 hover:text-white'
            }`}
          >
            中文
          </button>
        </div>

        {/* Audio Mute / Unmute */}
        <button
          type="button"
          onClick={() => {
            const nextMuted = sound.toggleMute()
            setIsMuted(nextMuted)
          }}
          className={`grid size-9 place-items-center rounded-xl border transition ${
            isMuted
              ? 'border-white/10 bg-white/5 text-mist-400'
              : 'border-volt/40 bg-volt/10 text-volt shadow-[0_0_12px_rgba(34,211,238,0.2)]'
          }`}
          title={isMuted ? 'Unmute Kiosk Audio' : 'Mute Kiosk Audio'}
        >
          {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
        </button>
      </div>
    </header>
  )
}
