import { BUILD_VOLUME, G_PER_BOTTLE, PET_DENSITY } from '../data'

/**
 * Parse a binary or ASCII STL into a flat Float32Array of triangle vertices
 * and compute bounding box + enclosed volume (signed tetrahedron method).
 */
export function parseSTL(buffer) {
  const dv = new DataView(buffer)
  let positions

  const looksBinary = buffer.byteLength >= 84 && 84 + dv.getUint32(80, true) * 50 === buffer.byteLength
  if (looksBinary) {
    const n = dv.getUint32(80, true)
    positions = new Float32Array(n * 9)
    for (let i = 0; i < n; i++) {
      const off = 84 + i * 50 + 12 // skip normal
      for (let j = 0; j < 9; j++) positions[i * 9 + j] = dv.getFloat32(off + j * 4, true)
    }
  } else {
    const text = new TextDecoder().decode(buffer)
    const re = /vertex\s+([-+\d.eE]+)\s+([-+\d.eE]+)\s+([-+\d.eE]+)/g
    const arr = []
    let m
    while ((m = re.exec(text))) arr.push(+m[1], +m[2], +m[3])
    positions = new Float32Array(arr.slice(0, arr.length - (arr.length % 9)))
  }
  if (!positions.length) throw new Error('No triangles found in file')
  return analyzeMesh(positions)
}

export function analyzeMesh(positions) {
  const min = [Infinity, Infinity, Infinity]
  const max = [-Infinity, -Infinity, -Infinity]
  let vol = 0
  for (let i = 0; i < positions.length; i += 9) {
    const ax = positions[i], ay = positions[i + 1], az = positions[i + 2]
    const bx = positions[i + 3], by = positions[i + 4], bz = positions[i + 5]
    const cx = positions[i + 6], cy = positions[i + 7], cz = positions[i + 8]
    vol += (ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx)) / 6
    for (let k = 0; k < 9; k += 3) {
      for (let d = 0; d < 3; d++) {
        const v = positions[i + k + d]
        if (v < min[d]) min[d] = v
        if (v > max[d]) max[d] = v
      }
    }
  }
  const size = [max[0] - min[0], max[1] - min[1], max[2] - min[2]]
  return { positions, triangles: positions.length / 9, min, max, size, volume: Math.abs(vol) }
}

/**
 * Slicer-style estimate. Walls/top/bottom are approximated as a shell
 * fraction of the volume; the remainder is filled at `infill`.
 */
export function estimatePrint(mesh, { scale = 1, infill = 0.2, layer = 0.2 }) {
  const s3 = scale ** 3
  const volCm3 = (mesh.volume * s3) / 1000
  const size = mesh.size.map((v) => v * scale)
  const surfaceRatio = Math.min(0.85, 0.28 + 9 / Math.cbrt(Math.max(volCm3, 1)) / 10)
  const fill = surfaceRatio + (1 - surfaceRatio) * infill
  const grams = Math.max(2, volCm3 * PET_DENSITY * fill)
  const layerFactor = 0.2 / layer
  const minutes = 6 + grams * 1.55 * Math.pow(layerFactor, 0.85)
  const fits = size.every((v) => v <= BUILD_VOLUME)
  return {
    volCm3,
    size,
    grams: Math.round(grams),
    minutes: Math.round(minutes),
    bottles: Math.max(1, Math.ceil(grams / G_PER_BOTTLE)),
    layers: Math.ceil(size[2] / layer),
    fits,
  }
}

/**
 * Procedurally generate a hollow, twisted hexagonal planter as a demo STL.
 * Consistent outward winding so signed-volume = shell volume.
 */
export function makeSamplePlanter({ levels = 14, height = 92, rBase = 38, rTop = 54, wall = 2.4, floor = 3, twist = Math.PI / 3 } = {}) {
  const sides = 6
  const tris = []
  const radius = (t) => rBase + (rTop - rBase) * Math.sin((t * Math.PI) / 2) + 6 * Math.sin(t * Math.PI)
  const ring = (z, r, rot) =>
    Array.from({ length: sides }, (_, i) => {
      const a = (i / sides) * Math.PI * 2 + rot
      return [r * Math.cos(a), r * Math.sin(a), z]
    })
  const push = (a, b, c) => tris.push(...a, ...b, ...c)

  const outer = []
  const inner = []
  for (let k = 0; k <= levels; k++) {
    const t = k / levels
    const z = t * height
    const rot = twist * t * (k % 2 === 0 ? 1 : 1)
    outer.push(ring(z, radius(t), rot))
    const zi = floor + t * (height - floor)
    const ti = zi / height
    inner.push(ring(zi, radius(ti) - wall, twist * ti))
  }
  for (let k = 0; k < levels; k++) {
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides
      // outer wall (normal outward)
      push(outer[k][i], outer[k][j], outer[k + 1][j])
      push(outer[k][i], outer[k + 1][j], outer[k + 1][i])
      // inner wall (normal inward → reversed)
      push(inner[k][i], inner[k + 1][j], inner[k][j])
      push(inner[k][i], inner[k + 1][i], inner[k + 1][j])
    }
  }
  const topO = outer[levels]
  const topI = inner[levels]
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides
    // rim (normal up)
    push(topO[i], topO[j], topI[j])
    push(topO[i], topI[j], topI[i])
    // bottom cap (normal down)
    push([0, 0, 0], outer[0][j], outer[0][i])
    // inner floor (normal up)
    push([0, 0, floor], inner[0][i], inner[0][j])
  }
  return analyzeMesh(new Float32Array(tris))
}
