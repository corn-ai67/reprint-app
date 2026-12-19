// ─────────────────────────────────────────────────────────────
// RePrint static domain data
// Economics: 1 pt = 1 g rPET filament credit = ฿0.20 cash rebate
// ─────────────────────────────────────────────────────────────

export const PT_TO_THB = 0.2
export const G_PER_BOTTLE = 25 // avg filament yield credited per bottle (g)
export const CO2_PER_BOTTLE_KG = 0.026
export const PET_DENSITY = 1.34 // g/cm³ (rPET filament)
export const BUILD_VOLUME = 180 // mm cube per printer

export const COLORS = {
  clear: {
    id: 'clear',
    name: 'Crystal Clear',
    short: 'Clear',
    hex: '#d9f3f0',
    rgb: [214, 240, 238],
    source: 'Drinking-water bottles',
    swatch: 'linear-gradient(135deg,#ffffff 0%,#c9ebe7 45%,#8fd3cc 100%)',
  },
  blue: {
    id: 'blue',
    name: 'Translucent Blue',
    short: 'Blue',
    hex: '#38bdf8',
    rgb: [56, 189, 248],
    source: 'Tinted mineral-water bottles',
    swatch: 'linear-gradient(135deg,#a5e8ff 0%,#38bdf8 50%,#0369a1 100%)',
  },
  green: {
    id: 'green',
    name: 'Eco-Green',
    short: 'Green',
    hex: '#34d399',
    rgb: [52, 211, 153],
    source: 'Soda & sparkling bottles',
    swatch: 'linear-gradient(135deg,#bbf7d0 0%,#34d399 50%,#047857 100%)',
  },
}

export const CATEGORIES = ['All', 'Desk', 'Home', 'Kitchen', 'Material']

export const PRODUCTS = [
  {
    id: 'phone-stand',
    name: 'Minimalist Phone Stand',
    category: 'Desk',
    grams: 25,
    minutes: 42,
    heightMm: 78,
    dims: '70 × 62 × 78 mm',
    image: `${import.meta.env.BASE_URL}products/phone_stand.jpg`,
    tag: 'Best seller',
    defaultColor: 'green',
    desc: 'A single-piece A-frame stand with a cable pass-through. Prints support-free in under an hour — literally one bottle in, one stand out.',
  },
  {
    id: 'cable-organizer',
    name: 'Modular Cable Organizer',
    category: 'Desk',
    grams: 15,
    minutes: 28,
    heightMm: 22,
    dims: '3 × (24 × 24 × 22 mm)',
    image: `${import.meta.env.BASE_URL}products/cable_organizer.jpg`,
    tag: 'Fastest',
    defaultColor: 'clear',
    desc: 'Snap-together dovetail clips for USB-C, Lightning and audio cables. Add modules as your desk grows.',
  },
  {
    id: 'planter',
    name: 'Geometric Planter',
    category: 'Home',
    grams: 120,
    minutes: 190,
    heightMm: 96,
    dims: 'Ø 110 × 96 mm',
    image: `${import.meta.env.BASE_URL}products/geometric_planter.jpg`,
    tag: 'Eco pick',
    defaultColor: 'blue',
    desc: 'Twisted hexagonal faceting with a drainage-ready base. Translucent rPET lets light play through the walls.',
  },
  {
    id: 'spool',
    name: 'Raw rPET Spool · 500 g',
    category: 'Material',
    grams: 500,
    minutes: 6,
    heightMm: 0,
    dims: '1.75 mm ± 0.03 · Ø 200 mm spool',
    image: `${import.meta.env.BASE_URL}products/rpet_spool.jpg`,
    tag: 'For makers',
    kind: 'spool',
    defaultColor: 'green',
    desc: 'Pullstruded on-site from ~20 bottles. Compatible with any 1.75 mm FDM printer. Print at 235–250 °C, bed 70–80 °C.',
  },
  {
    id: 'bag-clip',
    name: 'Snack Bag Clips · 4-pack',
    category: 'Kitchen',
    grams: 12,
    minutes: 22,
    heightMm: 14,
    dims: '4 × (62 × 14 × 12 mm)',
    image: `${import.meta.env.BASE_URL}products/bag_clips.jpg`,
    defaultColor: 'clear',
    desc: 'Print-in-place hinge clips that keep chips crisp. No assembly — they come off the bed ready to use.',
  },
  {
    id: 'coasters',
    name: 'Honeycomb Coaster Set',
    category: 'Home',
    grams: 40,
    minutes: 65,
    heightMm: 6,
    dims: '4 × (Ø 95 × 6 mm)',
    image: `${import.meta.env.BASE_URL}products/honeycomb_coasters.jpg`,
    tag: 'New',
    defaultColor: 'green',
    desc: 'Interlocking hex coasters with an open honeycomb top for airflow. Stackable and dishwasher-safe (top rack).',
  },
]

export const PRINTER_JOB_POOL = [
  'Phone Stand',
  'Cable Clips ×3',
  'Hex Coaster',
  'Bag Clips ×4',
  'Keycap Set',
  'Desk Hook',
  'Planter Mini',
]

export const LOCKER_SLOTS = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4', 'C1', 'C2', 'C3', 'C4']

const p = (state, progress = 0, job = null, extra = {}) => ({ state, progress, job, timer: 0, ...extra })

