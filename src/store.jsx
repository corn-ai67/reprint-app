import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import {
  CO2_PER_BOTTLE_KG,
  INITIAL_KIOSKS,
  LOCKER_SLOTS,
  PRINTER_JOB_POOL,
  PRODUCTS,
  PT_TO_THB,
} from './data'

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────
const MIN = 60_000
const rand = (a, b) => a + Math.random() * (b - a)
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
const uid = (prefix = 'id') => `${prefix}-${Math.random().toString(36).slice(2, 8)}`
export const newPin = () => String(Math.floor(100000 + Math.random() * 900000))
const clone = (o) => structuredClone(o)

const productById = (id) => PRODUCTS.find((p) => p.id === id)

function makeInitialState() {
  const now = Date.now()
  const kiosks = clone(INITIAL_KIOSKS)
  const planter = productById('planter')
  const stand = productById('phone-stand')
  const cable = productById('cable-organizer')
  const clips = productById('bag-clip')

  const orders = [
    {
      id: 'o-1001',
      productId: planter.id,
      name: planter.name,
      image: planter.image,
      kind: 'print',
      grams: planter.grams,
      minutes: planter.minutes,
      heightMm: planter.heightMm,
      color: 'blue',
      qty: 1,
      kioskId: 'k02',
      printerIdx: 0,
      status: 'printing',
      progress: 64,
      nozzle: 245,
      bed: 75,
      ticks: 0,
      boost: false,
      createdAt: now - 125 * MIN,
    },
    {
      id: 'o-0998',
      productId: stand.id,
      name: stand.name,
      image: stand.image,
      kind: 'print',
      grams: stand.grams,
      minutes: stand.minutes,
      heightMm: stand.heightMm,
      color: 'green',
      qty: 1,
      kioskId: 'k04',
      printerIdx: 1,
      status: 'ready',
      progress: 100,
      nozzle: 32,
      bed: 30,
      locker: 'B2',
      pin: newPin(),
      createdAt: now - 140 * MIN,
      readyAt: now - 73 * MIN,
    },
    {
      id: 'o-0990',
      productId: cable.id,
      name: cable.name,
      image: cable.image,
      kind: 'print',
      grams: cable.grams,
      minutes: cable.minutes,
      color: 'clear',
      qty: 1,
      kioskId: 'k07',
      status: 'collected',
      progress: 100,
      locker: 'A4',
      createdAt: now - 2 * 24 * 60 * MIN,
      collectedAt: now - 2 * 24 * 60 * MIN + 95 * MIN,
    },
    {
      id: 'o-0985',
      productId: clips.id,
      name: clips.name,
      image: clips.image,
      kind: 'print',
      grams: clips.grams,
      minutes: clips.minutes,
      color: 'clear',
      qty: 1,
      kioskId: 'k04',
      status: 'collected',
      progress: 100,
      locker: 'C3',
      createdAt: now - 5 * 24 * 60 * MIN,
      collectedAt: now - 5 * 24 * 60 * MIN + 60 * MIN,
    },
  ]

  const activity = [
    { id: uid('a'), type: 'deposit', title: 'Deposited 6 bottles', sub: 'Machine #04 · Siam Square Station', pts: +132, time: now - 38 * MIN },
    { id: uid('a'), type: 'ready', title: 'Print completed', sub: 'Minimalist Phone Stand · Locker B2', pts: 0, time: now - 73 * MIN },
    { id: uid('a'), type: 'order', title: 'Ordered Geometric Planter', sub: 'Machine #02 · CentralWorld · Printer 1', pts: -120, time: now - 125 * MIN },
    { id: uid('a'), type: 'order', title: 'Ordered Minimalist Phone Stand', sub: 'Machine #04 · Siam Square Station', pts: -25, time: now - 140 * MIN },
    { id: uid('a'), type: 'cashout', title: 'Cashed out to PromptPay', sub: 'Ref RP-88213 · ฿20.00', pts: -100, time: now - 26 * 60 * MIN },
    { id: uid('a'), type: 'deposit', title: 'Deposited 12 bottles', sub: 'Machine #07 · University Makerspace', pts: +261, time: now - 29 * 60 * MIN },
    { id: uid('a'), type: 'pickup', title: 'Picked up Cable Organizer', sub: 'Machine #07 · Locker A4', pts: 0, time: now - 2 * 24 * 60 * MIN + 95 * MIN },
  ]

  return {
    user: { name: 'Ploy', fullName: 'Ploy Kittisak', level: 3, levelName: 'Ribbon Maker' },
    points: 350,
    bottles: 42,
    co2: 1.1,
    // bottles deposited per day for the last 7 days (oldest → today)
    week: [3, 0, 7, 4, 12, 0, 6],
    activity,
    orders,
    kiosks,
    network: { bottlesToday: 1284, kgToday: 32.1, printsToday: 213 },
    tab: 'wallet',
    modal: null,
  }
}

