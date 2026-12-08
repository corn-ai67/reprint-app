import { useEffect, useRef, useState } from 'react'
import { RotateCw, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'
import { COLORS } from '../data'

export default function STLViewer({ mesh, color = 'green', height = 220 }) {
  const canvasRef = useRef(null)
  const [rotX, setRotX] = useState(0.4)
  const [rotZ, setRotZ] = useState(0.8)
  const [zoom, setZoom] = useState(1.1)
  const draggingRef = useRef(false)
  const lastMouseRef = useRef({ x: 0, y: 0 })

  const cMeta = COLORS[color] || COLORS.green

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !mesh || !mesh.positions) return

    const ctx = canvas.getContext('2d')
    const width = (canvas.width = canvas.clientWidth * window.devicePixelRatio)
    const heightPx = (canvas.height = canvas.clientHeight * window.devicePixelRatio)

    // Center & scale calculation
    const [cx, cy, cz] = [
      (mesh.min[0] + mesh.max[0]) / 2,
      (mesh.min[1] + mesh.max[1]) / 2,
      (mesh.min[2] + mesh.max[2]) / 2,
    ]
    const maxDim = Math.max(...mesh.size, 1)
    const scale = ((Math.min(width, heightPx) * 0.42) / maxDim) * zoom

    ctx.clearRect(0, 0, width, heightPx)

    // Draw build plate grid (circular / rectangular)
    ctx.save()
    ctx.translate(width / 2, heightPx / 2)

    // 3D projection matrix: rotate around Z then X
    const cosZ = Math.cos(rotZ), sinZ = Math.sin(rotZ)
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX)

    const project = (x, y, z) => {
      // translate to center
      const dx = x - cx
      const dy = y - cy
      const dz = z - cz

      // rot around Z
      const x1 = dx * cosZ - dy * sinZ
      const y1 = dx * sinZ + dy * cosZ
      const z1 = dz

      // rot around X
      const x2 = x1
      const y2 = y1 * cosX - z1 * sinX
      const z2 = y1 * sinX + z1 * cosX

      // isometric / weak perspective
      return {
        px: x2 * scale,
        py: -z2 * scale, // flip Z up
        depth: y2,
      }
    }

    // Draw build plate shadow & grid lines
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.12)'
    ctx.lineWidth = 1 * window.devicePixelRatio
    const plateSize = maxDim * 1.3
    const step = plateSize / 6
    const minZ = mesh.min[2]

    for (let i = -3; i <= 3; i++) {
      const p1 = project(cx + i * step, cy - plateSize / 2, minZ)
      const p2 = project(cx + i * step, cy + plateSize / 2, minZ)
      ctx.beginPath()
      ctx.moveTo(p1.px, p1.py)
      ctx.lineTo(p2.px, p2.py)
      ctx.stroke()

      const p3 = project(cx - plateSize / 2, cy + i * step, minZ)
      const p4 = project(cx + plateSize / 2, cy + i * step, minZ)
      ctx.beginPath()
      ctx.moveTo(p3.px, p3.py)
      ctx.lineTo(p4.px, p4.py)
      ctx.stroke()
    }

    // Sort triangles by painter's algorithm depth (simple average depth)
    const pos = mesh.positions
    const triCount = mesh.triangles
    const sampleStep = triCount > 4000 ? Math.ceil(triCount / 3000) : 1

    const rendered = []
    for (let i = 0; i < triCount; i += sampleStep) {
      const off = i * 9
      const pA = project(pos[off], pos[off + 1], pos[off + 2])
      const pB = project(pos[off + 3], pos[off + 4], pos[off + 5])
      const pC = project(pos[off + 6], pos[off + 7], pos[off + 8])

      // Normal cross product in screen space for facing
      const cross = (pB.px - pA.px) * (pC.py - pA.py) - (pB.py - pA.py) * (pC.px - pA.px)
      const depth = (pA.depth + pB.depth + pC.depth) / 3

      rendered.push({ pA, pB, pC, depth, cross })
    }

    // Sort back-to-front
    rendered.sort((a, b) => a.depth - b.depth)

    const [r, g, b] = cMeta.rgb || [52, 211, 153]

    rendered.forEach(({ pA, pB, pC, cross }) => {
      // Light shading based on screen angle
      const intensity = Math.min(1, Math.max(0.18, Math.abs(cross) / 2500))
      const alpha = 0.65 + intensity * 0.25

      ctx.beginPath()
      ctx.moveTo(pA.px, pA.py)
      ctx.lineTo(pB.px, pB.py)
      ctx.lineTo(pC.px, pC.py)
      ctx.closePath()

      ctx.fillStyle = `rgba(${Math.round(r * intensity)}, ${Math.round(g * intensity)}, ${Math.round(b * intensity)}, ${alpha})`
      ctx.fill()

      // Wireframe layer line accent
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.25)`
      ctx.lineWidth = 0.75 * window.devicePixelRatio
      ctx.stroke()
    })

    ctx.restore()
  }, [mesh, rotX, rotZ, zoom, color, cMeta])

  // Mouse & touch orbit controls
  const handleStart = (clientX, clientY) => {
    draggingRef.current = true
    lastMouseRef.current = { x: clientX, y: clientY }
  }

  const handleMove = (clientX, clientY) => {
    if (!draggingRef.current) return
    const dx = clientX - lastMouseRef.current.x
    const dy = clientY - lastMouseRef.current.y
    lastMouseRef.current = { x: clientX, y: clientY }

    setRotZ((z) => z + dx * 0.012)
    setRotX((x) => Math.max(-0.2, Math.min(1.3, x + dy * 0.012)))
  }

  const handleEnd = () => {
    draggingRef.current = false
  }

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_center,#0e2320_0%,#060c0e_80%)] select-none cursor-grab active:cursor-grabbing"
      style={{ height }}
      onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={handleEnd}
    >
      <canvas ref={canvasRef} className="h-full w-full" />

      {/* Floating View Controls */}
      <div className="absolute right-3 top-3 flex flex-col gap-1.5">
        <button
          type="button"
          aria-label="Zoom in"
          onClick={(e) => {
            e.stopPropagation()
            setZoom((z) => Math.min(2.0, z + 0.2))
          }}
          className="grid size-8 place-items-center rounded-xl border border-white/10 bg-black/40 text-mist-300 backdrop-blur hover:bg-white/10 hover:text-white"
        >
          <ZoomIn className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={(e) => {
            e.stopPropagation()
            setZoom((z) => Math.max(0.6, z - 0.2))
          }}
          className="grid size-8 place-items-center rounded-xl border border-white/10 bg-black/40 text-mist-300 backdrop-blur hover:bg-white/10 hover:text-white"
        >
          <ZoomOut className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Reset rotation"
          onClick={(e) => {
            e.stopPropagation()
            setRotX(0.4)
            setRotZ(0.8)
            setZoom(1.1)
          }}
          className="grid size-8 place-items-center rounded-xl border border-white/10 bg-black/40 text-mist-300 backdrop-blur hover:bg-white/10 hover:text-white"
        >
          <RotateCw className="size-4" />
        </button>
      </div>

      {/* Orbit helper badge */}
      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 text-[10px] font-medium text-mist-300 backdrop-blur">
        <RotateCw className="size-3 text-eco" />
        <span>Drag to rotate 3D view</span>
      </div>
    </div>
  )
}
