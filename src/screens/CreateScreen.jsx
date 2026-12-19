import { useMemo, useState } from 'react'
import {
  Box,
  Clock,
  Cpu,
  FileCode,
  Flame,
  Layers,
  Recycle,
  Sliders,
  Sparkles,
  UploadCloud,
  Zap,
} from 'lucide-react'
import { useStore } from '../store'
import { CATEGORIES, COLORS, PRODUCTS } from '../data'
import { cx, fmtDuration, thb } from '../lib/format'
import { estimatePrint, makeSamplePlanter, parseSTL } from '../lib/stl'
import STLViewer from '../components/STLViewer'
import { Card, Chip, ColorDot, ColorPicker, PrimaryButton, Segmented } from '../components/ui'

export default function CreateScreen() {
  const { openModal } = useStore()
  const [subTab, setSubTab] = useState('catalog') // 'catalog' | 'custom'
  const [activeCategory, setActiveCategory] = useState('All')

  // Catalog item color overrides
  const [catalogColors, setCatalogColors] = useState(() =>
    PRODUCTS.reduce((acc, p) => ({ ...acc, [p.id]: p.defaultColor || 'green' }), {}),
  )

  // Custom STL states
  const [customMesh, setCustomMesh] = useState(() => makeSamplePlanter())
  const [customName, setCustomName] = useState('Twisted_Hex_Planter.stl')
  const [customColor, setCustomColor] = useState('green')
  const [scale, setScale] = useState(1.0)
  const [infill, setInfill] = useState(0.2)
  const [layerHeight, setLayerHeight] = useState(0.2)
  const [isDraggingFile, setIsDraggingFile] = useState(false)

  // Slicer estimate
  const estimate = useMemo(() => {
    if (!customMesh) return null
    return estimatePrint(customMesh, { scale, infill, layer: layerHeight })
  }, [customMesh, scale, infill, layerHeight])

  const filteredProducts = PRODUCTS.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory,
  )

  const handleFileUpload = (file) => {
    if (!file || !file.name.toLowerCase().endsWith('.stl')) return
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const mesh = parseSTL(e.target.result)
        setCustomMesh(mesh)
        setCustomName(file.name)
        setScale(1.0)
      } catch (err) {
        console.error('Failed to parse STL:', err)
      }
    }
    reader.readAsArrayBuffer(file)
  }

  const loadPreset = (presetName) => {
    if (presetName === 'planter') {
      setCustomMesh(makeSamplePlanter({ height: 92, wall: 2.4, twist: Math.PI / 3 }))
      setCustomName('Twisted_Hex_Planter.stl')
    } else if (presetName === 'vase') {
      setCustomMesh(makeSamplePlanter({ height: 110, wall: 1.8, twist: Math.PI / 1.5, rBase: 25, rTop: 45 }))
      setCustomName('Spiral_Eco_Vase.stl')
    } else if (presetName === 'cup') {
      setCustomMesh(makeSamplePlanter({ height: 65, wall: 3.0, twist: 0, rBase: 30, rTop: 36 }))
      setCustomName('Modular_Pencil_Cup.stl')
    }
    setScale(1.0)
  }

  return (
    <div className="space-y-4 px-5">
      {/* Header */}
      <header className="flex items-center justify-between pt-1">
        <div>
          <p className="text-[12px] font-medium text-mist-400">Micro-Factory Print Farm</p>
          <h1 className="font-display text-[22px] font-semibold text-white">Create & Upcycle</h1>
        </div>
        <div className="grid size-10 place-items-center rounded-2xl bg-volt/10 text-volt ring-1 ring-volt/20">
          <Box className="size-5" />
        </div>
      </header>

      {/* Sub tabs: Curated vs Upload */}
      <Segmented
        value={subTab}
        onChange={setSubTab}
        idPrefix="create-subtab"
        options={[
          { value: 'catalog', label: 'Curated Eco-Catalog', icon: <Sparkles className="size-3.5" /> },
          { value: 'custom', label: 'Upload Custom .STL', icon: <UploadCloud className="size-3.5" /> },
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────
          SUB-TAB 1: CURATED ECO-CATALOG
      ───────────────────────────────────────────────────────────── */}
      {subTab === 'catalog' && (
        <div className="space-y-4 animate-fade">
          {/* Category filter pills */}
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cx(
                  'rounded-full px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap transition',
                  activeCategory === cat
                    ? 'bg-eco text-ink-950 shadow-sm'
                    : 'bg-white/[0.04] text-mist-300 hover:bg-white/[0.08] hover:text-white',
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-2 gap-3 pb-4">
            {filteredProducts.map((p) => {
              const currentColor = catalogColors[p.id] || p.defaultColor || 'green'
              const bottlesReq = Math.max(1, Math.ceil(p.grams / 25))

              return (
                <Card
                  key={p.id}
                  className="group flex flex-col justify-between overflow-hidden p-3 transition hover:border-white/20 hover:bg-ink-800"
                >
                  <div>
                    {/* Image thumbnail with badges */}
                    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-ink-900 border border-white/[0.06]">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      {p.tag && (
                        <span className="absolute left-2 top-2 rounded-full bg-ink-950/80 px-2 py-0.5 text-[9.5px] font-semibold tracking-wide text-eco backdrop-blur">
                          {p.tag}
                        </span>
                      )}
                      <div className="absolute bottom-2 right-2 flex gap-1 rounded-full bg-black/60 p-1 backdrop-blur">
                        {['clear', 'blue', 'green'].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              setCatalogColors((prev) => ({ ...prev, [p.id]: c }))
                            }}
                            className={cx(
                              'size-3.5 rounded-full transition-transform',
                              currentColor === c ? 'scale-125 ring-2 ring-white' : 'opacity-70 hover:opacity-100',
                            )}
                            style={{ background: COLORS[c].swatch }}
                            aria-label={`Color ${c}`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="mt-2.5 space-y-1">
                      <h3 className="truncate font-display text-[13.5px] font-semibold text-white">{p.name}</h3>
                      <p className="line-clamp-2 text-[10.5px] text-mist-400 leading-snug">{p.desc}</p>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 border-t border-white/[0.06] pt-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono font-bold text-eco">
                        {p.grams}g <span className="font-normal text-mist-400">({bottlesReq} 🍾)</span>
                      </span>
                      <span className="flex items-center gap-1 text-mist-300 font-mono text-[10.5px]">
                        <Clock className="size-3 text-volt" />
                        ~{fmtDuration(p.minutes)}
                      </span>
                    </div>

                    <PrimaryButton
                      id={`btn-order-${p.id}`}
                      className="!py-2 !text-[12px] !rounded-xl"
                      onClick={() =>
                        openModal('order', {
                          product: p,
                          color: currentColor,
                          grams: p.grams,
                          minutes: p.minutes,
                          name: p.name,
                          image: p.image,
                        })
                      }
                    >
                      Order Print · {p.grams} pts
                    </PrimaryButton>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SUB-TAB 2: UPLOAD CUSTOM .STL & SLICER ESTIMATE
      ───────────────────────────────────────────────────────────── */}
      {subTab === 'custom' && (
        <div className="space-y-4 animate-fade pb-6">
          {/* 3D Canvas Previewer */}
          <div className="relative">
            <STLViewer mesh={customMesh} color={customColor} height={210} />
            <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-mono text-white backdrop-blur">
              <FileCode className="size-3.5 text-volt" />
              <span className="truncate max-w-[170px]">{customName}</span>
            </div>
          </div>

          {/* Preset Buttons & File Dropzone */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-semibold text-mist-300">Quick Test Models</span>
              <label
                htmlFor="stl-upload-input"
                className="cursor-pointer text-volt font-medium hover:underline flex items-center gap-1"
              >
                <UploadCloud className="size-3.5" />
                Upload .STL
              </label>
              <input
                id="stl-upload-input"
                type="file"
                accept=".stl"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files?.[0])}
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'planter', name: 'Hex Planter' },
                { id: 'vase', name: 'Spiral Vase' },
                { id: 'cup', name: 'Pencil Cup' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => loadPreset(m.id)}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.03] py-2 text-center text-[11.5px] font-medium text-mist-300 hover:border-white/20 hover:text-white"
                >
                  {m.name}
                </button>
              ))}
            </div>

            {/* Drag & drop dropzone box */}
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDraggingFile(true)
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDraggingFile(false)
                handleFileUpload(e.dataTransfer.files?.[0])
              }}
              className={cx(
                'rounded-2xl border border-dashed p-3 text-center transition',
                isDraggingFile
                  ? 'border-eco bg-eco/10 text-white'
                  : 'border-white/10 bg-white/[0.015] text-mist-400 hover:border-white/20',
              )}
            >
              <p className="text-[11.5px]">
                Drop custom <strong className="text-white">.STL</strong> file here or click Upload
              </p>
            </div>
          </div>

          {/* Slicer Parameters */}
          <Card className="p-3.5 space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <span className="flex items-center gap-1.5 text-[12px] font-semibold text-white">
                <Sliders className="size-3.5 text-volt" /> Slicer Configuration
              </span>
              <span className="text-[10.5px] text-mist-400 font-mono">1.75mm rPET direct</span>
            </div>

            {/* Scale Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-mist-300">Model Scale</span>
                <span className="font-mono text-white">{Math.round(scale * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.5"
                step="0.05"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="w-full accent-volt h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            {/* Infill Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-mist-300">Internal Infill</span>
                <span className="font-mono text-white">{Math.round(infill * 100)}% (Gyroid)</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.6"
                step="0.05"
                value={infill}
                onChange={(e) => setInfill(Number(e.target.value))}
                className="w-full accent-eco h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            {/* Layer Height Picker */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-mist-300">Layer Quality</span>
              <div className="flex gap-1.5">
                {[
                  { v: 0.12, label: '0.12 Fine' },
                  { v: 0.2, label: '0.20 Normal' },
                  { v: 0.28, label: '0.28 Draft' },
                ].map((l) => (
                  <button
                    key={l.v}
                    type="button"
                    onClick={() => setLayerHeight(l.v)}
                    className={cx(
                      'rounded-lg px-2 py-1 text-[10px] font-mono font-semibold transition',
                      layerHeight === l.v
                        ? 'bg-volt/20 text-volt border border-volt/40'
                        : 'bg-white/[0.04] text-mist-400 border border-white/[0.06]',
                    )}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Filament Color Selection */}
          <div className="space-y-2">
            <span className="text-[12px] font-semibold text-mist-300">Select Upcycled Filament Color</span>
            <ColorPicker value={customColor} onChange={setCustomColor} />
          </div>

          {/* Sliced Telemetry Metrics */}
          {estimate && (
            <div className="grid grid-cols-2 gap-2 text-left">
              <div className="rounded-2xl border border-white/[0.06] bg-ink-850 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-mist-400">Filament Weight</p>
                <p className="mt-1 font-display text-[20px] font-bold text-eco tabular">
                  {estimate.grams} g
                </p>
                <p className="text-[10.5px] text-mist-300">≈ {estimate.bottles} PET bottles</p>
              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-ink-850 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-mist-400">Est. Print Time</p>
                <p className="mt-1 font-display text-[20px] font-bold text-volt tabular">
                  ~{fmtDuration(estimate.minutes)}
                </p>
                <p className="text-[10.5px] text-mist-300">{estimate.layers} layers total</p>
              </div>

              <div className="col-span-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 flex items-center justify-between text-[11px] text-mist-400 font-mono">
                <span>
                  Size: {Math.round(estimate.size[0])} × {Math.round(estimate.size[1])} × {Math.round(estimate.size[2])} mm
                </span>
                <span className={estimate.fits ? 'text-eco' : 'text-rose-400'}>
                  {estimate.fits ? '✓ Fits Machine Build Plate' : '⚠ Exceeds 180mm volume'}
                </span>
              </div>
            </div>
          )}

          {/* Order Print Trigger */}
          <PrimaryButton
            id="btn-order-custom-stl"
            disabled={!estimate || !estimate.fits}
            onClick={() =>
              openModal('order', {
                isCustom: true,
                name: customName.replace(/\.stl$/i, '').replace(/_/g, ' '),
                image: `${import.meta.env.BASE_URL}products/geometric_planter.jpg`,
                grams: estimate.grams,
                minutes: estimate.minutes,
                color: customColor,
                heightMm: Math.round(estimate.size[2]),
                customMesh,
              })
            }
          >
            Send Custom .STL to Machine · {estimate?.grams || 35} Pts
          </PrimaryButton>
        </div>
      )}
    </div>
  )
}