// ─────────────────────────────────────────────────────────────
// Simulation tick: kiosks → orders → sync printers
// ─────────────────────────────────────────────────────────────
function tickKiosks(kiosks, queuedKioskIds) {
  return kiosks.map((k) => {
    if (k.status === 'maintenance') return k
    const ps = { ...k.pullstruder }
    const stock = { ...k.stock }
    if (ps.state === 'extruding') {
      ps.spool = ps.spool + 0.06
      ps.temp = 248 + rand(-1.6, 1.6)
      ps.dia = 1.75 + rand(-0.018, 0.018)
      ps.speed = 2.5 + rand(-0.15, 0.15)
      stock[ps.color] = (stock[ps.color] ?? 0) + 0.25
      if (ps.spool >= 100) ps.spool = 6
      if (Math.random() < 0.003) Object.assign(ps, { state: 'cutting', temp: 0, speed: 0, dia: 0 })
    } else if (ps.state === 'cutting') {
      if (Math.random() < 0.03) ps.state = 'extruding'
    }

    const printers = k.printers.map((pr) => {
      const p = { ...pr }
      if (p.state === 'printing' && !p.orderId) {
        p.progress = Math.min(100, p.progress + rand(0.12, 0.42))
        if (p.progress >= 100) Object.assign(p, { state: 'cooling', timer: 8 })
      } else if (p.state === 'cooling') {
        p.timer -= 1
        if (p.timer <= 0) Object.assign(p, { state: 'available', progress: 0, job: null, orderId: undefined })
      } else if (p.state === 'available' && !queuedKioskIds.has(k.id) && Math.random() < 0.004) {
        Object.assign(p, { state: 'printing', progress: 0, job: pick(PRINTER_JOB_POOL) })
      }
      return p
    })

    const bin = Math.min(98, k.bin + (Math.random() < 0.15 ? rand(0.2, 0.8) : 0))
    return { ...k, pullstruder: ps, stock, printers, bin }
  })
}

function tickOrders(orders, kiosks) {
  const kioskMap = new Map(kiosks.map((k) => [k.id, k]))
  const nextOrders = orders.map((o) => {
    if (o.status === 'ready' || o.status === 'collected') return o
    const order = { ...o, ticks: (o.ticks ?? 0) + 1 }
    const kiosk = kioskMap.get(order.kioskId)

    switch (order.status) {
      case 'queued': {
        if (order.kind === 'spool') {
          if (order.ticks >= 2) Object.assign(order, { status: 'spooling', ticks: 0 })
          break
        }
        const idx = kiosk.printers.findIndex((p) => p.state === 'available')
        if (idx !== -1) {
          kiosk.printers = kiosk.printers.map((p, i) =>
            i === idx ? { ...p, state: 'printing', progress: 0, job: order.name, orderId: order.id } : p,
          )
          Object.assign(order, { status: 'heating', printerIdx: idx, ticks: 0 })
        }
        break
      }
      case 'heating': {
        order.nozzle = Math.min(245, (order.nozzle ?? 28) + 34)
        order.bed = Math.min(75, (order.bed ?? 28) + 9)
        if (order.nozzle >= 245) Object.assign(order, { status: 'printing', ticks: 0 })
        break
      }
      case 'printing': {
        const speed = (100 / (90 + order.minutes * 0.5)) * (order.boost ? 10 : 1)
        order.progress = Math.min(100, order.progress + speed)
        order.nozzle = 245 + rand(-1.2, 1.2)
        order.bed = 75 + rand(-0.4, 0.4)
        if (order.progress >= 100) Object.assign(order, { status: 'cooling', ticks: 0 })
        break
      }
      case 'cooling': {
        order.nozzle = Math.max(40, order.nozzle - 26)
        order.bed = Math.max(35, order.bed - 6)
        if (order.ticks >= 4) {
          const free = LOCKER_SLOTS.filter((s) => !kiosk.lockersBusy.includes(s))
          const locker = free[Math.floor(free.length / 2)] ?? 'C4'
          kiosk.lockersBusy = [...kiosk.lockersBusy, locker]
          kiosk.printers = kiosk.printers.map((p) =>
            p.orderId === order.id ? { ...p, state: 'cooling', timer: 6, orderId: undefined, progress: 100 } : p,
          )
          Object.assign(order, { status: 'ready', locker, pin: newPin(), readyAt: Date.now() })
        }
        break
      }
      case 'spooling': {
        order.progress = Math.min(100, order.progress + (order.boost ? 50 : 9))
        if (order.progress >= 100) {
          const free = LOCKER_SLOTS.filter((s) => !kiosk.lockersBusy.includes(s))
          const locker = free[free.length - 1] ?? 'C4'
          kiosk.lockersBusy = [...kiosk.lockersBusy, locker]
          Object.assign(order, { status: 'ready', locker, pin: newPin(), readyAt: Date.now() })
        }
        break
      }
      default:
        break
    }
    return order
  })

  // sync printers that host a user order
  const byId = new Map(nextOrders.map((o) => [o.id, o]))
  for (const k of kiosks) {
    k.printers = k.printers.map((p) => (p.orderId && byId.has(p.orderId) ? { ...p, progress: byId.get(p.orderId).progress } : p))
  }
  return nextOrders
}

