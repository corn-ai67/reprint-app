import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import {
  Check,
  Copy,
  ExternalLink,
  Info,
  Layers,
  Phone,
  QrCode,
  Share2,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react'
import { sound } from './blueprint/AudioFeedback'

export default function ConnectIOSModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState('wifi')

  if (!isOpen) return null

  // Determine current host or fallback to discovered local LAN IP
  const port = window.location.port || '5173'
  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  const targetIp = '192.168.1.37'
  const iosUrl = isLocalhost ? `http://${targetIp}:${port}` : window.location.href.split('#')[0].split('?')[0]

  const copyToClipboard = () => {
    sound.playClick()
    navigator.clipboard.writeText(iosUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-fade">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-white/20 bg-[#070e12] p-6 shadow-2xl text-mist-100 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-2xl bg-volt/10 border border-volt/30">
              <Phone className="size-5 text-volt" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <span>View on iPhone & iPad</span>
                <span className="rounded-full bg-volt/20 px-2 py-0.5 font-mono text-[9px] font-bold text-volt">
                  iOS Safari / PWA
                </span>
              </h3>
              <p className="text-xs text-mist-300">
                {isLocalhost ? 'Instant wireless connection over local Wi-Fi' : 'Scan to launch the live app directly on your phone'}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClick()
              onClose()
            }}
            className="grid size-8 place-items-center rounded-xl border border-white/10 bg-white/5 text-mist-400 hover:text-white transition"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Tab switch between Quick Wi-Fi & Native PWA Guide */}
        <div className="flex rounded-xl border border-white/10 bg-black/40 p-1 text-xs">
          <button
            onClick={() => setActiveTab('wifi')}
            className={`flex-1 py-1.5 rounded-lg font-medium transition ${
              activeTab === 'wifi' ? 'bg-volt text-ink-950 font-bold' : 'text-mist-400 hover:text-white'
            }`}
          >
            1. Scan QR Code
          </button>
          <button
            onClick={() => setActiveTab('pwa')}
            className={`flex-1 py-1.5 rounded-lg font-medium transition ${
              activeTab === 'pwa' ? 'bg-eco text-ink-950 font-bold' : 'text-mist-400 hover:text-white'
            }`}
          >
            2. Add to Home Screen (PWA)
          </button>
        </div>

        {/* TAB 1: QR CODE & INSTANT CONNECT */}
        {activeTab === 'wifi' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-5 bg-black/50 p-4 rounded-2xl border border-white/[0.08]">
              {/* High-contrast QR Code with White Rounded Background for Camera Focus */}
              <div className="rounded-2xl bg-white p-3 shadow-lg shrink-0">
                <QRCodeSVG
                  value={iosUrl}
                  size={140}
                  level="M"
                  includeMargin={false}
                />
              </div>

              {/* Instructions */}
              <div className="space-y-2 text-xs">
                <div className="flex items-start gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-volt/20 text-volt text-[10px] font-bold shrink-0 mt-0.5">
                    1
                  </span>
                  <span>{isLocalhost ? 'Connect your iPhone / iPad to the same Wi-Fi.' : 'Make sure your phone has an internet connection.'}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-volt/20 text-volt text-[10px] font-bold shrink-0 mt-0.5">
                    2
                  </span>
                  <span>Open your native <strong>iOS Camera</strong> app and point it at this QR code.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-volt/20 text-volt text-[10px] font-bold shrink-0 mt-0.5">
                    3
                  </span>
                  <span>Tap the yellow Safari link banner to launch the live viewer!</span>
                </div>
              </div>
            </div>

            {/* Direct URL copy field */}
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/60 p-2.5 font-mono text-xs">
              <span className="text-volt truncate px-1">{iosUrl}</span>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition shrink-0"
              >
                {copied ? <Check className="size-3.5 text-eco" /> : <Copy className="size-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: PWA ADD TO HOME SCREEN INSTRUCTIONS */}
        {activeTab === 'pwa' && (
          <div className="space-y-3 text-xs leading-relaxed">
            <p className="text-mist-200">
              For the ultimate native iOS experience with full-screen view (no Safari search bar, no navigation bottom bar, notch/Dynamic Island support):
            </p>

            <div className="space-y-2.5">
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-black/40 p-3">
                <Share2 className="size-5 text-volt shrink-0" />
                <div>
                  <strong className="text-white block">Step 1: Tap the Share button</strong>
                  <span className="text-mist-400">In iOS Safari, tap the square Share icon at the bottom of the screen.</span>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-black/40 p-3">
                <Sparkles className="size-5 text-eco shrink-0" />
                <div>
                  <strong className="text-white block">Step 2: Tap "Add to Home Screen"</strong>
                  <span className="text-mist-400">Scroll down the share sheet and tap the <strong>Add to Home Screen</strong> button.</span>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-black/40 p-3">
                <Layers className="size-5 text-amber-400 shrink-0" />
                <div>
                  <strong className="text-white block">Step 3: Launch from your Home Screen</strong>
                  <span className="text-mist-400">Tap the new <strong>Super Recycle</strong> icon on your home screen to enjoy the standalone native app!</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer info */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] font-mono text-mist-400">
          <div className="flex items-center gap-1.5">
            <Wifi className="size-3.5 text-eco" />
            <span>{isLocalhost ? `LAN: ${targetIp}:${port}` : 'Live HTTPS · GitHub Pages'}</span>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:underline"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  )
}
