import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  Boxes,
  Cpu,
  Eye,
  FileText,
  Info,
  Layers,
  Maximize2,
  Minimize2,
  Phone,
  Play,
  QrCode,
  RotateCcw,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
  Wrench,
  Zap,
} from 'lucide-react'
import ExteriorView from './ExteriorView'
import InternalXRayView from './InternalXRayView'
import MaterialFlowView from './MaterialFlowView'
import ZoneSpecDrawer from './ZoneSpecDrawer'
import ConnectIOSModal from '../ConnectIOSModal'
import { ZONES, MACHINE_DIMENSIONS } from './blueprintData'
import { sound } from './AudioFeedback'

export default function BlueprintViewer() {
  // 3 Primary Portfolio Views
  const [activeView, setActiveView] = useState('xray') // 'exterior' | 'xray' | 'flow'
  const [selectedZoneId, setSelectedZoneId] = useState(null)
  const [flowStageIndex, setFlowStageIndex] = useState(0)

  // CAD Layer Toggles
  const [showDimensions, setShowDimensions] = useState(true)
  const [showSensors, setShowSensors] = useState(true)
  const [showPowerBus, setShowPowerBus] = useState(false)
  const [isDeckSlideOut, setIsDeckSlideOut] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showEngineeringNotes, setShowEngineeringNotes] = useState(false)
  const [showIOSModal, setShowIOSModal] = useState(false)

  const selectedZone = ZONES.find((z) => z.id === selectedZoneId) || null

  const handleViewChange = (v) => {
    sound.playClick()
    setActiveView(v)
  }

  const handleZoneClick = (zoneId) => {
    sound.playClick()
    setSelectedZoneId(zoneId)
  }

  const handleTriggerFlowFromZone = (zoneId) => {
    let stageIdx = 0
    if (zoneId === 'zone-1') stageIdx = 0
    else if (zoneId === 'zone-2') stageIdx = 1
    else if (zoneId === 'zone-3') stageIdx = 2
    else if (zoneId === 'zone-4') stageIdx = 4
    else if (zoneId === 'zone-5') stageIdx = 5
    else if (zoneId === 'zone-6-waste') stageIdx = 1
    else if (zoneId === 'zone-6-power') stageIdx = 4

    setFlowStageIndex(stageIdx)
    setActiveView('flow')
  }

  const toggleMute = () => {
    const muted = sound.toggleMute()
    setIsMuted(muted)
  }

  return (
    <div className="relative flex flex-col w-full text-mist-100">
      {/* ─────────────────────────────────────────────────────────────
          ENGINEERING TOOLBAR & 3-VIEW SWITCHER
      ───────────────────────────────────────────────────────────── */}
      <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 bg-black/40 px-6 py-4 backdrop-blur-xl">
        {/* Left: View Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-mist-400 uppercase tracking-widest hidden sm:inline mr-1">
            VIEWPORT:
          </span>

          <button
            onClick={() => handleViewChange('exterior')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeView === 'exterior'
                ? 'bg-eco text-ink-950 shadow-lg shadow-eco/20 font-bold'
                : 'border border-white/10 bg-white/5 text-mist-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Boxes className="size-4" />
            <span>1. Exterior Kiosk View</span>
          </button>

          <button
            onClick={() => handleViewChange('xray')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeView === 'xray'
                ? 'bg-volt text-ink-950 shadow-lg shadow-volt/20 font-bold'
                : 'border border-white/10 bg-white/5 text-mist-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Cpu className="size-4" />
            <span>2. Internal X-Ray Cutaway</span>
          </button>

          <button
            onClick={() => handleViewChange('flow')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeView === 'flow'
                ? 'bg-gradient-to-r from-eco to-volt text-ink-950 shadow-lg shadow-volt/20 font-bold'
                : 'border border-white/10 bg-white/5 text-mist-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Play className="size-4 fill-current" />
            <span>3. Animated Material Flow</span>
          </button>
        </div>

        {/* Right: Layer Toggles & Utility Actions */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {/* Caliper dimensions toggle */}
          {activeView === 'xray' && (
            <button
              onClick={() => {
                sound.playClick()
                setShowDimensions(!showDimensions)
              }}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 transition ${
                showDimensions
                  ? 'border-eco/50 bg-eco/10 text-eco'
                  : 'border-white/10 bg-black/40 text-mist-400 hover:text-white'
              }`}
              title="Toggle mm Calipers & Dimensions"
            >
              <Maximize2 className="size-3.5" />
              <span>Calipers</span>
            </button>
          )}

          {/* Sensors HUD toggle */}
          {activeView === 'xray' && (
            <button
              onClick={() => {
                sound.playClick()
                setShowSensors(!showSensors)
              }}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 transition ${
                showSensors
                  ? 'border-volt/50 bg-volt/10 text-volt'
                  : 'border-white/10 bg-black/40 text-mist-400 hover:text-white'
              }`}
              title="Toggle Sensor Points HUD"
            >
              <Activity className="size-3.5" />
              <span>Sensors</span>
            </button>
          )}

          {/* Audio toggle */}
          <button
            onClick={toggleMute}
            className={`grid size-8 place-items-center rounded-lg border transition ${
              isMuted
                ? 'border-rose-400/30 bg-rose-400/10 text-rose-300'
                : 'border-white/10 bg-black/40 text-mist-300 hover:text-white'
            }`}
            title={isMuted ? 'Unmute CAD Audio' : 'Mute CAD Audio'}
          >
            {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
          </button>

          {/* View on iOS QR button */}
          <button
            onClick={() => {
              sound.playClick()
              setShowIOSModal(true)
            }}
            className="flex items-center gap-1.5 rounded-lg border border-volt/40 bg-volt/10 px-2.5 py-1.5 text-volt hover:bg-volt hover:text-ink-950 transition"
            title="Scan QR to open immediately on iPhone or iPad"
          >
            <QrCode className="size-3.5" />
            <span>iOS QR</span>
          </button>

          {/* Engineering Briefing Modal Toggle */}
          <button
            onClick={() => {
              sound.playClick()
              setShowEngineeringNotes(!showEngineeringNotes)
            }}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 text-mist-300 hover:border-white/20 hover:text-white transition"
          >
            <Info className="size-3.5 text-volt" />
            <span>Portfolio Dossier</span>
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          ENGINEERING DOSSIER MODAL (PORTFOLIO SPEC HIGHLIGHTS)
      ───────────────────────────────────────────────────────────── */}
      {showEngineeringNotes && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md animate-fade">
          <div className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0a1216] p-6 text-mist-100 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-5 text-eco" />
                <h3 className="font-display text-lg font-bold text-white">
                  RePrint Hardware Blueprint Engineering Dossier
                </h3>
              </div>
              <button
                onClick={() => setShowEngineeringNotes(false)}
                className="text-mist-400 hover:text-white text-sm"
              >
                ✕ Close
              </button>
            </div>

            <div className="text-xs text-mist-300 space-y-3 leading-relaxed">
              <p>
                This interactive hardware blueprint visualizes the mechanical, thermodynamic, and sensor architecture of the <strong className="text-white">RePrint Autonomous Reverse Vending Machine (RVM)</strong>.
              </p>
              <div className="grid grid-cols-2 gap-3 font-mono text-[11px] pt-1">
                <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-1">
                  <span className="text-eco font-bold block">Left Tower (550 mm Width)</span>
                  <span className="text-mist-300 block">Zone 1: Optical NIR 1600nm Scanner</span>
                  <span className="text-mist-300 block">Zone 2: Rotary Guillotine & 85°C Flash Dryer</span>
                  <span className="text-mist-300 block">Zone 3: Pullstruder Deck (Extruder + Splicer)</span>
                  <span className="text-mist-300 block">Zone 6: 45L Scrap Waste Bin</span>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-1">
                  <span className="text-volt font-bold block">Right Tower (650 mm Width)</span>
                  <span className="text-mist-300 block">Top: HEPA H14 + GAC Carbon Air Scrubber</span>
                  <span className="text-mist-300 block">Zone 4: 4x 45° Belt CoreXY 3D Printer Farm</span>
                  <span className="text-mist-300 block">Zone 5: Smart Pickup Lockers (B1–B6)</span>
                  <span className="text-mist-300 block">Zone 6: Mean Well 24V PSU, UPS & PLC</span>
                </div>
              </div>
              <p className="text-[11px] text-mist-400">
                Click any internal zone in the X-Ray view to inspect detailed sensor inventories, operating temperatures, and how RePrint solved real-world mechanical bottlenecks.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          ACTIVE VIEWPORT RENDER
      ───────────────────────────────────────────────────────────── */}
      <div className="w-full flex-1 p-4 lg:p-8">
        {activeView === 'exterior' && (
          <ExteriorView
            onZoneClick={handleZoneClick}
            onTriggerFlow={() => setActiveView('flow')}
          />
        )}

        {activeView === 'xray' && (
          <InternalXRayView
            onZoneClick={handleZoneClick}
            activeZoneId={selectedZoneId}
            showDimensions={showDimensions}
            showSensors={showSensors}
            showPowerBus={showPowerBus}
            isDeckSlideOut={isDeckSlideOut}
            onToggleDeckSlide={() => setIsDeckSlideOut(!isDeckSlideOut)}
          />
        )}

        {activeView === 'flow' && (
          <MaterialFlowView
            onZoneClick={handleZoneClick}
            initialStageIndex={flowStageIndex}
          />
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          ZONE SPECIFICATION SLIDE-OVER DRAWER MODAL
      ───────────────────────────────────────────────────────────── */}
      {selectedZone && (
        <ZoneSpecDrawer
          zone={selectedZone}
          onClose={() => setSelectedZoneId(null)}
          onSelectFlowStage={handleTriggerFlowFromZone}
        />
      )}
      {/* Connect to iOS QR Modal */}
      <ConnectIOSModal isOpen={showIOSModal} onClose={() => setShowIOSModal(false)} />
    </div>
  )
}