// ─────────────────────────────────────────────────────────────
// Reducer
// ─────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case 'TICK': {
      const queued = new Set(state.orders.filter((o) => o.status === 'queued').map((o) => o.kioskId))
      const kiosks = tickKiosks(state.kiosks, queued).map((k) => ({ ...k, printers: [...k.printers] }))
      const orders = tickOrders(state.orders, kiosks)
      const network = { ...state.network }
      if (Math.random() < 0.35) {
        network.bottlesToday += 1
        network.kgToday = +(network.kgToday + 0.025).toFixed(3)
      }
      if (Math.random() < 0.04) network.printsToday += 1
      return { ...state, kiosks, orders, network }
    }
    case 'SET_TAB':
      return { ...state, tab: action.tab }
    case 'OPEN_MODAL':
      return { ...state, modal: { type: action.modal, payload: action.payload ?? null } }
    case 'CLOSE_MODAL':
      return { ...state, modal: null }
    case 'DEPOSIT': {
      const { bottles, kioskId } = action
      const pts = bottles.reduce((s, b) => s + b.grams, 0)
      const kiosk = state.kiosks.find((k) => k.id === kioskId)
      const week = [...state.week]
      week[week.length - 1] += bottles.length
      return {
        ...state,
        points: state.points + pts,
        bottles: state.bottles + bottles.length,
        co2: +(state.co2 + bottles.length * CO2_PER_BOTTLE_KG).toFixed(3),
        week,
        kiosks: state.kiosks.map((k) => (k.id === kioskId ? { ...k, bin: Math.min(98, k.bin + bottles.length * 0.8) } : k)),
        network: { ...state.network, bottlesToday: state.network.bottlesToday + bottles.length },
        activity: [
          {
            id: uid('a'),
            type: 'deposit',
            title: `Deposited ${bottles.length} bottle${bottles.length > 1 ? 's' : ''}`,
            sub: `${kiosk.code} · ${kiosk.name}`,
            pts: +pts,
            time: Date.now(),
          },
          ...state.activity,
        ],
      }
    }
    case 'CASHOUT': {
      const { thb, method, ref } = action
      const pts = Math.round(thb / PT_TO_THB)
      return {
        ...state,
        points: state.points - pts,
        activity: [
          { id: uid('a'), type: 'cashout', title: `Cashed out to ${method}`, sub: `Ref ${ref} · ฿${thb.toFixed(2)}`, pts: -pts, time: Date.now() },
          ...state.activity,
        ],
      }
    }
    case 'PLACE_ORDER': {
      const { order } = action
      const kiosk = state.kiosks.find((k) => k.id === order.kioskId)
      const stockColor = order.color
      return {
        ...state,
        points: state.points - order.grams,
        orders: [order, ...state.orders],
        kiosks: state.kiosks.map((k) =>
          k.id === order.kioskId ? { ...k, stock: { ...k.stock, [stockColor]: Math.max(0, k.stock[stockColor] - order.grams) } } : k,
        ),
        activity: [
          { id: uid('a'), type: 'order', title: `Ordered ${order.name}`, sub: `${kiosk.code} · ${kiosk.name}`, pts: -order.grams, time: Date.now() },
          ...state.activity,
        ],
      }
    }
    case 'BOOST':
      return { ...state, orders: state.orders.map((o) => (o.id === action.id ? { ...o, boost: true } : o)) }
    case 'REFRESH_PIN':
      return { ...state, orders: state.orders.map((o) => (o.id === action.id ? { ...o, pin: newPin() } : o)) }
    case 'COLLECT': {
      const order = state.orders.find((o) => o.id === action.id)
      const kiosk = state.kiosks.find((k) => k.id === order.kioskId)
      return {
        ...state,
        orders: state.orders.map((o) => (o.id === action.id ? { ...o, status: 'collected', collectedAt: Date.now() } : o)),
        kiosks: state.kiosks.map((k) => (k.id === order.kioskId ? { ...k, lockersBusy: k.lockersBusy.filter((s) => s !== order.locker) } : k)),
        activity: [
          { id: uid('a'), type: 'pickup', title: `Picked up ${order.name}`, sub: `${kiosk.code} · Locker ${order.locker}`, pts: 0, time: Date.now() },
          ...state.activity,
        ],
      }
    }
    case 'RESET':
      return makeInitialState()
    default:
      return state
  }
}

