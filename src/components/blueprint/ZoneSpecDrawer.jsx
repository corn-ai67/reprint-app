import { useState, useEffect } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Gauge,
  Layers,
  Maximize2,
  Play,
  Sliders,
  Sparkles,
  Thermometer,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { sound } from './AudioFeedback'

export default function ZoneSpecDrawer({ zone, onClose, onSelectFlowStage }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [simTick, setSimTick] = useState(0)

  // Real-time jitter for telemetry readout
  useEffect(() => {
    const timer = setInterval(() => {
      setSimTick((t) => (t + 1) % 1000)
    }, 1200)
    return () => clearInterval(timer)
  }, [])

  if (!zone) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm animate-fade">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Slide-over Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/10 bg-[#070d10] text-mist-100 shadow-2xl transition-all duration-300 rounded-t-3xl sm:rounded-none">
        {/* Mobile drag handle */}
        <div className="h-1 w-12 rounded-full bg-white/20 mx-auto my-2 sm:hidden shrink-0" />

        {/* Header with Zone Badge & Subsystem Code */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-5 sm:px-6 py-4 sm:py-5 pt-safe">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="rounded-md border border-eco/30 bg-eco/10 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-eco uppercase">
                {zone.number}
              </span>
              <span className="font-mono text-[11px] tracking-widest text-mist-400">
                {zone.code}
              </span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-mist-300">
                {zone.tower === 'left' ? 'Left Tower (550 mm)' : zone.tower === 'right' ? 'Right Tower (650 mm)' : 'Exhaust Gantry'}
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
              {zone.title}
            </h2>
          </div>

          <button
            onClick={() => {
              sound.playClick()
              onClose()
            }}
            className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-mist-400 hover:bg-white/10 hover:text-white transition shrink-0"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Navigation Tabs - Swipeable on iOS */}
        <div className="flex border-b border-white/10 bg-white/[0.01] px-4 sm:px-6 overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', label: 'Overview & CAD Specs', icon: Layers },
            { id: 'sensors', label: 'Sensors & Hardware', icon: Cpu },
            { id: 'bottlenecks', label: 'Bottlenecks & Solves', icon: Wrench },
            { id: 'telemetry', label: 'Live Telemetry & Waveform', icon: Activity },
          ].map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sound.playClick()
                  setActiveTab(tab.id)
                }}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-3 sm:px-4 py-3 text-xs sm:text-[13px] font-medium transition ${
                  active
                    ? 'border-eco text-eco bg-eco/[0.04]'
                    : 'border-transparent text-mist-400 hover:text-white'
                }`}
              >
                <Icon className="size-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Drawer Body with iOS momentum touch scroll */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 ios-touch-scroll">
          {/* TAB 1: OVERVIEW & CAD SPECS */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Dimensions & Clearance Card */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-mist-300 flex items-center gap-2">
                    <Maximize2 className="size-4 text-volt" /> Physical Dimensions & Envelope
                  </h3>
                  <span className="font-mono text-[11px] text-eco">CAD Tolerance: ±0.15 mm</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-white/[0.06] bg-black/40 p-3">
                    <span className="text-[10px] uppercase text-mist-400 block">Bounding Envelope</span>
                    <span className="font-mono text-sm font-semibold text-white">{zone.dimensions}</span>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-black/40 p-3">
                    <span className="text-[10px] uppercase text-mist-400 block">Subsystem Mass</span>
                    <span className="font-mono text-sm font-semibold text-eco">{zone.weightKg} kg</span>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-black/40 p-3">
                    <span className="text-[10px] uppercase text-mist-400 block">Physical Location</span>
                    <span className="font-mono text-sm font-semibold text-volt">{zone.location}</span>
                  </div>
                </div>
              </div>

              {/* Power & Thermodynamic Specs */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-mist-300 flex items-center gap-2">
                  <Zap className="size-4 text-amber-400" /> Electrical & Thermodynamic Budget
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl border border-white/[0.06] bg-black/40 p-3">
                    <span className="text-[10px] uppercase text-mist-400 block">Voltage Rail</span>
                    <span className="font-mono text-sm font-semibold text-white">{zone.power.voltage}</span>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-black/40 p-3">
                    <span className="text-[10px] uppercase text-mist-400 block">Nominal Power</span>
                    <span className="font-mono text-sm font-semibold text-eco">{zone.power.nominalWatts} W</span>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-black/40 p-3">
                    <span className="text-[10px] uppercase text-mist-400 block">Peak Power</span>
                    <span className="font-mono text-sm font-semibold text-amber-300">{zone.power.peakWatts} W</span>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-black/40 p-3">
                    <span className="text-[10px] uppercase text-mist-400 block">Duty Cycle</span>
                    <span className="font-mono text-xs font-semibold text-mist-300">{zone.power.dutyCycle}</span>
                  </div>
                </div>
              </div>

              {/* Operating Performance Card */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-mist-300 flex items-center gap-2">
                  <Gauge className="size-4 text-emerald-400" /> Operating Benchmark Parameters
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(zone.operatingConditions).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-black/30 p-2.5">
                      <span className="text-xs text-mist-400 capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-mono text-xs font-semibold text-white">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action: Trigger Material Flow to this zone */}
              <div className="flex items-center justify-between rounded-2xl border border-eco/30 bg-eco/[0.06] p-4">
                <div className="space-y-0.5">
                  <span className="text-sm font-semibold text-white">Simulate Material Stream</span>
                  <p className="text-xs text-mist-300">Watch recycled PET bottles traverse through this specific sub-assembly.</p>
                </div>
                <button
                  onClick={() => {
                    sound.playSuccess()
                    onSelectFlowStage(zone.id)
                    onClose()
                  }}
                  className="flex items-center gap-1.5 rounded-xl bg-eco px-4 py-2 text-xs font-bold text-ink-950 hover:bg-eco-deep hover:text-white transition shadow-lg shadow-eco/20"
                >
                  <Play className="size-3.5 fill-current" />
                  <span>Start Flow Here</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: SENSORS & HARDWARE */}
          {activeTab === 'sensors' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-mist-400">
                  Industrial Component Inventory ({zone.sensors.length} Bill-of-Materials items)
                </span>
                <span className="font-mono text-[11px] text-eco">CAN bus & I2C Opto-Isolated</span>
              </div>

              <div className="space-y-3">
                {zone.sensors.map((sensor, idx) => (
                  <div
                    key={idx}
                    className="group rounded-2xl border border-white/10 bg-white/[0.02] p-4 hover:border-volt/40 hover:bg-volt/[0.03] transition space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="grid size-6 place-items-center rounded-lg bg-volt/10 font-mono text-[11px] font-bold text-volt">
                          {idx + 1}
                        </span>
                        <span className="font-semibold text-white text-sm">{sensor.name}</span>
                      </div>
                      <span className="rounded-md border border-white/10 bg-black/40 px-2 py-0.5 font-mono text-[10px] text-mist-400">
                        {sensor.type}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-mist-300 pl-8 leading-relaxed">
                      {sensor.spec}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: BOTTLENECKS & SOLVES */}
          {activeTab === 'bottlenecks' && (
            <div className="space-y-5">
              <p className="text-xs text-mist-300 leading-relaxed">
                Why standard hobbyist approaches fail in autonomous smart-city deployments, and the specific mechanical & sensor engineering architectures RePrint engineered to resolve them:
              </p>

              <div className="space-y-4">
                {zone.technicalBottlenecks.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-3"
                  >
                    {/* Bottleneck description */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                        <AlertTriangle className="size-4 shrink-0" />
                        <span>Core Bottleneck: {item.bottleneck}</span>
                      </div>
                      <p className="text-xs text-mist-300 leading-relaxed pl-6">
                        {item.description}
                      </p>
                    </div>

                    <div className="h-px w-full bg-white/[0.08]" />

                    {/* RePrint Engineering Solution */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-eco font-semibold text-sm">
                        <CheckCircle2 className="size-4 shrink-0 text-eco" />
                        <span>RePrint Hardware Solution</span>
                      </div>
                      <p className="text-xs text-mist-200 leading-relaxed pl-6 bg-eco/[0.04] p-3 rounded-xl border border-eco/20">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: LIVE TELEMETRY & WAVEFORM */}
          {activeTab === 'telemetry' && (
            <div className="space-y-6">
              {/* Telemetry live cards */}
              <div className="grid grid-cols-2 gap-3">
                {zone.telemetryKeys.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-black/40 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-mist-400">{item.label}</span>
                      <span className="size-2 rounded-full bg-eco animate-pulse" />
                    </div>
                    <div className="font-mono text-base font-bold text-white">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Oscilloscope / Waveform Visualizer */}
              <div className="rounded-2xl border border-white/10 bg-black/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-mist-400 flex items-center gap-1.5">
                    <Activity className="size-3.5 text-eco animate-pulse" /> Live Sensor Feedback Loop (CAN Bus)
                  </span>
                  <span className="font-mono text-[11px] text-eco">500 Hz Sampling</span>
                </div>

                {/* SVG Simulated Oscilloscope Canvas */}
                <div className="relative h-32 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#030708]">
                  {/* Grid lines */}
                  <div className="absolute inset-0 bg-grid opacity-30" />

                  <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                    {/* Baseline reference */}
                    <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#1f3139" strokeDasharray="4 4" strokeWidth="1" />

                    {/* Dynamic sine wave with noise */}
                    <path
                      d={`M ${Array.from({ length: 40 }).map((_, i) => {
                        const x = (i / 39) * 100
                        const angle = (i * 0.4) + (simTick * 0.3)
                        const y = 50 + Math.sin(angle) * 28 + Math.cos(angle * 2.3) * 8
                        return `${x}% ${y}%`
                      }).join(' L ')}`}
                      fill="none"
                      stroke="#34d399"
                      strokeWidth="2"
                    />

                    {/* Secondary target tolerance envelope */}
                    <path
                      d={`M ${Array.from({ length: 40 }).map((_, i) => {
                        const x = (i / 39) * 100
                        const angle = (i * 0.4) + (simTick * 0.3)
                        const y = 50 + Math.sin(angle + 0.5) * 18
                        return `${x}% ${y}%`
                      }).join(' L ')}`}
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                  </svg>

                  {/* Corner indicator */}
                  <div className="absolute bottom-2 left-2 flex items-center gap-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-mist-300">
                    <span className="size-1.5 rounded-full bg-volt" />
                    <span>Tolerance Envelope: 1.75 mm ± 0.03 mm</span>
                  </div>
                </div>

                <p className="text-[11px] text-mist-400">
                  Closed-loop feedback is processed directly on the dedicated STM32H7 real-time motion controller, maintaining tight tolerances without host OS latency spikes.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer with pb-safe for iOS home bar */}
        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-5 sm:px-6 py-4 pb-safe">
          <div className="flex items-center gap-2 text-xs text-mist-400">
            <Sparkles className="size-3.5 text-eco" />
            <span className="truncate">Engineering Specification Sheet</span>
          </div>

          <button
            onClick={() => {
              sound.playClick()
              onClose()
            }}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition shrink-0"
          >
            Close Sheet
          </button>
        </div>
      </div>
    </div>
  )
}