export const INITIAL_KIOSKS = [
  {
    id: 'k04',
    code: 'Machine #04',
    name: 'Siam Square Station',
    address: 'BTS Siam · Exit 2 concourse',
    distanceKm: 0.4,
    walkMin: 5,
    status: 'online',
    pos: { x: 43, y: 41 },
    bin: 62,
    hours: '06:00 – 24:00',
    pullstruder: { state: 'extruding', spool: 78, temp: 248, speed: 2.6, dia: 1.75, color: 'clear' },
    printers: [
      p('printing', 82, 'Hex Coaster'),
      p('available'),
      p('cooling', 100, 'Bag Clips ×4', { timer: 9 }),
      p('available'),
    ],
    stock: { clear: 1240, blue: 380, green: 720 },
    lockersBusy: ['A1', 'A3', 'B2', 'C4'],
  },
  {
    id: 'k02',
    code: 'Machine #02',
    name: 'CentralWorld',
    address: 'Level 1 · Groove zone',
    distanceKm: 0.9,
    walkMin: 11,
    status: 'online',
    pos: { x: 66, y: 34 },
    bin: 81,
    hours: '10:00 – 22:00',
    pullstruder: { state: 'extruding', spool: 41, temp: 251, speed: 2.4, dia: 1.75, color: 'green' },
    printers: [
      p('printing', 64, 'Geometric Planter', { orderId: 'o-1001' }),
      p('printing', 33, 'Keycap Set'),
      p('available'),
      p('printing', 91, 'Desk Hook'),
    ],
    stock: { clear: 640, blue: 520, green: 980 },
    lockersBusy: ['A2', 'B1', 'B3'],
  },
  {
    id: 'k07',
    code: 'Machine #07',
    name: 'University Makerspace',
    address: 'Chula Engineering · Bldg 3, G/F',
    distanceKm: 1.1,
    walkMin: 14,
    status: 'online',
    pos: { x: 34, y: 68 },
    bin: 38,
    hours: '24 hours',
    pullstruder: { state: 'cutting', spool: 56, temp: 0, speed: 0, dia: 0, color: 'clear' },
    printers: [
      p('printing', 45, 'Phone Stand'),
      p('printing', 12, 'Planter Mini'),
      p('available'),
      p('maintenance', 0, 'Nozzle swap'),
    ],
    stock: { clear: 520, blue: 0, green: 410 },
    lockersBusy: ['A1', 'A2', 'C1'],
  },
  {
    id: 'k11',
    code: 'Machine #11',
    name: 'Samyan Mitrtown',
    address: 'B1 · Food hall entrance',
    distanceKm: 1.6,
    walkMin: 20,
    status: 'busy',
    pos: { x: 18, y: 82 },
    bin: 92,
    hours: '24 hours',
    pullstruder: { state: 'idle', spool: 100, temp: 0, speed: 0, dia: 0, color: 'blue' },
    printers: [
      p('printing', 71, 'Cable Clips ×3'),
      p('printing', 22, 'Hex Coaster'),
      p('printing', 58, 'Phone Stand'),
      p('printing', 9, 'Keycap Set'),
    ],
    stock: { clear: 860, blue: 210, green: 0 },
    lockersBusy: ['A1', 'A2', 'A3', 'A4', 'B1', 'B4', 'C2'],
  },
  {
    id: 'k09',
    code: 'Machine #09',
    name: 'Lumpini Park Gate',
    address: 'Rama IV gate · near fountain',
    distanceKm: 2.3,
    walkMin: 29,
    status: 'maintenance',
    pos: { x: 80, y: 78 },
    bin: 100,
    hours: 'Back 18:00',
    pullstruder: { state: 'offline', spool: 0, temp: 0, speed: 0, dia: 0, color: 'clear' },
    printers: [p('maintenance'), p('maintenance'), p('maintenance'), p('maintenance')],
    stock: { clear: 0, blue: 0, green: 0 },
    lockersBusy: [],
  },
]

export const PULLSTRUDER_LABEL = {
  extruding: 'Active · Extruding PET ribbon',
  cutting: 'Cutting bottles into ribbon',
  idle: 'Idle · Spool full, awaiting swap',
  offline: 'Offline · Scheduled maintenance',
}

export const PRINTER_META = {
  printing: { label: 'Printing', dot: 'bg-volt', text: 'text-volt', ring: 'ring-volt/30' },
  available: { label: 'Available', dot: 'bg-eco', text: 'text-eco', ring: 'ring-eco/30' },
  cooling: { label: 'Cooling / Ejecting', dot: 'bg-amber-400', text: 'text-amber-300', ring: 'ring-amber-400/30' },
  maintenance: { label: 'Maintenance', dot: 'bg-rose-400', text: 'text-rose-300', ring: 'ring-rose-400/30' },
}

export const PAYOUT_METHODS = [
  { id: 'promptpay', name: 'PromptPay', detail: '•••-•••-4821', tint: 'from-sky-500 to-blue-700', initials: 'PP' },
  { id: 'truemoney', name: 'TrueMoney Wallet', detail: '08•-•••-4821', tint: 'from-orange-400 to-red-500', initials: 'TM' },
  { id: 'linepay', name: 'Rabbit LINE Pay', detail: 'ploy.k', tint: 'from-emerald-400 to-green-600', initials: 'LP' },
]

export const BOTTLE_TYPES = [
  { label: 'PET 600 ml', color: 'clear', grams: 20 },
  { label: 'PET 1.5 L', color: 'clear', grams: 35 },
  { label: 'PET 500 ml', color: 'green', grams: 18 },
  { label: 'PET 1 L', color: 'blue', grams: 28 },
  { label: 'PET 350 ml', color: 'clear', grams: 14 },
]