// ─────────────────────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────────────────────
const StoreCtx = createContext(null)

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, makeInitialState)
  const [toasts, setToasts] = useState([])

  // 1 Hz IoT simulation
  useEffect(() => {
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000)
    return () => clearInterval(id)
  }, [])

  const pushToast = useCallback((t) => {
    const id = uid('t')
    setToasts((ts) => [...ts.slice(-1), { id, ...t }])
    setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), t.duration ?? 4200)
  }, [])
  const dismissToast = useCallback((id) => setToasts((ts) => ts.filter((x) => x.id !== id)), [])

  // Notify when a print transitions to ready
  const prevStatus = useRef(null)
  useEffect(() => {
    const map = new Map(state.orders.map((o) => [o.id, o.status]))
    if (prevStatus.current) {
      for (const o of state.orders) {
        const before = prevStatus.current.get(o.id)
        if (o.status === 'ready' && before && before !== 'ready') {
          const k = state.kiosks.find((x) => x.id === o.kioskId)
          pushToast({
            tone: 'eco',
            icon: 'locker',
            title: `${o.name} is ready!`,
            body: `${k.code} · Smart Locker ${o.locker}. Tap to unlock.`,
            tab: 'prints',
          })
        }
        if (o.status === 'printing' && before === 'heating') {
          pushToast({ tone: 'volt', icon: 'printer', title: 'Printing started', body: `${o.name} · Printer ${o.printerIdx + 1}`, tab: 'prints', duration: 3000 })
        }
      }
    }
    prevStatus.current = map
  }, [state.orders, state.kiosks, pushToast])

  const actions = useMemo(
    () => ({
      setTab: (tab) => dispatch({ type: 'SET_TAB', tab }),
      openModal: (modal, payload) => dispatch({ type: 'OPEN_MODAL', modal, payload }),
      closeModal: () => dispatch({ type: 'CLOSE_MODAL' }),
      deposit: (bottles, kioskId) => dispatch({ type: 'DEPOSIT', bottles, kioskId }),
      cashOut: (thb, method, ref) => dispatch({ type: 'CASHOUT', thb, method, ref }),
      placeOrder: (input) => {
        const order = {
          id: `o-${Math.floor(1100 + Math.random() * 8000)}`,
          status: 'queued',
          progress: 0,
          nozzle: 28,
          bed: 28,
          ticks: 0,
          boost: false,
          printerIdx: null,
          createdAt: Date.now(),
          ...input,
        }
        dispatch({ type: 'PLACE_ORDER', order })
        return order
      },
      boost: (id) => dispatch({ type: 'BOOST', id }),
      refreshPin: (id) => dispatch({ type: 'REFRESH_PIN', id }),
      collect: (id) => dispatch({ type: 'COLLECT', id }),
      reset: () => dispatch({ type: 'RESET' }),
      pushToast,
      dismissToast,
    }),
    [pushToast, dismissToast],
  )

  const value = useMemo(() => ({ state, toasts, ...actions }), [state, toasts, actions])
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreCtx)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
